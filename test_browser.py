"""Real Chromium DOM, responsive overflow, and keyboard contract."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
CASES = {
    "en": ("en", "Capacity report", "Demand, capacity", "Step-by-step tutorial"),
    "pt": ("pt-BR", "Relatório de capacidade", "Demanda, capacidade", "Tutorial passo a passo"),
    "es": ("es", "Informe de capacidad", "Demanda, capacidad", "Tutorial paso a paso"),
    "fr": ("fr", "Rapport de capacité", "Demande, capacité", "Tutoriel pas à pas"),
    "de": ("de", "Kapazitätsbericht", "Bedarf, Kapazität", "Schritt-für-Schritt-Anleitung"),
}

CAPACITY_LABELS = {
    "en": "Capacity planning example (fictional; no template transfer)",
    "pt": "Exemplo de planejamento de capacidade (fictício; sem transferência do modelo)",
    "es": "Ejemplo de planificación de capacidad (ficticio; sin transferencia de la plantilla)",
    "fr": "Exemple de planification de capacité (fictif ; aucun transfert du modèle)",
    "de": "Beispiel zur Kapazitätsplanung (fiktiv; keine Vorlagenübertragung)"
}
CAPACITY_ROOT = "https://ziontechgroup.com/ai-capacity-planner/"
def capacity_url(locale):
    return CAPACITY_ROOT + ("" if locale == "en" else locale + "/") + "#task-example"

ERROR_TEXT = {
    "en": "Select a valid task and tone, then try again.",
    "pt": "Selecione uma tarefa e um tom válidos e tente novamente.",
    "es": "Selecciona una tarea y un tono válidos e inténtalo de nuevo.",
    "fr": "Sélectionnez une tâche et un ton valides, puis réessayez.",
    "de": "Wählen Sie eine gültige Aufgabe und einen gültigen Stil und versuchen Sie es erneut.",
}

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for width in (200, 390, 1366):
        page = browser.new_page(viewport={"width": width, "height": 900})
        errors = []
        remote = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda req: remote.append(req.url) if req.url.startswith(("http://", "https://")) else None)
        page.route("http://**/*", lambda route: route.abort())
        page.route("https://**/*", lambda route: route.abort())
        page.goto((ROOT / "index.html").as_uri())
        for l, (lang, task, fragment, tone) in CASES.items():
            page.locator("#lang").select_option(l)
            assert page.locator("html").get_attribute("lang") == lang
            assert page.locator("#out").inner_text() == ""
            page.locator("#task").select_option("3")
            page.locator("#tone").select_option("2")
            assert page.locator("#task option:checked").inner_text() == task
            assert page.locator("#tone option:checked").inner_text() == tone
            page.locator("#lang").focus()
            for expected in ("task", "tone", "generate"):
                page.keyboard.press("Tab")
                assert page.evaluate("document.activeElement.id") == expected, (width, l, expected)
            page.keyboard.press("Enter")
            output = page.locator("#out").inner_text()
            assert task in output and fragment in output, (width, l, output)
            assert page.locator("#discovery").get_attribute("href") == f"https://ziontechgroup.com/{l}/discovery/#dq"
            assert page.locator("#governance").get_attribute("href") == f"https://ziontechgroup.com/{l}/ai-governance-checklist/"
            cap = page.locator("#capacity-example")
            assert cap.get_attribute("href") == capacity_url(l)
            assert cap.get_attribute("lang") == lang
            assert cap.get_attribute("hreflang") == lang
            assert cap.inner_text() == CAPACITY_LABELS[l]
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), (width, l, "overflow")
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.id") == "discovery", (width, l, "link focus")
            page.locator("#task").select_option("1")
            assert page.locator("#out").inner_text() == ""
            page.locator("#generate").focus()
            page.keyboard.press("Enter")
            assert page.locator("#out").inner_text()
            page.locator("#tone").select_option("0")
            assert page.locator("#out").inner_text() == ""
            # Empty or invalid selection must not silently become option zero.
            page.locator("#task").evaluate("(el) => { el.selectedIndex = -1; el.dispatchEvent(new Event('change')); }")
            page.locator("#generate").focus()
            page.keyboard.press("Enter")
            error = page.locator("#out").inner_text()
            assert error == ERROR_TEXT[l], (width, l, error)
            page.locator("#task").select_option("3")
            assert page.locator("#out").inner_text() == ""
            page.locator("#generate").focus()
            page.keyboard.press("Enter")
            assert task in page.locator("#out").inner_text()
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), (width, l, "recovery overflow")
        assert not errors, errors
        assert not remote, remote
        page.close()
    # Separate fixture-only navigation: preserve the original strict no-network tests above.
    for width in (200, 390, 1366):
        for locale, (lang, *_) in CASES.items():
            page = browser.new_page(viewport={"width": width, "height": 900})
            seen = []
            expected = capacity_url(locale)
            def route_capacity(route):
                req = route.request
                seen.append((req.method, req.url))
                if req.method == "GET" and req.url == expected.split("#")[0]:
                    return route.fulfill(content_type="text/html", body=f'<html lang="{lang}"><main id="task-example">Fictional planning example</main></html>')
                return route.abort()
            page.route("https://**/*", route_capacity)
            page.route("http://**/*", route_capacity)
            page.goto((ROOT / "index.html").as_uri())
            page.locator("#lang").select_option(locale)
            assert page.locator("#out").inner_text() == ""
            assert page.locator("#task").input_value() == "0"
            assert page.locator("#tone").input_value() == "0"
            page.get_by_role("link", name="GitHub").focus()
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.id") == "capacity-example"
            page.keyboard.press("Enter")
            page.wait_for_url(expected)
            assert page.locator("html").get_attribute("lang") == lang
            assert page.locator("#task-example").is_visible()
            assert seen == [("GET", expected.split("#")[0])], seen
            page.go_back()
            assert page.locator("#out").inner_text() == ""
            assert page.locator("#task").input_value() == "0"
            assert page.locator("#tone").input_value() == "0"
            page.close()
    browser.close()
print("15 native capacity-example keyboard fixture paths passed (GET only)")
print("15 Chromium language/viewport paths passed (200, 390, 1366px)")

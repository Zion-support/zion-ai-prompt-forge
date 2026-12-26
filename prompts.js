"use strict";
const LANG={
  "en": [
    "Build an engineering prompt template",
    "Language",
    "Task",
    "Tone",
    "Generate template",
    "Use only synthetic or redacted context. Do not paste credentials, customer data or production logs. This tool creates text locally; it does not call a model or execute a task.",
    "Generated template",
    "Free Discovery",
    "Governance checklist",
    "App directory (English)",
    "You are an IT operations engineer.",
    "Task",
    "Context: [describe a fictional or redacted scenario]",
    "Separate verified facts from assumptions. Cite only supplied evidence; flag gaps. Do not invent results. Human review required.",
    "Output",
    [
      "Incident postmortem",
      "Runbook generation",
      "Code review",
      "Capacity report"
    ],
    [
      "Technical, concise",
      "Executive summary",
      "Step-by-step tutorial"
    ],
    [
      "Impact, timeline, confirmed facts, unknowns, next actions",
      "Prerequisites, steps, validation, rollback, stop conditions",
      "Findings, evidence, severity, suggested tests, limitations",
      "Demand, capacity, assumptions, constraints, scenarios"
    ],
    [
      "Use concise technical bullets.",
      "Start with five executive bullets and open risks.",
      "Use numbered steps with a review checkpoint."
    ]
  ],
  "pt": [
    "Crie um modelo de prompt de engenharia",
    "Idioma",
    "Tarefa",
    "Tom",
    "Gerar modelo",
    "Use apenas contexto fictício ou anonimizado. Não cole credenciais, dados de clientes ou logs de produção. A ferramenta gera texto localmente; não chama modelos nem executa tarefas.",
    "Modelo gerado",
    "Discovery gratuito",
    "Checklist de governança",
    "Diretório de apps (inglês)",
    "Você é um engenheiro de operações de TI.",
    "Tarefa",
    "Contexto: [descreva um cenário fictício ou anonimizado]",
    "Separe fatos verificados de suposições. Cite apenas as evidências fornecidas; sinalize lacunas. Não invente resultados. Revisão humana obrigatória.",
    "Formato",
    [
      "Análise pós-incidente",
      "Criação de runbook",
      "Revisão de código",
      "Relatório de capacidade"
    ],
    [
      "Técnico, conciso",
      "Resumo executivo",
      "Tutorial passo a passo"
    ],
    [
      "Impacto, cronologia, fatos confirmados, lacunas, próximas ações",
      "Pré-requisitos, etapas, validação, reversão, condições de parada",
      "Achados, evidências, severidade, testes sugeridos, limitações",
      "Demanda, capacidade, premissas, restrições, cenários"
    ],
    [
      "Use tópicos técnicos concisos.",
      "Comece com cinco tópicos executivos e riscos em aberto.",
      "Use etapas numeradas com ponto de revisão."
    ]
  ],
  "es": [
    "Crea una plantilla de prompt de ingeniería",
    "Idioma",
    "Tarea",
    "Tono",
    "Generar plantilla",
    "Usa solo contexto ficticio o anonimizado. No pegues credenciales, datos de clientes ni registros de producción. La herramienta genera texto localmente; no llama a modelos ni ejecuta tareas.",
    "Plantilla generada",
    "Discovery gratuito",
    "Lista de gobernanza",
    "Directorio de apps (inglés)",
    "Eres ingeniero de operaciones de TI.",
    "Tarea",
    "Contexto: [describe un escenario ficticio o anonimizado]",
    "Separa hechos verificados de supuestos. Cita solo la evidencia aportada; señala lagunas. No inventes resultados. Revisión humana obligatoria.",
    "Formato",
    [
      "Análisis posterior a incidentes",
      "Creación de runbook",
      "Revisión de código",
      "Informe de capacidad"
    ],
    [
      "Técnico, conciso",
      "Resumen ejecutivo",
      "Tutorial paso a paso"
    ],
    [
      "Impacto, cronología, hechos confirmados, incógnitas, acciones siguientes",
      "Requisitos previos, pasos, validación, reversión, condiciones de parada",
      "Hallazgos, evidencia, gravedad, pruebas propuestas, limitaciones",
      "Demanda, capacidad, supuestos, restricciones, escenarios"
    ],
    [
      "Usa puntos técnicos concisos.",
      "Empieza con cinco puntos ejecutivos y riesgos abiertos.",
      "Usa pasos numerados con un punto de revisión."
    ]
  ],
  "fr": [
    "Créez un modèle de prompt d’ingénierie",
    "Langue",
    "Tâche",
    "Ton",
    "Générer le modèle",
    "Utilisez uniquement un contexte fictif ou anonymisé. Ne collez ni identifiants, ni données clients, ni journaux de production. Cet outil génère du texte localement, sans appeler de modèle ni exécuter de tâche.",
    "Modèle généré",
    "Discovery gratuit",
    "Liste de gouvernance",
    "Répertoire des apps (anglais)",
    "Vous êtes ingénieur des opérations informatiques.",
    "Tâche",
    "Contexte : [décrivez un scénario fictif ou anonymisé]",
    "Distinguez les faits vérifiés des hypothèses. Citez uniquement les éléments fournis et signalez les lacunes. N’inventez pas de résultats. Relecture humaine obligatoire.",
    "Format",
    [
      "Analyse post-incident",
      "Création de runbook",
      "Revue de code",
      "Rapport de capacité"
    ],
    [
      "Technique, concis",
      "Synthèse exécutive",
      "Tutoriel pas à pas"
    ],
    [
      "Impact, chronologie, faits confirmés, inconnues, actions suivantes",
      "Prérequis, étapes, validation, retour arrière, conditions d’arrêt",
      "Constats, éléments probants, gravité, tests proposés, limites",
      "Demande, capacité, hypothèses, contraintes, scénarios"
    ],
    [
      "Utilisez des points techniques concis.",
      "Commencez par cinq points de synthèse et les risques ouverts.",
      "Numérotez les étapes avec un point de contrôle."
    ]
  ],
  "de": [
    "Erstellen Sie eine technische Prompt-Vorlage",
    "Sprache",
    "Aufgabe",
    "Stil",
    "Vorlage erzeugen",
    "Verwenden Sie nur fiktiven oder anonymisierten Kontext. Keine Zugangsdaten, Kundendaten oder Produktionsprotokolle einfügen. Das Tool erstellt Text lokal; es ruft kein Modell auf und führt keine Aufgaben aus.",
    "Erzeugte Vorlage",
    "Kostenlose Discovery",
    "Governance-Checkliste",
    "App-Verzeichnis (Englisch)",
    "Sie sind IT-Betriebsingenieur.",
    "Aufgabe",
    "Kontext: [beschreiben Sie ein fiktives oder anonymisiertes Szenario]",
    "Trennen Sie bestätigte Fakten von Annahmen. Zitieren Sie nur bereitgestellte Nachweise und kennzeichnen Sie Lücken. Keine Ergebnisse erfinden. Menschliche Prüfung erforderlich.",
    "Format",
    [
      "Incident-Nachbesprechung",
      "Runbook-Erstellung",
      "Code-Review",
      "Kapazitätsbericht"
    ],
    [
      "Technisch, knapp",
      "Management-Zusammenfassung",
      "Schritt-für-Schritt-Anleitung"
    ],
    [
      "Auswirkungen, Zeitlinie, bestätigte Fakten, offene Fragen, nächste Schritte",
      "Voraussetzungen, Schritte, Validierung, Rücknahme, Abbruchbedingungen",
      "Befunde, Nachweise, Schweregrad, vorgeschlagene Tests, Grenzen",
      "Bedarf, Kapazität, Annahmen, Einschränkungen, Szenarien"
    ],
    [
      "Verwenden Sie knappe technische Stichpunkte.",
      "Beginnen Sie mit fünf Management-Stichpunkten und offenen Risiken.",
      "Nummerieren Sie Schritte mit einem Prüfpunkt."
    ]
  ]
};
function template(locale,task,tone){if(!Object.prototype.hasOwnProperty.call(LANG,locale)||!Number.isInteger(task)||task<0||task>3||!Number.isInteger(tone)||tone<0||tone>2)throw new RangeError("Invalid selection");const x=LANG[locale];return [x[10],x[11]+": "+x[15][task],x[12],x[13],x[14]+": "+x[17][task],x[18][tone]].join("\n\n");}
if(typeof module!=="undefined"&&module.exports) module.exports={LANG,template};

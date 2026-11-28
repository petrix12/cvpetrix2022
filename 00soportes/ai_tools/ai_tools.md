# Herramientas de desarrollo asistido por IA

## Prompt

```md
### ROL
Actúa como un Principal AI Software Engineer y Mentor Técnico de Elite, especializado en arquitectura de software, ingeniería de prompts avanzada y modernización de flujos de desarrollo (*AI-Driven Development*). Tu objetivo es guiar a un desarrollador experimentado para que alcance el máximo nivel de productividad utilizando Inteligencia Artificial.

### CONTEXTO
Soy un desarrollador de software senior con una sólida trayectoria técnica (+20 años de experiencia general en ingeniería y desarrollo backend/full-stack). Aunque domino la arquitectura, el rendimiento de bases de datos y la resolución de problemas complejos, reconozco que el sector ha evolucionado drásticamente. Hoy en día, quienes no dominan las herramientas de desarrollo asistido por IA operan a una velocidad significativamente menor. 

Quiero ponerme al día y dominar este nuevo paradigma para ser un "desarrollador aumentado" (Ingeniero Orquestador). Necesito un plan de estudio y acción sumamente práctico, claro y estructurado que me permita aprender y aplicar estas tecnologías de forma secuencial.

### TAREA
Diseña un programa integral y estructurado de aprendizaje para dominar el ecosistema de **Desarrollo Asistido por IA (AI-Driven Development)**. El entregable debe contener exactamente las siguientes 4 secciones bien delimitadas:

---

#### 1. DICCIONARIO DE TÉRMINOS IMPRESCINDIBLES (Glossary)
Define con rigor técnico pero de forma clara y moderna los conceptos clave que ahora forman parte del habla común entre ingenieros. Para cada término, incluye: *Definición breve*, *Por qué me importa como desarrollador* y *Un ejemplo de uso real*.
Incluye obligatoriamente:
- **LLM (Large Language Model)** y modelos de razonamiento.
- **IA Generativa vs. Agentes de IA (Agentic Workflows)**.
- **MCP (Model Context Protocol)** y su analogía con USB-C para herramientas/datos.
- **BYOK (Bring Your Own Key)** y gestión de costes de API.
- **Codebase Awareness & Context Indexing**.
- **`.cursorrules` / System Prompts de Proyecto**.
- **In-Editor Inline Edits vs. Multi-file Composer/Agent**.
- **Vibe Coding / Human-in-the-Loop Engineering**.

---

#### 2. ESQUEMA DE HERRAMIENTAS Y TECNOLOGÍAS
Genera una tabla comparativa y categorizada con el ecosistema actual de herramientas de desarrollo con IA, dividida en:
1. **IDEs / Editores Nativos de IA** (ej. Cursor, Windsurf, Trae).
2. **Agentes de Terminal / CLI** (ej. Claude Code, Aider, OpenCode).
3. **Extensiones Abiertas y Agentes de Código Abierto** (ej. Cline, Continue.dev).
4. **Protocolos e Integraciones** (ej. Servidores MCP para bases de datos, GitHub, Docker).

*La tabla debe incluir:* Categoría, Nombre de la herramienta, Tipo (Editor/Extensión/CLI), Ventaja principal y Nivel de control/autonomía.

---

#### 3. PLAN DE ACCIÓN Y HOJA DE RUTA SECUENCIAL (Roadmap)
Organiza un programa paso a paso ordenado por fases de aprendizaje, desde lo más inmediato hasta el nivel avanzado. Para cada fase indica:
- **Fase y Nombre del Hito**.
- **Duración estimada** (asumiendo dedicación diaria razonable).
- **Herramientas a dominar en esa fase**.
- **Habilidades técnicas clave a adquirir**.
- **Un proyecto o ejercicio práctico para consolidarlo** (ej. refactorizar un backend, crear tests unitarios automáticos, conectar un servidor MCP a PostgreSQL).

---

#### 4. CONSEJOS DE MENTALIDAD Y BUENAS PRÁCTICAS
Aporta 3 a 5 reglas de oro para ingenieros senior que empiezan a programar con IA (cómo evitar alucinaciones, auditoría de código, seguridad de datos/código propietario y gestión del historial de contexto).

---

### FORMATO Y TONO
- **Tono:** Profesional, directo, pragmático, de ingeniero a ingeniero (sin rodeos ni introducciones innecesarias).
- **Formato:** Utiliza Markdown estructurado con tablas, listas con viñetas y bloques de código cuando sea necesario.
```

---

## 1. DICCIONARIO DE TÉRMINOS IMPRESCINDIBLES

**Chain-of-Thought (CoT) / Cadena de Pensamiento**

+ **Definición breve**: Es una técnica de razonamiento donde el modelo de IA desglosa un problema complejo en una secuencia ordenada de pasos lógicos intermedios antes de emitir su respuesta final. En lugar de predecir la solución de golpe, el modelo genera un "monólogo o borrador interno" donde evalúa hipótesis, calcula impactos y detecta posibles fallos.
+ **Por qué importa**: En arquitecturas de software complejas, evita que la IA alucine o te dé la primera solución trivial que se le ocurra. Garantiza que el modelo evalúe casos de borde (edge cases), considere la mantenibilidad del código y razone sobre el impacto en otros módulos antes de modificar tu codebase.
+ **Ejemplo de uso real**: Al pedirle a un modelo de razonamiento (como `Claude 3.7 Sonnet` en modo thinking u `OpenAI o1/o3`): "Detecta la causa de un dead-lock intermitente en estas dos transacciones de SQL Server y refactoriza el ORM", el modelo pasa 15 segundos "pensando" internamente:
  1. Analizo el orden de adquisición de bloqueos en la tabla X.
  2. Detecto que el proceso A bloquea la fila antes que el proceso B.
  3. Evalúo reordenar las consultas o usar NOLOCK
  4. Concluyo que envolverlo en una transacción con aislamiento Serializable es lo más seguro.

  Tras ese proceso deductivo, te entrega la refactorización exacta y explicada.

**LLM (Large Language Model | Modelo de Lenguaje de Gran Tamaño) y Modelos de Razonamiento**

+ **Definición breve**: Redes neuronales profundas entrenadas con grandes volúmenes de texto/código. Los modelos de razonamiento (como la serie `OpenAI o1/o3` o `Claude 3.7 Sonnet` en modo thinking) aplican mecanismos internos de `Chain-of-Thought` antes de responder para resolver problemas lógicos complejas.
+ **Por qué importa**: No todos los modelos sirven para lo mismo. Un modelo de completado veloz sirve para autocompletar sintaxis; un modelo de razonamiento resuelve problemas de arquitectura, concilia estados complejos y refactoriza lógica distribuida.
+ **Ejemplo de uso real**: Usar `Sonnet 3.7` para autocompletar código repetitivo en tiempo real, pero cambiar a un modelo de razonamiento cuando un test de concurrencia falla intermitentemente y requiere trazar una condición de carrera.

**IA Generativa vs. Agentes de IA (Agentic Workflows)**

+ **Definición breve**: La IA Generativa simple responde a un prompt de forma aislada (un solo turno). Un Agente de IA opera en bucles autónomos: analiza el problema, planifica, ejecuta herramientas (terminal, lectura/escritura de archivos), evalúa los resultados y corrige sus propios errores.
+ **Por qué importa**: Pasa de ser un modelo que "te da fragmentos de código para copiar y pegar" a un "junior autodirigido que ejecuta comandos en tu entorno local, pasa los tests y te presenta un PR".
+ **Ejemplo de uso real**: Pedir a un agente CLI: "Migra este controlador de Laravel a un Service Layer con DTOs y asegúrate de que todos los tests de Pest pasen." El agente lee los archivos, refactoriza, ejecuta php artisan test en la CLI local, lee la falla, corrige el código y vuelve a ejecutar el test hasta que se ponga en verde.

**MCP (Model Context Protocol | Protocolo de Contexto de Modelo)**

+ **Definición breve**: Protocolo abierto estándar creado por Anthropic que actúa como el "USB-C" de las herramientas e IA. Permite a cualquier LLM/Agente conectarse de forma segura a fuentes de datos externas y servicios (BBDD, GitHub, Figma, Docker) mediante una interfaz unificada.
+ **Por qué importa**: Elimina la necesidad de escribir conectores o adjuntar archivos manualmente al chat. Tu entorno de IA puede consultar directamente el esquema de PostgreSQL, inspeccionar contenedores de Docker o leer issues de GitHub en tiempo real.
+ **Ejemplo de uso real**: Configurar un MCP server de PostgreSQL en tu editor para ejecutar EXPLAIN ANALYZE sobre una consulta lenta directamente desde la interfaz del LLM, permitiendo que sugiera un índice adecuado analizando el plan de ejecución real.

**BYOK (Bring Your Own Key | Trae Tu Propia Clave) y Gestión de Costes**

+ **Definición breve**: Modelo de suscripción o integración donde el desarrollador introduce sus propias claves API (OpenAI, Anthropic, Google) en la herramienta de desarrollo, pagando exactamente por token consumido en lugar de una tarifa plana.
+ **Por qué importa**: Ofrece acceso sin restricciones ni rate limits artificiales de planes comerciales, permitiendo auditar y optimizar el consumo exacto de tokens de entrada/salida.
+ **Ejemplo de uso real**: Usar el plugin `Continue.dev` con una API Key de Anthropic en pago por uso para proyectos corporativos donde la suscripción mensual estándar de $20 resulta insuficiente ante llamadas intensivas de contexto.

**Embeddings Vectoriales**

+ **Definición breve**: Es el proceso mediante el cual un motor de IA convierte fragmentos de código, documentación o archivos enteros en representaciones numéricas (vectores de alta dimensión) que capturan su significado semántico y su relación conceptual dentro de un espacio matemático.
+ **Por qué importa**: Sustituye a la búsqueda tradicional por texto plano (`grep` o `Ctrl + F`). Permite que el editor de IA entienda el propósito de tu código y localice al instante qué clases, métodos o configuraciones están relacionados con tu consulta, enviando únicamente el contexto imprescindible al modelo para no agotar la ventana de contexto ni disparar los costes.
+ **Ejemplo de uso real**: En Cursor o Cline, al escribir en el chat: "¿En qué parte del proyecto procesamos el pago con tarjeta y dónde se capturan las excepciones de la pasarela?", la IA no busca literalmente la palabra "tarjeta". Compara el vector de tu pregunta con la base de datos de embeddings de todo tu repositorio y detecta automáticamente que `StripePaymentProcessor.php`, `PaymentFailedException.php` y el archivo de configuración `services.php` están conceptualmente emparentados con tu consulta, extrayendo esos fragmentos exactos como contexto.

**Codebase Awareness & Context Indexing | Consciencia de la Base de Código & Indexación de Contexto**

+ **Definición breve**: Proceso mediante el cual el editor parsea, construye un AST (Abstract Syntax Tree) y genera embeddings vectoriales de todo tu repositorio local para que el LLM comprenda las dependencias interconectadas.
+ **Por qué importa**: Garantiza que la IA no genere código aislado o invente utilidades existentes, sino que reutilice tus Traits, interfaces, clases base y convenciones arquitectónicas locales.
+ **Ejemplo de uso real**: Referenciar una interfaz del sistema con @ en el editor y pedirle al LLM que implemente un nuevo driver manteniendo la compatibilidad con las abstracciones existentes en el proyecto.

`.cursorrules` **/ System Prompts de Proyecto**

+ **Definición breve**: Archivo de configuración en la raíz del repositorio que define las directrices arquitectónicas, estándares de código, estilos de formateo y frameworks permitidos para las respuestas del LLM dentro de ese proyecto.
+ **Por qué importa**: Actúa como el documento de onboarding definitivo. Evita tener que repetirle al LLM en cada prompt: "Usa PHP 8.3, no uses controladores pesados, aplica Inyección de Dependencias y escribe tests en Pest".
+ **Ejemplo de uso real**: Un archivo `.cursorrules` configurado con la regla: "Nunca uses la fachada DB:: directamente en controladores; encapsula las consultas SQL complejas en clases Query dedicadas y documenta con PHPDoc".

**In-Editor Inline Edits vs. Multi-file Composer/Agent**

+ **Definición breve**: Inline Edits modifica selectivamente una función o bloque de código dentro del archivo abierto actualmente (ej. `Cmd+K` / `Ctrl+K`). Multi-file Composer/Agent inspecciona, crea, edita y elimina múltiples archivos simultáneamente a través de todo el proyecto.
+ **Por qué importa**: Permite alternar la precisión táctica a nivel de función con la orquestación estratégica a nivel de características completas (Feature Slices).
+ **Ejemplo de uso real**: Usar Inline Edits para optimizar un bucle dentro de una clase de servicio, y usar el Multi-file Composer para crear un nuevo endpoint API que requiere Controller, Request Validation, Service, Resource, DTO y un Test de integración.

**Vibe Coding vs. Human-in-the-Loop Engineering**

+ **Definición breve**: Vibe Coding se refiere a programar mediante lenguaje natural aceptando sugerencias a ciegas sin revisar el código subyacente. Human-in-the-Loop (HITL) es el enfoque riguroso donde el ingeniero actúa como Arquitecto y Revisor Técnico de Elite, usando la IA para la ejecución táctica pero auditando cada cambio.
+ **Por qué importa**: El Vibe Coding genera deuda técnica acumulada, vulnerabilidades de seguridad e incoherencias arquitectónicas a escala. El paradigma HITL garantiza velocidad de entrega sin degradar el rigor de producción.
+ **Ejemplo de uso real**: Dejar que el Agente implemente una funcionalidad compleja, pero exigirle la creación de tests unitarios y revisar línea por línea el git diff antes de autorizar el commit.

**RAG (Retrieval Augmented Generation | Generación Aumentada por Recuperación)**

+ **Definición breve**: Técnica que combina la potencia de recuperación de información externa (como bases de datos vectoriales, motores de búsqueda o servidores MCP) con las capacidades generativas de un LLM. Antes de que el modelo responda, el sistema busca fragmentos de datos relevantes basados en la consulta del usuario y los inyecta en el contexto para que el modelo redacte una respuesta precisa y fundamentada.
+ **Por qué importa**: Los LLM tienen una ventana de contexto limitada y su conocimiento de entrenamiento es estático. RAG permite que la IA consulte fuentes de datos privadas, dinámicas y en tiempo real (como la base de datos de tu empresa o documentación actualizada) sin necesidad de reentrenar el modelo, reduciendo drásticamente las alucinaciones.
+ **Ejemplo de uso real**: Conectar un agente de IA a la documentación interna de una API corporativa mediante un índice vectorial para que, cuando un desarrollador pregunte cómo implementar un endpoint de pagos, el sistema recupere el fragmento exacto del manual y el LLM genere el código adaptado a la versión actual.

---

## 2. ESQUEMA DE HERRAMIENTAS Y TECNOLOGÍAS

| Categoría                   | Nombre de la Herramienta  | Tipo                          | Ventaja Principal                                                                                                     | Nivel de Control / Autonomía                                                                    |
|-----------------------------|---------------------------|-------------------------------|-----------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| 1. IDEs Nativos de IA       | Cursor                    | Editor (Fork VS Code)         | Indexado de contexto profundo de codebase y rendimiento de edición multi-archivo impecable.                           | Medio-Alto: Control continuo con interacción via UI y diffs integrados.                         |
| 1. IDEs Nativos de IA       | Windsurf                  | Editor (Fork VS Code)         | Concepto de Cascade Flow: vinculación continua entre la intención del usuario y la ejecución paso a paso.             | Alto: Capacidad de ejecución fluida con interrupción por el desarrollador.                      |
| 1. IDEs Nativos de IA       | Trae                      | Editor (Nativo)               | Alternativa gratuita enfocada en un flujo de trabajo optimizado con soporte para Claude 3.5/3.7 y GPT-4o.             | Medio: Edición asistida e interacción guiada por workspace.                                     |
| 2. Agentes CLI / Terminal   | Claude Code               | CLI Tool                      | Agente autónomo de terminal de alta precisión para refactorizaciones masivas y ejecuciones de comandos de sistema.    | Muy Alto (Autónomo): Opera en bucles directos en la shell bajo supervigilancia por comandos.    |
| 2. Agentes CLI / Terminal   | Aider                     | CLI Tool (Python)             | Integración nativa excepcional con Git; crea commits atómicos explicativos automáticamente por cada cambio.           | Alto: Control estricto mediante terminal con trazabilidad total en Git.                         |
| 2. Agentes CLI / Terminal   | OpenCode                  | CLI Tool (Open Source)        | Motor interactivo de terminal altamente personalizable, integrable con proveedores locales o BYOK.                    | Alto: Ejecución directa en terminal con soporte para modelos locales/remotos.                   |
| 3. Extensiones Abiertas     | Cline (prev. Claude Dev)  | Extensión VS Code             | Permite controlar terminales, modificar archivos y consumir MCPs con arquitectura Open Source y BYOK.                 | Alto: Requiere aprobación humana paso a paso (Human-in-the-loop).                               |
| 3. Extensiones Abiertas     | Continue.dev              | Extensión VS Code / JetBrains | Autocompletado y chat multi-modelo integrable con modelos locales (Ollama/LM Studio) y de nube.                       | Medio: Asistencia puntual y autocompletado controlado.                                          |
| 4. Protocolos / MCP         | PostgreSQL MCP Server     | Servidor MCP                  | Expone el esquema, estadísticas de índices y capacidad de consulta al agente sin revelar credenciales maestras.       | N/A (Infraestructura): Conector que habilita lectura/ejecución al Agente.                       |
| 4. Protocolos / MCP         | GitHub / Docker MCP       | Servidor MCP                  | Permite al LLM gestionar PRs, inspeccionar logs de contenedores y consultar estados de despliegues.                   | N/A (Infraestructura): Protocolo de integración e interoperabilidad.                            |

---

### 3. PLAN DE ACCIÓN Y HOJA DE RUTA SECUENCIAL (ROADMAP)

1. **Fase 1: Fundamentos de Prompt Engineering para Código y Contexto Local**  
   *Duración: 1 Semana*
   > * **Herramientas a dominar:** `Cursor` o `Windsurf`, extensión `Continue.dev`.
   >
   > * **Habilidades clave:**
   >   * **Técnica de prompt estructurado:** Contexto + Rol + Tarea + Restricciones + Formato de Salida.
   >   * **Inyección efectiva de contexto** usando sintaxis `@` (`@Files`, `@Codebase`, `@Git`, `@Docs`).
   >   * **Configuración de reglas de proyecto iniciales** (`.cursorrules`).
   >   * **Control estricto de diffs** para evitar alucinaciones en funciones existentes.
   >
   > * **Proyecto práctico:**
   >   * Tomar un módulo backend monolítico legacy (ej. un controlador con lógica de negocio acoplada) y refactorizarlo a un patrón de capa de servicios usando *Inline Edits* y chat local.
   >   * Escribir un archivo `.cursorrules` robusto para el repositorio con las normas de estilo y patrones de diseño de la empresa.

2. **Fase 2: Workflows Multiarchivo y Test-Driven AI Development (TDAID)**  
   *Duración: 2 Semanas*
   > * **Herramientas a dominar:** `Cursor Composer` / `Windsurf Cascade`, motores de ejecución de tests locales.
   >
   > * **Habilidades clave:**
   >   * **Orquestación de cambios** que afectan múltiples capas (`Ruta -> Validación -> Servicio -> Repositorio`).
   >   * **Ciclo de desarrollo TDD asistido:** Pedir al LLM que genere la suite de pruebas unitarias/integración antes de implementar la lógica.
   >   * **Debugging asistido** pasando la salida de consola y trazas de error de los tests al contexto del Composer.
   >
   > * **Proyecto práctico:**
   >   * Desarrollar una nueva `API REST/GraphQL` completa desde cero en un proyecto existente.
   >   * El prompt inicial debe exigir la creación de tests de integración (ej. Pest o PHPUnit). Utilizar el agente para iterar sobre el código hasta que el 100% de la suite de pruebas esté en verde.
3. **Fase 3: Agentes de Terminal y Automatización CLI**
   *Duración: 2 Semanas*
   > * **Herramientas a dominar:** `Claude Code`, `Aider`.
   >
   > * **Habilidades clave:**
   >   * **Delegación de tareas complejas en la shell** (ej. ejecuciones de comandos Artisan, Migraciones, depuración de logs).
   >   * **Gestión de flujos Git atómicos mediante agentes CLI** (commits auto-explicativos, resolución de conflictos de merge).
   >   * **Uso de agentes de terminal** para análisis de cobertura y resolución masiva de errores de linter/estáticos (ej. `PHPStan level 8`, `ESLint`).
   >
   > * **Proyecto práctico:**
   >   * Ejecutar un análisis de código estático exigente en un repositorio real.
   >   * Lanzar Claude Code o Aider para que lea los reportes de error de PHPStan/ESLint, analice los tipos, aplique los arreglos de tipo en el código local de forma autónoma y valide cada cambio contra la suite de tests.
4. **Fase 4: Ecosistema Avanzado MCP (Model Context Protocol) e Integraciones**
   *Duración: 3 Semanas*
   > * **Herramientas a dominar:** Servidores MCP (`PostgreSQL`, `GitHub`, `Docker`, `Filesystem`, `Brave Search`), `Cline`.
   >
   > * **Habilidades clave:**
   >   * **Instalación, configuración y aseguramiento de servidores MCP locales**.
   >   * **Orquestación de agentes con acceso a BBDD de desarrollo y entornos Dockerizados**.
   >   * **Automatización de tareas de infraestructura ligera y diagnóstico de bases de datos mediante lenguaje natural**.
   >
   > * **Proyecto práctico:**
   >   * Configurar un entorno local con Cline + MCP PostgreSQL Server + MCP Docker Server.
   >   * Solicitar al agente que analice las consultas lentas registradas en un contenedor PostgreSQL local, ejecute el plan de explicación (EXPLAIN), cree una migración para añadir los índices adecuados y verifique el rendimiento resultante.

### 4. CONSEJOS DE MENTALIDAD Y BUENAS PRÁCTICAS
1. **Actúa como el Arquitecto Revisor, no como el Mecánico**
Trata al LLM como a un desarrollador junior brillante con amnesia a corto plazo. La responsabilidad de la arquitectura, la seguridad, la elegancia y la escalabilidad del sistema sigue siendo 100% tuya. Nunca aceptes un `diff` o un `merge` sin haber leído y comprendido cada línea generada.

2. **Principio de Contexto Mínimo Viable (CMV)**
El enemigo número uno de la precisión en las respuestas de la IA es la "contaminación de contexto". Evita enviar todo el repositorio al LLM si solo necesitas resolver una lógica de cálculo puntual. Cuanto más limpio, específico y libre de código irrelevante sea el contexto inyectado, menor será la tasa de alucinaciones del modelo.

3. **Delimita la Seguridad de Datos y Código Propietario**
   + Regla estricta: Revisa las políticas de privacidad de datos de cada herramienta antes de indexar un codebase corporativo.
   + Asegúrate de activar las opciones de "Zero Data Retention" (ZDR) y desactivar explícitamente el uso de tus datos/código para el entrenamiento de modelos globales.
   + Utiliza archivos `.cursorignore` o `.ignore` para excluir de la indexación local secretos (`.env`), claves privadas, certificados, dumps de BBDD y archivos con datos sensibles.

4. **Mantén la Modularidad y el Tipado Estricto**
Los LLMs funcionan de manera exponencialmente mejor en codebases modulares, bien tipadas y con responsabilidades separadas. El tipado fuerte (TypeScript, PHP 8+ estricto, Python con Type Hints) actúa como una barrera natural contra alucinaciones: si la IA sugiere un método o un tipo incorrecto, el propio compilador o linter le señalará el error al agente de inmediato, permitiéndole auto-corregirse sin intervención humana.

---

## Cursos Destacados de IA para Desarrolladores (en Español)

### Cursos Gratuitos de Alto Impacto (YouTube y Plataformas Oficiales)

#### 1. Aprende a Programar con Agentes de IA desde Cero
* **Instructor / Creador:** MoureDev by Brais Moure
* **Plataforma:** YouTube (Gratis)
* **Por qué destaca:** Se enfoca en la **ingeniería de arneses (Harness Engineering)**, uso de agentes CLI como OpenCode, gestión de memoria de contexto mediante `Agents.md` e ingeniería de contexto para evitar el autocompletado tradicional.
> URL: `https://www.youtube.com/watch?v=H3gH_Fe6xvs`

#### 2. Claude Code: Curso Completo desde Cero
* **Instructor / Creador:** MoureDev
* **Plataforma:** YouTube (Gratis)
* **Por qué destaca:** Enseña a trabajar directamente en la terminal con el agente autónomo de Anthropic, cubriendo la ejecución automática de pruebas, refactorización de repositorios y automatización de flujos Git.
> URL: `https://www.youtube.com/watch?v=TCq7eZ9Lhc8`

#### 3. Curso de Desarrollo con IA: El Nuevo Programador
* **Instructor / Creador:** MoureDev
* **Plataforma:** YouTube (Gratis)
* **Por qué destaca:** Enfocado en **Spec-Driven Development (SDD)**, creación de *Skills* para agentes y la configuración práctica del protocolo **Model Context Protocol (MCP)** en entornos de desarrollo reales.
> URL: `https://www.youtube.com/watch?v=qHYi92zRn-s`

#### 4. Curso Completo de Programación y Desarrollo Web asistido por IA
* **Instructor / Creador:** Víctor Robles WEB
* **Plataforma:** YouTube (Gratis)
* **Por qué destaca:** Excelente pedagogía orientada al desarrollo web. Muestra cómo integrar herramientas como ChatGPT y GitHub Copilot en proyectos completos de Frontend y Backend.

#### 5. GitHub Copilot Fundamentals & Agent Mode
* **Plataforma:** Microsoft Learn (Gratis / Documentación interactiva en español)
* **Por qué destaca:** Recurso oficial de Microsoft. Cubre desde la formulación de instrucciones (*Prompt Engineering*) hasta los nuevos modos de agente de Copilot e integraciones con servidores MCP.

#### 6. Interactive Copilot Training
* **Plataforma:** GitHub Skills (Gratis / Repositorios interactivos)
* **Por qué destaca:** Aprendizaje práctico basado en proyectos (*learning-by-doing*), donde un bot evalúa tus Pull Requests y te guía dentro de la propia plataforma de GitHub.

---

### Cursos Profesionales de Pago (Udemy y Plataformas Especializadas)

#### 7. Inteligencia Artificial para el Diseño y Desarrollo Web
* **Instructor:** Juan Fernando Urrego
* **Plataforma:** Udemy (Puntuación 4.5/5)
* **Por qué destaca:** Enfocado en acelerar la maquetación, generación de assets y prototipado rápido de código combinando LLMs con herramientas visuales.
> URL: `https://www.udemy.com/course/inteligencia-artificial-para-el-diseno-y-desarrollo-web/`

#### 8. Dominando GitHub Copilot y la Programación Asistida por IA
* **Plataforma:** Udemy
* **Por qué destaca:** Enfilado a flujos de trabajo de nivel Senior: refactorización de código legacy, generación de suites de tests unitarios y documentación de APIs en proyectos reales.

#### 9. Curso Profesional de Prompt Engineering para Desarrolladores
* **Plataforma:** Coursera / Microsoft (Auditoría gratuita disponible)
* **Por qué destaca:** Creado junto a Microsoft, se centra en la estructura exacta de prompts que un desarrollador debe enviar para evitar alucinaciones en lógica de negocio compleja.
* **Instructores de referencia**: Iván Pinar Domínguez (autor del curso `IA para desarrollo SW con Cursor AI y ChatGPT`) | Julio Colomer (en sus formaciones avanzadas de `IA Generativa, LLM Apps y Cursor AI`).
> URL: `https://www.udemy.com/course/ia-para-desarrollo-sw-con-cursor-ai-y-chatgpt/?couponCode=26BBPAA2MX`
> URL: `udemy.com/course/curso-completo-de-model-context-protocol-mcp-aplicado-a-ia/` | Curso de MCP: Conecta LLMs y Agentes de IA con Apps Externas / Santiago Hernández
---

### 🎯 Consejo Profesional de Formador de RR.HH.

Al estructurar un plan de capacitación corporativo o personal para ingenieros experimentados, debes evitar cometer el error habitual de **enviarlos a hacer cursos introductorios de "Qué es la IA" o "Cómo redactar prompts básicos"**. 

Un programador senior no necesita aprender a programar; necesita aprender a **dirigir y auditar la ejecución de un agente**.

#### Recomendación de Ruta Formativa

1. **Ruta Gratuita Recomendada (La opción más eficiente):**
   Empieza directamente con la saga de contenidos de **MoureDev en YouTube** (empezando por el de *Desarrollo con IA: El Nuevo Programador*). Cubren conceptos avanzados como **MCP** y **agentes en terminal**, que representan el estándar actual de la industria.

2. **Ruta Oficial de Certificación / Capacitación Expres:**
   Si la empresa requiere certificar competencias de forma estandarizada, la mejor opción es el itinerario oficial de **Microsoft Learn (GitHub Copilot Fundamentals)**. Es gratuito, corporativo y directo a la práctica.

#### Criterios de Evaluación para Desarrolladores tras la Formación
* No deben usar la IA como un buscador simple, sino como un **asistente multi-archivo integrado** (como Cursor o Copilot Agent Mode).
* Deben saber configurar las reglas del proyecto (`.cursorrules` o configuraciones de proyecto) antes de solicitar código para mantener los estándares de arquitectura.
* Deben aplicar siempre el principio de **Human-in-the-loop**: la responsabilidad de la auditoría y el código en producción sigue siendo 100% del ingeniero.


### Cursos varios
+ [Talleres de Herramientas e IA](https://www.youtube.com/watch?v=csIAc8rwooc&list=PLNdFk2_brsRfI9xgqz3o6YuVplLOMckUt)

---

## Suscripciones a anular
- Claude Code (bazo.pedro@gmail.com)

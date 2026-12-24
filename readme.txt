================================================================================
PRUEBA TECNICA QA AUTOMATION - PLAYWRIGHT + SERENITY/JS (SCREENPLAY PATTERN)
Ejercicio 1: E2E SauceDemo | Ejercicio 2: REST API Demoblaze
================================================================================

1. DESCRIPCION GENERAL
--------------------------------------------------------------------------------
Repositorio unificado de automatizacion hibrida (UI + API) implementado con
Playwright y TypeScript (modo estricto), integrando Serenity/JS por decision
arquitectonica propia para aplicar el patron Screenplay.

- Ejercicio 1 (E2E - https://www.saucedemo.com/):
  Flujo completo de compra para usuario estandar: autenticacion, adicion
  dinamica de dos productos, verificacion del contador y contenido del carrito,
  diligenciamiento del checkout y validacion de la confirmacion
  "THANK YOU FOR YOUR ORDER".

- Ejercicio 2 (REST API - https://api.demoblaze.com):
  Pruebas automatizadas sobre los servicios /signup y /login cubriendo:
  1. Creacion de un nuevo usuario en /signup.
  2. Intento de creacion de un usuario ya existente en /signup.
  3. Autenticacion exitosa con credenciales validas en /login.
  4. Rechazo de autenticacion con contrasena incorrecta en /login.
  5. Rechazo de autenticacion con usuario y contrasena inexistentes en /login.
  Cada caso captura y adjunta en crudo sus entradas y salidas (JSON) en el
  reporte HTML.

2. PRERREQUISITOS
--------------------------------------------------------------------------------
- Node.js v18 o superior (node -v)
- npm v9 o superior (npm -v)
- Git instalado

3. ESTRUCTURA DEL PROYECTO
--------------------------------------------------------------------------------
technical_test_aut/
├── src/
│   ├── config/
│   │   ├── env.ts                   # Carga y validacion Fail-Fast de variables .env
│   │   └── demoblaze.constants.ts   # Endpoints, codigos HTTP y mensajes esperados
│   ├── fixtures/
│   │   └── api.fixture.ts           # Fixture API con interceptor de trazas JSON crudas
│   ├── models/                      # Interfaces TypeScript (CheckoutData, AuthPayload)
│   ├── ui/                          # Localizadores desacoplados por pagina (data-test)
│   ├── tasks/                       # Acciones de negocio UI y API (Screenplay)
│   ├── questions/                   # Consultas tipadas con Answerable<T> (UI y API)
│   └── utils/
│       └── testData.ts              # Generacion dinamica de usuarios unicos (UUID)
├── tests/
│   ├── e2e/purchase-flow.spec.ts    # Escenario E2E SauceDemo
│   └── api/demoblaze-auth.spec.ts   # Escenarios REST API Demoblaze
├── playwright-report/               # Reporte HTML interactivo (traces, capturas, JSON)
├── .env.example                     # Plantilla de variables de entorno
├── playwright.config.ts             # Configuracion de proyectos (e2e-chromium y api)
├── tsconfig.json                    # Configuracion TypeScript (strict: true)
├── readme.txt                       # Instrucciones de ejecucion
└── conclusiones.txt                 # Hallazgos y conclusiones tecnicas

4. INSTALACION Y CONFIGURACION PASO A PASO
--------------------------------------------------------------------------------
Paso 1: Clonar el repositorio
    git clone <URL_DEL_REPOSITORIO>
    cd technical_test_aut

Paso 2: Instalar dependencias
    npm install

Paso 3: Instalar el navegador Chromium de Playwright
    npx playwright install chromium

Paso 4: Configurar variables de entorno
    Duplicar ".env.example" y renombrarlo a ".env" en la raiz del proyecto:

    BASE_URL=https://www.saucedemo.com/
    SAUCE_USERNAME=standard_user
    SAUCE_PASSWORD=secret_sauce
    DEMOBLAZE_API_URL=https://api.demoblaze.com

5. EJECUCION DE PRUEBAS Y VALIDACIONES
--------------------------------------------------------------------------------
- Validar tipado estricto de TypeScript (0 errores):
    npm run typecheck

- Ejecutar toda la suite (E2E + API):
    npm test

- Ejecutar unicamente Ejercicio 1 (E2E SauceDemo):
    npm run test:e2e

- Ejecutar Ejercicio 1 con navegador visible:
    npm run test:headed

- Ejecutar unicamente Ejercicio 2 (REST API Demoblaze):
    npm run test:api

6. VISUALIZACION DE REPORTES Y EVIDENCIAS
--------------------------------------------------------------------------------
Al finalizar la ejecucion, Serenity/JS genera el log narrativo en consola y
Playwright genera el reporte HTML completo (con capturas, Trace Viewer y los
adjuntos JSON en crudo de entradas/salidas de la API).

Para abrir el reporte HTML:
    npm run report

La carpeta "playwright-report/" se incluye en el repositorio con la evidencia
de la ultima ejecucion exitosa.
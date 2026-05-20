# AngularSetupProject

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.1.

## Sakai (PrimeNG) template

The UI is based on the official [**Sakai-ng**](https://github.com/primefaces/sakai-ng) admin template for PrimeNG: app shell (sidebar, topbar, footer), dashboard, UI kit demos, auth pages (`/auth/login`, etc.), landing, and documentation. Global styles live under `src/assets/` (layout SCSS, Tailwind + PrimeUI plugin). PrimeNG is configured with the Aura preset and dark mode via the `.app-dark` selector (`src/app.config.ts`).

Upstream Sakai keeps `src/assets` as a **git submodule** (`sakai-assets`). This repo vendors the full `src/assets` tree so you do not need submodules for a normal clone.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

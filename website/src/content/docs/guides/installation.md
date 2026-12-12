---
title: Installation
description: Install a framework package, import its module and fix the two build settings a new Angular 22 app needs.
---

Pick the package for the UI you want. [`@ajsf/material`](https://www.npmjs.com/package/@ajsf/material) renders with [Angular Material](https://material.angular.dev), [`@ajsf/primeng`](https://www.npmjs.com/package/@ajsf/primeng) renders with [PrimeNG](https://primeng.org), and there are Bootstrap 3, Bootstrap 4 and Bootstrap 5 packages alongside them.

`@ajsf/material` renders Angular Material components, so it declares `@angular/material` and `@angular/cdk` as peer dependencies. Your app needs both installed and a Material theme. `ng add @angular/material` installs both, writes a theme to `src/material-theme.scss`, adds it to the `angular.json` styles and links the Roboto and Material Symbols fonts in `index.html`:

```shell
ng add @angular/material
```

Then install AJSF. npm uses the current `latest` release when no version is specified:

```shell
npm install @ajsf/material
```

Or with [Yarn](https://yarnpkg.com):

```shell
yarn add @ajsf/material
```

For an older Angular major, install the matching AJSF major as described in
[Version compatibility](/ajsf/guides/versions/).

For PrimeNG setup, including theme configuration, see the [`@ajsf/primeng` getting started guide](https://github.com/texaryn/ajsf/blob/main/projects/ajsf-primeng/README.md).

Then import `MaterialDesignFrameworkModule` in the `imports` of the standalone component that renders the form, which is how `ng new` scaffolds an Angular 22 app. The module provides everything the form needs, so `app.config.ts` stays as `ng new` wrote it:

```typescript
import { Component } from '@angular/core';
import { MaterialDesignFrameworkModule } from '@ajsf/material';

@Component({
  selector: 'app-root',
  imports: [MaterialDesignFrameworkModule],
  templateUrl: './app.html',
})
export class App { }
```

In an app that still bootstraps an `NgModule`, add the framework module to that module's `imports` instead. The declared component needs `standalone: false`, since components are standalone by default:

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MaterialDesignFrameworkModule } from '@ajsf/material';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [ AppComponent ],
  imports: [ BrowserModule, MaterialDesignFrameworkModule ],
  bootstrap: [ AppComponent ]
})
export class AppModule { }
```

No animations setup is needed. With Angular Material 22, the select, datepicker, expansion panel, tabs and stepper widgets open, switch and submit without `@angular/animations` installed and with nothing logged to the console. `ng new` does not install that package, so importing `BrowserAnimationsModule` fails the build with `Could not resolve "@angular/animations/browser"`, and Angular has deprecated it since 20.2.

Zoneless change detection, the Angular 22 default, works as well: no `zone.js` is needed.

`@ajsf/material` takes the initial bundle of a new app to 1.51 MB, and `ng new` sets a 1 MB `maximumError` budget, so `ng build` fails with `bundle initial exceeded maximum budget`. Raise the `initial` budget in the `production` configuration of `angular.json`:

```json
{
  "type": "initial",
  "maximumWarning": "2MB",
  "maximumError": "2.5MB"
}
```

`@ajsf/primeng` needs the same change (1.55 MB). The Bootstrap packages and `@ajsf/core` stay under 1 MB.

The build also warns that `ajv` and `ajv-formats` are not ES modules. That warning is harmless, and adding both to `allowedCommonJsDependencies` in the build `options` silences it:

```json
"allowedCommonJsDependencies": ["ajv", "ajv-formats"]
```

Six framework modules are available. Choose the one that matches the UI you want:

* `MaterialDesignFrameworkModule` from `@ajsf/material` for Material Design
* `PrimengFrameworkModule` from `@ajsf/primeng` for PrimeNG
* `Bootstrap3FrameworkModule` from `@ajsf/bootstrap3` for Bootstrap 3
* `Bootstrap4FrameworkModule` from `@ajsf/bootstrap4` for Bootstrap 4
* `Bootstrap5FrameworkModule` from `@ajsf/bootstrap5` for Bootstrap 5
* `JsonSchemaFormModule` from `@ajsf/core` for plain HTML (no styling)

All six are used the same way, in the imports of a standalone component or an `NgModule`, and none needs extra providers. In 22.2.1 and earlier, a standalone component that imports only `JsonSchemaFormModule` also needs `providers: [FrameworkLibraryService]`, imported from `@ajsf/core`, or the form fails with `NG0201`.

It is also possible to load multiple frameworks and switch between them at runtime, like the example playground on GitHub. But most typical sites will just load one framework.

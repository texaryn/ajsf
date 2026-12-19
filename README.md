<p align="center">
  <img src="https://raw.githubusercontent.com/texaryn/ajsf/main/docs/logo/ajsf-wordmark.svg" alt="ajsf" width="200">
</p>

# AJSF: Angular JSON Schema Form

**Turn a JSON Schema into a validated Angular 22 form with one component.** Render it with Angular Material, PrimeNG, Bootstrap 3, 4 or 5, or plain HTML, and get the data back on submit.

<p align="center">
  <a href="https://github.com/texaryn/ajsf/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/texaryn/ajsf/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=hamzahamidi_ajsf"><img src="https://sonarcloud.io/api/project_badges/measure?project=hamzahamidi_ajsf&metric=coverage" alt="SonarQube Cloud coverage"></a>
  <a href="https://www.npmjs.com/package/@ajsf/core"><img src="https://img.shields.io/npm/v/@ajsf/core.svg" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@ajsf/core"><img src="https://img.shields.io/npm/dm/@ajsf/core.svg" alt="npm downloads per month"></a>
  <a href="https://github.com/texaryn/ajsf/blob/main/LICENSE"><img src="https://img.shields.io/github/license/texaryn/ajsf.svg" alt="MIT licence"></a>
  <a href="https://github.com/texaryn/ajsf/stargazers"><img src="https://img.shields.io/github/stars/texaryn/ajsf.svg?style=social" alt="GitHub stars"></a>
</p>

<p align="center">
  <a href="https://texaryn.github.io/ajsf/playground/"><img src="https://raw.githubusercontent.com/texaryn/ajsf/main/docs/media/ajsf-demo.gif" alt="The playground rendering a JSON Schema as a Material form, submitting it, then rendering the same schema with Bootstrap 5"></a>
</p>

<p align="center">
  <a href="https://texaryn.github.io/ajsf/"><b>Documentation</b></a> ·
  <a href="https://texaryn.github.io/ajsf/playground/"><b>Live playground</b></a> ·
  <a href="https://texaryn.github.io/ajsf/api/"><b>API reference</b></a>
</p>

## Why AJSF

- **Built for Angular 22.** Standalone components and zoneless change detection work out of the box, with no `zone.js` and no `@angular/animations`.
- **One schema, six renderers.** Material, PrimeNG, Bootstrap 3, 4 and 5, or plain HTML, chosen with one input and switchable at runtime.
- **Validation comes from the schema.** JSON Schema drafts 4, 6 and 7, with built-in messages in 7 languages.
- **Existing forms carry over.** Inputs are mostly compatible with Angular Schema Form, React JSON Schema Form and JSON Form.
- **Extensible.** Replace any widget, add your own, or plug in a complete framework.

## Quick start

In an Angular 22 app, add Angular Material and the AJSF Material package:

```shell
ng add @angular/material
npm install @ajsf/material
```

Import the framework module in the component that renders the form:

```typescript
import { Component } from '@angular/core';
import { MaterialDesignFrameworkModule } from '@ajsf/material';

@Component({
  selector: 'app-root',
  imports: [MaterialDesignFrameworkModule],
  template: `
    <json-schema-form
      [schema]="schema"
      framework="material-design"
      (onSubmit)="save($event)">
    </json-schema-form>
  `,
})
export class App {
  schema = {
    type: 'object',
    properties: {
      name: { type: 'string', title: 'Name' },
      email: { type: 'string', format: 'email', title: 'Email' },
      subscribe: { type: 'boolean', title: 'Send me updates' },
    },
    required: ['name', 'email'],
  };

  save(data: unknown) {
    console.log(data);
  }
}
```

`ng serve` now shows a validated form. Before `ng build`, raise the `initial` bundle budget in `angular.json` to `2.5MB`: `@ajsf/material` takes a new app to 1.51 MB and `ng new` fails the build at 1 MB. The [installation guide](https://texaryn.github.io/ajsf/guides/installation/) covers this, `NgModule` apps and the other frameworks.

## Packages

| Package | Renders with | Angular module |
| --- | --- | --- |
| [`@ajsf/material`](https://www.npmjs.com/package/@ajsf/material) | Angular Material | `MaterialDesignFrameworkModule` |
| [`@ajsf/primeng`](https://www.npmjs.com/package/@ajsf/primeng) | PrimeNG | `PrimengFrameworkModule` |
| [`@ajsf/bootstrap5`](https://www.npmjs.com/package/@ajsf/bootstrap5) | Bootstrap 5 | `Bootstrap5FrameworkModule` |
| [`@ajsf/bootstrap4`](https://www.npmjs.com/package/@ajsf/bootstrap4) | Bootstrap 4 | `Bootstrap4FrameworkModule` |
| [`@ajsf/bootstrap3`](https://www.npmjs.com/package/@ajsf/bootstrap3) | Bootstrap 3 | `Bootstrap3FrameworkModule` |
| [`@ajsf/core`](https://www.npmjs.com/package/@ajsf/core) | Plain HTML | `JsonSchemaFormModule` |

The `@ajsf` major equals the Angular major it targets. For an older Angular, install the matching major, for example `npm install @ajsf/material@17` for Angular 17. See [Versions](https://texaryn.github.io/ajsf/guides/versions/) for the full mapping and upgrades from `0.8.0`.

## Documentation

- [Installation](https://texaryn.github.io/ajsf/guides/installation/): every framework, standalone and `NgModule` setup, build settings
- [Rendering a form](https://texaryn.github.io/ajsf/guides/usage/): from a schema, from data alone, or from a layout alone
- [Inputs and outputs](https://texaryn.github.io/ajsf/guides/inputs-and-outputs/): layouts, wizards, conditions, compatibility modes, debugging
- [Form options](https://texaryn.github.io/ajsf/guides/options/): every `options` key and its default
- [JSON Schema support](https://texaryn.github.io/ajsf/guides/json-schema/): supported drafts and known limits
- [Validation messages](https://texaryn.github.io/ajsf/guides/validation-messages/), [widgets](https://texaryn.github.io/ajsf/guides/widgets/) and [frameworks](https://texaryn.github.io/ajsf/guides/frameworks/)
- [API reference](https://texaryn.github.io/ajsf/api/), [release notes](https://github.com/texaryn/ajsf/releases) and [major upgrade notes](https://github.com/texaryn/ajsf/tree/main/docs/release-notes)

## Used by

[GovPay Portal](https://github.com/link-it/govpay-portal), [GeoNature-citizen](https://github.com/PnX-SI/GeoNature-citizen), [Stratos](https://github.com/cloudfoundry-community/stratos), [Sunbird RC](https://github.com/Sunbird-RC/sunbird-rc-ui), [TIBCO Cloud Composer](https://github.com/TIBCOSoftware/TCSTK-Angular), [XME.digital](https://github.com/xm-online/xm-webapp), [m9sweeper](https://github.com/m9sweeper/m9sweeper) and [more](https://texaryn.github.io/ajsf/reference/used-by/).

## Contributing

See the [contributing guide](https://github.com/texaryn/ajsf/blob/main/CONTRIBUTING.md). AJSF continues [dschnelldavis/Angular2-json-schema-form](https://github.com/dschnelldavis/angular2-json-schema-form) and is not affiliated with any organization.

## Sponsors

[Support AJSF through GitHub Sponsors](https://github.com/sponsors/hamzahamidi).

## License

[MIT](https://github.com/texaryn/ajsf/blob/main/LICENSE)

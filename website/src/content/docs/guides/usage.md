---
title: Rendering a form
description: Render a form from a schema, from data alone, or from a layout alone.
---

## Basic use

For basic use, after importing a framework module as described above, to display a form in your Angular component, simply add the following to your component's template:

```html
<json-schema-form
  [loadExternalAssets]="true"
  [schema]="yourJsonSchema"
  framework="material-design"
  (onSubmit)="yourOnSubmitFn($event)">
</json-schema-form>
```

Here, `schema` is a valid JSON Schema object and `onSubmit` calls a function that processes the submitted form data. Sample schemas are available in `demo/assets/example-schemas`.

`framework` selects the template set to render with. The default is `no-framework`. The possible values are:

* `material-design` for Material Design
* `primeng` for PrimeNG
* `bootstrap-3` for Bootstrap 3
* `bootstrap-4` for Bootstrap 4
* `bootstrap-5` for Bootstrap 5
* `no-framework` for plain HTML

Setting `[loadExternalAssets]="true"` loads assets the display framework needs from a CDN. It is useful while trying the library out, but production sites should load those assets themselves. See [Loading external assets required by a framework](/ajsf/guides/frameworks/#loading-external-assets-required-by-a-framework) for details.

Keep the brackets: the input is a boolean, and a project created by `ng new` rejects the plain attribute `loadExternalAssets="true"` with `TS2322`.

Note what this does and does not cover. For `bootstrap-4` and `bootstrap-5` it loads Bootstrap's CSS and JavaScript, so a form is styled straight away. For `material-design` it loads only the Material Icons and Roboto fonts: an Angular Material **theme is not included**, so add one to your app as `ng add @angular/material` offers to do, or the controls render unthemed.

## Data-only mode

Angular JSON Schema Form can also create a form entirely from a JSON object, with no schema, like so:

```html
<json-schema-form
  [loadExternalAssets]="true"
  [(ngModel)]="exampleJsonObject">
</json-schema-form>
```

```javascript
exampleJsonObject = {
  "first_name": "Jane", "last_name": "Doe", "age": 25, "is_company": false,
  "address": {
    "street_1": "123 Main St.", "street_2": null,
    "city": "Las Vegas", "state": "NV", "zip_code": "89123"
  },
  "phone_numbers": [
    { "number": "702-123-4567", "type": "cell" },
    { "number": "702-987-6543", "type": "work" }
  ], "notes": ""
};
```

In this mode, Angular JSON Schema Form automatically generates a schema from your data. The generated schema is relatively simple, compared to what you could create on your own. However, as the above example shows, it does detect and enforce string, number, and boolean values (nulls are also assumed to be strings), and automatically allows array elements to be added, removed, and reordered.

After displaying a form in this mode, use the `formSchema` and `formLayout` outputs to inspect the generated schema and layout. See [Debugging inputs and outputs](/ajsf/guides/inputs-and-outputs/#debugging-inputs-and-outputs).

The `ngModel` input supports Angular's bidirectional data binding, so an `onSubmit` function is not always necessary.

## Layout-only mode

A complete `layout` can create a form without a `schema`. AJSF infers fields from their keys and types from their widgets and listed choices. A layout containing `*` needs a schema or data input because the wildcard expands fields from the schema.

```javascript
const layout = [
  { key: 'name' },
  { key: 'age', type: 'integer' }
];
```

```html
<json-schema-form
  [layout]="layout"
  [(data)]="person">
</json-schema-form>
```

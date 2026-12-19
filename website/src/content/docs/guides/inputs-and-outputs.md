---
title: Inputs and outputs
description: Every input and output of json-schema-form, layout features, compatibility modes and debugging.
---

## Additional inputs and outputs

For more control over your form, you may provide these additional inputs:

* `layout` array with a custom form layout (see Angular Schema Form's [form definitions](https://github.com/json-schema-form/angular-schema-form/blob/master/docs/index.md#form-definitions) for information about how to construct a form layout)
* `data` object to populate the form with default or previously submitted values
* `options` object to set any global options for the form (see [Form options](/ajsf/guides/options/))
* `widgets` object to add custom widgets
* `externalSchemas` object to resolve external `$ref` values from schemas supplied by your application
* `language` string to set the error message language (currently supports `de`, `en`, `es`, `fr`, `it`, `pt`, and `zh`)
* `framework` string or object to set which framework to use

Index `externalSchemas` by each resource's absolute HTTP or HTTPS URI. The form resolves these references from the supplied objects and does not fetch URLs. Reference fragments can use JSON Pointer paths.

```javascript
const externalSchemas = {
  'https://example.test/address.json': {
    $id: 'https://example.test/address.json',
    type: 'object',
    properties: { city: { type: 'string' } }
  }
};
```

For `framework`, pass a custom framework object or the name of a loaded framework. The included names are `material-design`, `primeng`, `bootstrap-3`, `bootstrap-4`, `bootstrap-5`, and `no-framework`.

If you want more detailed output, you may provide additional functions for `onChanges` to read the values in real time as the form is being filled out, and you may implement your own custom validation indicators from the boolean `isValid` or the detailed `validationErrors` outputs.

## Dynamic message values

Message widgets can interpolate current form values with `{{values.path}}`. The text refreshes when the form changes, and the displayed value stays out of the form data.

```javascript
const layout = [
  'firstname',
  'lastname',
  { type: 'message', options: { message: 'Full name: {{values.firstname}} {{values.lastname}}' } },
];
```

Here is an example:

```html
<json-schema-form
  [schema]="yourJsonSchema"
  [layout]="yourJsonFormLayout"
  [(data)]="yourData"
  [options]="yourFormOptions"
  [widgets]="yourCustomWidgets"
  language="fr"
  framework="material-design"
  [loadExternalAssets]="true"
  (onChanges)="yourOnChangesFn($event)"
  (onSubmit)="yourOnSubmitFn($event)"
  (isValid)="yourIsValidFn($event)"
  (validationErrors)="yourValidationErrorsFn($event)">
</json-schema-form>
```

Note: If you prefer brackets around all your attributes, the following is functionally equivalent:

```html
<json-schema-form
[schema]="yourJsonSchema"
[layout]="yourJsonFormLayout"
[(data)]="yourData"
[options]="yourFormOptions"
[widgets]="yourCustomWidgets"
[language]="'fr'"
[framework]="'material-design'"
[loadExternalAssets]="true"
(onChanges)="yourOnChangesFn($event)"
(onSubmit)="yourOnSubmitFn($event)"
(isValid)="yourIsValidFn($event)"
(validationErrors)="yourValidationErrorsFn($event)">
</json-schema-form>
```

With this syntax, include the nested quotes (`"'` and `'"`) around language and framework names. Without the inner quotes, Angular reads the values as variables instead of strings. Attributes without brackets are read as strings and do not need inner quotes.

## Sequential wizard layouts

The core `wizard` widget shows one layout item at a time with Previous and Next buttons. Each step uses its `title` or `legend` as the step label. Set `options.previousLabel`, `options.nextLabel`, or `options.buttonHtmlClass` to customize the navigation. Material Design and PrimeNG map `wizard` to their stepper widgets.

```javascript
const layout = [{
  type: 'wizard',
  options: { previousLabel: 'Back', nextLabel: 'Continue' },
  items: [
    { type: 'section', options: { title: 'Contact' }, items: ['first_name', 'email'] },
    { type: 'section', options: { title: 'Profile' }, items: ['company'] },
    { type: 'section', items: [{ type: 'submit' }] },
  ],
}];
```

## Layout conditions

A layout item's `condition` can be a JSON Pointer string or a function supplied by application code. A serializable `functionBody` supports one `return` expression that compares a `model` property path or an `arrayIndices[n]` value with a primitive literal using `===` or `!==`. For custom logic, pass a function from application code. Other `functionBody` expressions are not evaluated, and the item remains visible. Existing layouts that used arbitrary JavaScript in `functionBody` must migrate to a condition function before upgrading.

## Single-input mode

You may also combine all your inputs into one compound object and include it as a `form` input, like so:

```javascript
const yourCompoundInputObject = {
  schema:    { ... },  // REQUIRED
  layout:    [ ... ],  // optional
  data:      { ... },  // optional
  options:   { ... },  // optional
  widgets:   { ... },  // optional
  language:   '...' ,  // optional
  framework:  '...'    // (or { ... }) optional
}
```

```html
<json-schema-form
  [form]="yourCompoundInputObject"
  (onSubmit)="yourOnSubmitFn($event)">
</json-schema-form>
```

You can also mix these two styles depending on your needs. In the example playground, all examples use the combined `form` input for `schema`, `layout`, and `data`, which enables each example to control those three inputs, but the playground uses separate inputs for `language` and `framework`, enabling it to change those settings independent of the example.

Combining inputs is useful when each form stores its data and schema together. Separate inputs are often clearer for one form or several forms with the same structure. A custom layout can still be stored with its schema and passed through the combined input.

## Compatibility modes

If you have used Angular Schema Form for AngularJS, React JSON Schema Form, or JSON Form for jQuery, Angular JSON Schema Form recognizes their input names and custom input objects. It also accepts the [truncated schema format supported by JSON Form](https://github.com/joshfire/jsonform/wiki#schema-shortcut), though a draft 3 `required: true` on a property is dropped with a console warning. See [JSON Schema versions](/ajsf/guides/json-schema/) for the drafts AJSF supports.

Angular Schema Form (AngularJS) compatibility:

```html
<json-schema-form
  [schema]="yourJsonSchema"
  [form]="yourAngularSchemaFormLayout"
  [(model)]="yourData">
</json-schema-form>
```

React JSON Schema Form compatibility:

```html
<json-schema-form
  [schema]="yourJsonSchema"
  [UISchema]="yourReactJsonSchemaFormUISchema"
  [(formData)]="yourData">
</json-schema-form>
```

JSON Form (jQuery) compatibility:

```html
<json-schema-form
  [form]="{
    schema: yourJsonSchema,
    form: yourJsonFormLayout,
    customFormItems: yourJsonFormCustomFormItems,
    value: yourData
  }">
</json-schema-form>
```

Bidirectional data binding works with the `data`, `model`, `ngModel`, and `formData` inputs. It does not work with the combined `form` input.

## Debugging inputs and outputs

Finally, Angular JSON Schema Form includes some additional inputs and outputs for debugging:

* `debug` input: shows the current data, validity and validation errors under the form, updated as the user types.
* `loadExternalAssets` input: loads the external JavaScript and CSS the selected framework needs from a CDN. Useful while trying the library out, but not reliable enough for production, where you should load those assets yourself. If the console reports that an asset failed to load (jQuery, for example, which Bootstrap 3 needs), reloading the page usually fixes it.
* `formSchema` and `formLayout` outputs: return the final schema and layout used to build the form. That shows how your inputs were modified, or, if you gave none, the ones generated from your data.

```html
<json-schema-form
  [schema]="yourJsonSchema"
  [debug]="true"
  [loadExternalAssets]="true"
  (formSchema)="showFormSchemaFn($event)"
  (formLayout)="showFormLayoutFn($event)">
</json-schema-form>
```

---
title: Form options
description: Every key of the options input, its default, and what it changes.
---

Pass options through the `options` input, or as `options` inside the combined `form` input, which wins when both set a key. Keys merge into the defaults one level deep: `defautWidgetOptions` merges key by key, and every other key replaces its default.

```html
<json-schema-form
  [schema]="schema"
  [options]="{ addSubmit: false, defautWidgetOptions: { listItems: 0 } }">
</json-schema-form>
```

## Form options

| Option | Default | Effect |
| --- | --- | --- |
| `addSubmit` | `'auto'` | `true` or `'auto'` appends a Submit button when the layout has no `submit` item, including a custom layout. `false` never adds one. |
| `autocomplete` | `true` | Sets `autocomplete="on"` or `"off"` on the `<form>` element. |
| `debug` | `false` | Shows a box under the form with the current data, validity and validation errors, updated as the user types. The `debug` input does the same. In Bootstrap, `debug: true` on a layout item shows that field's value and errors under it. |
| `disableInvalidSubmit` | `true` | Disables the submit button while the form is invalid. A submit item with its own `disabled` option keeps that value. |
| `formDisabled` | `false` | Disables every field and the array add button, hides array remove and reorder controls, and disables the submit and reset buttons. Values stay in the data. Disabling the form through `ngModel` or a reactive form control has the same effect, and keeps values the user has typed. |
| `formReadonly` | `false` | Applies `readonly` to every field, overriding `readonly: false` on a layout item, so the array add button is disabled and remove and reorder controls are hidden. Submit and other buttons stay enabled. |
| `pristine` | `{ errors: true, success: true }` | `errors: false` hides a field's error message and error state until its value changes, whatever `validateOnRender` and `feedbackOnRender` say. `success: false` does the same for the success state, which only Bootstrap 3 shows. Material's own field outline follows Angular Material's error rule. |
| `returnEmptyFields` | `false` | `true` keeps empty fields in the submitted data, as `""`, `0`, `null` or an empty container depending on the type. Those values can fail `format`, `enum`, `minLength` or `minimum`, which makes the form invalid. `defautWidgetOptions.returnEmptyFields` is read when this key is not set. |
| `setSchemaDefaults` | `'auto'` | Fills schema `default` values into the form. `'auto'` fills them only when no data was given, `true` always fills them, `false` never does. |
| `setLayoutDefaults` | `'auto'` | Applies `default` values set on layout items, with the same three values. `'auto'` also applies them to new array items. |
| `supressPropertyTitles` | `false` | `true` stops a property's name from being used as its title when the schema and layout give none. The spelling is part of the public API. |
| `validateOnRender` | `'auto'` | `true` shows every field's errors immediately. `'auto'` shows errors for fields that already have a value. `false` waits until each field is touched. |
| `widgets` | `{}` | Custom widgets, keyed by type, registered before the form builds. Same as the `widgets` input. |
| `defautWidgetOptions` | see below | Defaults copied into every layout item. The spelling is part of the public API. |

`framework`, `language` and `loadExternalAssets` are read from their own inputs, not from `options`.

## Widget defaults

These keys sit under `defautWidgetOptions` and apply to every item. A single item overrides them through its own `options` in the layout, or through `x-schema-form` in the schema.

| Option | Default | Effect |
| --- | --- | --- |
| `listItems` | `1` | Array items created when the data has none, kept within `minItems` and `maxItems`. |
| `addable` | `true` | `false` removes the add button from arrays and `$ref` items. |
| `orderable` | `true` | `false` turns off drag reordering of array items. |
| `removable` | `true` | `false` removes the remove button from array items. |
| `readonly` | `false` | Renders controls read only. Selects, checkboxes and radios, which have no read only state, render disabled. Their values are still submitted. |
| `notitle` | `false` | Hides the label. Material and PrimeNG show the title as a placeholder instead. |
| `validationMessages` | from `language` | Custom error messages. See [Validation messages](/ajsf/guides/validation-messages/). |
| `enableErrorState` | `true` | Bootstrap only: marks invalid fields with the framework's error class. |
| `enableSuccessState` | `true` | Bootstrap 3 only: marks valid fields with `has-success`. |
| `feedback` | `false` | Bootstrap 3 only: shows a feedback icon inside the field. |
| `feedbackOnRender` | `false` | Bootstrap only: shows error and success states before a field is touched. |

`disableErrorState` and `disableSuccessState` are accepted in `defautWidgetOptions` and set the matching `enable` option to the opposite value.

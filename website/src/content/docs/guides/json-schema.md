---
title: JSON Schema support
description: Supported JSON Schema drafts, multi-type properties, additional properties and known limits.
---

Draft 4, 6 and 7 schemas work as they are. Drafts 1 to 3 were dropped in `19.0.0`: a
property level `required`, `optional` or `requires` is removed, with a console warning
naming the properties, so move those into a draft 4 `required` array.

| Draft | Status |
| --- | --- |
| Draft 1, 2, 3 | Not supported since `19.0.0` |
| Draft 4 | Supported, converted to draft 7 internally |
| Draft 6 | Supported directly |
| Draft 7 | Supported, including `if`, `then` and `else` |
| 2019-09, 2020-12 | Not supported yet |

Every schema passes through `convertSchemaToDraft6` before the form is built. Despite the
name, a draft 4 schema comes out stamped as draft 7. Keywords it does not recognise are
carried through untouched rather than dropped, which is why draft 7 schemas validate
correctly.

A schema without `$schema` is read as draft 7.

When a property declares more than one type, AJSF presents a type selector and
builds the control for the selected type. The original JSON Schema `type` array
remains in force, so validation keeps its any-match behavior. For example, this
schema lets a user edit `destination` as either text or an object:

```json
{
  "type": "object",
  "properties": {
    "destination": {
      "type": ["string", "object"],
      "properties": {
        "url": { "type": "string" }
      }
    }
  }
}
```

See the [JSON Schema documentation for `type`](https://json-schema.org/understanding-json-schema/reference/type#type)
for the validation semantics.

For object schemas, set `additionalProperties` to a schema to render undeclared
fields already present in form data. This also works when the object schema has
no `properties` entry. Fields listed in `ui:order` stay in that order, and
remaining additional fields follow their order in the data. With
`additionalProperties: false`, undeclared fields are not rendered. AJSF discovers
additional fields from existing data and does not add controls for creating new
arbitrary keys.

Two limits are worth knowing about before you rely on them.

**Draft 7 conditionals validate, but the layout does not follow them.** `if`, `then` and
`else` are enforced, so a field that becomes required because of another field's value
really is required and the form will not submit without it. The layout is built once,
though, so that field shows no required marker and no message, even after it is touched
or the user tries to submit: with the default options Submit stays disabled and nothing
names the missing field. `readOnly` and
`writeOnly` are accepted and currently have no effect: they are annotations, and neither
the validator nor the widgets act on them.

**2020-12 is not supported yet.** A schema declaring
`"$schema": "https://json-schema.org/draft/2020-12/schema"` fails to compile and the form
does not render, so it fails loudly rather than quietly. It needs a newer validator, and
`prefixItems` replaces the array form of `items`, which is how AJSF recognises tuples.

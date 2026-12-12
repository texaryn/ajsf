---
title: Widgets
description: File fields, and adding or replacing the widgets a form is built from.
---

In addition to a large number of user-settable options, Angular JSON Schema Form also has the ability to load custom form control widgets and layout frameworks. All forms are constructed from these basic components. The default widget library includes all standard HTML 5 form controls, as well as several common layout patterns, such as multiple checkboxes and tab sets. The default framework library includes templates to style forms using Material Design, PrimeNG, Bootstrap 3, Bootstrap 4, or Bootstrap 5 (or plain HTML with no formatting, which is not useful in production, but can be helpful for development and debugging).

## File fields

Use the `file` widget on a string schema to store one selected file as a data URL. Use it on an array of strings to allow multiple files and store one data URL per file. Set `x-schema-form.options.accept` to filter the file types offered by the browser.

```javascript
const schema = {
  type: 'object',
  properties: {
    document: {
      type: 'string',
      'x-schema-form': { type: 'file', options: { accept: '.pdf,application/pdf' } }
    },
    images: {
      type: 'array',
      items: { type: 'string' },
      'x-schema-form': { type: 'file', options: { accept: 'image/*' } }
    }
  }
};
```

## Changing or adding widgets

To add a new widget or override an existing widget, either add an object containing your new widgets to the `widgets` input of the `<json-schema-form>` tag, or load the `WidgetLibraryService` and call `registerWidget(widgetType, widgetComponent)`, with a string type name and an Angular component to be used whenever a form needs that widget type.

Use this registration point to integrate third-party controls. The core package does not bundle optional editor or date-picker dependencies.

Example:

```javascript
import { YourInputWidgetComponent } from './your-input-widget.component';
import { YourCustomWidgetComponent } from './your-custom-widget.component';
...
const yourNewWidgets = {
  'text': YourInputWidgetComponent,           // Replace the existing 'text' widget
  'custom-control': YourCustomWidgetComponent // Add a new 'custom-control' widget
}
```

Use the widget map in a form:

```html
<json-schema-form
  [schema]="yourJsonSchema"
  [widgets]="yourNewWidgets">
</json-schema-form>
```

You can also register widgets directly:

```javascript
import { WidgetLibraryService } from '@ajsf/core';
...
constructor(private widgetLibrary: WidgetLibraryService) { }
...
// Replace the existing 'text' widget:
widgetLibrary.registerWidget('text', YourInputWidgetComponent);
// Add new 'custom-control' widget:
widgetLibrary.registerWidget('custom-control', YourCustomWidgetComponent);
```

Call `getAllWidgets()` on `WidgetLibraryService` to inspect the registered widgets. Default widgets are in [`projects/ajsf-core/src/lib/widget-library`](https://github.com/texaryn/ajsf/tree/main/projects/ajsf-core/src/lib/widget-library), Material widgets are in [`projects/ajsf-material/src/lib/widgets`](https://github.com/texaryn/ajsf/tree/main/projects/ajsf-material/src/lib/widgets), and PrimeNG widgets are in [`projects/ajsf-primeng/src/lib/widgets`](https://github.com/texaryn/ajsf/tree/main/projects/ajsf-primeng/src/lib/widgets).

Bootstrap 3 reformats the default widgets. Bootstrap 4 and Bootstrap 5 do the same for most widgets, and since 22.1.0 ship their own `checkbox`, `checkboxes` and `radios` widgets, in [`projects/ajsf-bootstrap4/src/lib/widgets`](https://github.com/texaryn/ajsf/tree/main/projects/ajsf-bootstrap4/src/lib/widgets) and [`projects/ajsf-bootstrap5/src/lib/widgets`](https://github.com/texaryn/ajsf/tree/main/projects/ajsf-bootstrap5/src/lib/widgets).

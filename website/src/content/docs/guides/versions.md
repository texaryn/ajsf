---
title: Versions
description: How @ajsf majors map to Angular majors, and how to upgrade from 0.8.0 and older packages.
---

From `14.0.0` onward, the `@ajsf` major matches the Angular major it targets, the same
convention Angular Material uses. For the newest Angular major supported by AJSF, install
the current release:

```shell
npm install @ajsf/material
```

npm uses the `latest` tag when no version is specified. If your application uses an older
Angular major, install the matching AJSF major instead:

```shell
npm install @ajsf/material@17   # for Angular 17
```

Peer ranges are bounded from `14.0.0` onward, so npm reports a clear resolution error
rather than installing a combination that was never built or tested. This also means a
plain install fails when the application is not on the newest supported Angular major.

`0.8.0` and earlier predate this scheme. They declare open peer ranges with no upper
bound: `>=14.0.0` in `0.8.0`, which was built against Angular 14, `>=13.0.0` in `0.7.0`,
and lower floors before that, down to `>=6.0.0` in `0.1.x`.

There is no release for Angular 15, which reached end of life. See the [versions on npm](https://www.npmjs.com/package/@ajsf/core?activeTab=versions)
for what is currently available.

## Upgrading from `0.8.0` to `14.0.0`

`@ajsf/material` no longer depends on [`@angular/flex-layout`](https://github.com/angular/flex-layout),
which is deprecated and has no Angular 16 release. You can uninstall it unless something
else in your project uses it.

No code change is needed. `FlexLayoutRootComponent`, `FlexLayoutSectionComponent`, the
`flex` and `section` layout types and options such as `fxFlex`, `fxFlexAlign` and
`fxLayoutGap` all behave as before. The version jump is the Angular-aligned scheme
starting, not a rewrite: `14.0.0` targets the same Angular 14 that `0.8.0` did.

## Angular 6 to 8

Before the `@ajsf` packages, this project shipped as one package,
`angular6-json-schema-form`. Its last release is `8.0.0`, and its documentation
is on the [`angular6-json-schema-form` branch](https://github.com/texaryn/ajsf/tree/angular6-json-schema-form).

## Upgrade notes

The [major upgrade notes](https://github.com/texaryn/ajsf/tree/main/docs/release-notes) list what changes for a project moving to Angular 19, 20, 21 or 22.

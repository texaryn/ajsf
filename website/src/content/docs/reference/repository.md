---
title: Repository
description: Run the library and the playground from source, and find your way around the workspace.
---

To run [the library and the example playground from GitHub](https://github.com/texaryn/ajsf), assuming you have [git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) and [Node](https://nodejs.org/en/download/) installed, enter the following in your terminal:

```shell
git clone https://github.com/texaryn/ajsf.git ajsf
cd ajsf
npm ci
npm start
```

The repository ships a `package-lock.json`, so use npm rather than Yarn here: `npm ci` installs exactly the versions CI builds and tests with. See [`.nvmrc`](https://github.com/texaryn/ajsf/blob/main/.nvmrc) for the Node version.

This starts the example playground at `http://localhost:4200`.

The main directories are:

* `projects/ajsf-core`: Angular JSON Schema Form main library
* `projects/ajsf-bootstrap3`: Bootstrap 3 framework
* `projects/ajsf-bootstrap4`: Bootstrap 4 framework
* `projects/ajsf-bootstrap5`: Bootstrap 5 framework
* `projects/ajsf-material`: Angular Material framework
* `projects/ajsf-primeng`: PrimeNG framework
* `projects/ajsf-core/src/lib/framework-library`: framework library
* `projects/ajsf-core/src/lib/widget-library`: widget library
* `projects/ajsf-core/src/lib/shared`: utilities and helper functions
* `demo`: example playground application
* `demo/assets/example-schemas`: JSON Schema examples used in the playground

The [API reference](/ajsf/api/) is generated from the six packages' public exports and published with the playground. The functions under `projects/ajsf-core/src/lib/shared` carry doc comments describing what they do; the widget and framework libraries mostly do not, so their pages list signatures without descriptions.

## Contributing and releases

The [contributing guide](https://github.com/texaryn/ajsf/blob/main/CONTRIBUTING.md) covers local setup, tests and pull requests. Each release has a page on [GitHub releases](https://github.com/texaryn/ajsf/releases), and the [major upgrade notes](https://github.com/texaryn/ajsf/tree/main/docs/release-notes) say what changes for a project moving to a new Angular major.

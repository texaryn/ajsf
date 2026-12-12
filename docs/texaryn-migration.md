# Moving AJSF to the texaryn organization

Target: `github.com/texaryn/ajsf`, docs at https://texaryn.github.io/ajsf/, playground at `/ajsf/playground/`, API reference at `/ajsf/api/`.

## Order

1. **Redirects on hamidihamza.com.** Not built yet. GitHub Pages has no wildcard redirects, so `/ajsf/api/*` needs a script in the site's `404.html`. In `hamzahamidi/hamzahamidi.github.io`, add pages that forward `/ajsf/`, `/ajsf/api/*` and `/ajsf/llms.txt` to texaryn.github.io, keeping path and query, and send `/ajsf/?set=` links to `/ajsf/playground/`. The project site shadows these paths until the transfer, so this can merge first.
2. **Transfer the repository** to texaryn (owner action). GitHub redirects the repository URL, issues, stars and git remotes. It does not redirect Pages.
3. **Rebind services.**
   - npm trusted publisher on all six `@ajsf/*` packages: organization `texaryn`, repository `ajsf`, workflow `release.yml`, environment `npm-publish`. One OTP per package.
   - SonarQube Cloud: bind the project under the texaryn organization, then update `sonar-project.properties`, the `SONAR_TOKEN` secret and the coverage badges.
   - Check that the `npm-publish` environment and its reviewers survived the transfer.
   - Netlify site `ajsf`: delete or relink. The new README has no Netlify badge.
   - Google Search Console: add `https://texaryn.github.io/ajsf/` and submit `sitemap-index.xml`.
   - Context7: point the AJSF library at the new repository.
4. **Merge the docs site pull request** (`docs/starlight-site-and-concise-readme`). Its links assume the transfer is done.
5. **Owner strings pull request.** `package.json` and the six package `repository`, `bugs` and `homepage` fields, `CONTRIBUTING.md`, `SECURITY.md`, the trusted publisher note in `AGENTS.md`, and `origin` in the agent notes. npm provenance checks `repository.url` against the publishing repository, so this lands before any release.
6. **Patch release** to ship the new README to the `@ajsf/core` npm page and the new links to the five package pages.

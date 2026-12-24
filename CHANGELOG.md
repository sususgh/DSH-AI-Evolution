# Changelog

## 0.1.3 — 2026-12-24

### Fixed
- Corrected the DSH bundle patch to the documented YAML array format, inserting the plugin row by npm package name.
- Corrected the DSH installation instructions to use the profile-aware `dsh plugin` command.
- Clarified the Node.js and DSH runtime prerequisites to reduce installation failures caused by incompatible environments.

### Verified
- `npm test` passes in GitHub Actions.
- `npm run check` passes in GitHub Actions.

### Notes
- Autonomous learning remains disabled by default.
- This release does not change existing user knowledge files.

# Changesets

Welcome to changesets! This folder was configured for you but you can change the configuration in the `.changeset` folder.

## Adding changesets

To add a changeset, run:

```bash
pnpm changeset
```

## Versioning

To version packages, run:

```bash
pnpm changeset:version
```

This will update the version numbers in all package.json files and create a CHANGELOG.md for each package.

## Publishing

To publish packages, run:

```bash
pnpm changeset:publish
```

This will publish all packages that have not been published to npm.

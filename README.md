# Node.js Learning Journey

A running log of my Node.js learning path — one folder per lesson, with runnable
code and notes on what each lesson covers. This README is updated as new
lessons are added.

## Progress

| # | Lesson | Topics | Status |
|---|--------|--------|--------|
| 2 | [Node Module System](./2.node-module-system) | `module.exports`, `require`, module wrapper function, `__filename` / `__dirname`, error handling with `try/catch` | ✅ Done |
| 3 | [Node Package Manager](./3.node-package-manager) | `npm init`, `package.json`, `package-lock.json`, installing/using third-party packages (`lodash`), npm scripts, `node_modules` | ✅ Done |
| 4 | [Path Module](./4.path-module) | `path.dirname`, `path.basename`, `path.extname`, `path.join`, `path.resolve`, `path.normalize` | ✅ Done |

## Repository Structure

Each lesson lives in its own numbered folder:

```
LESSON/
├── 2.node-module-system/
│   ├── first-module.js        # a module exporting add/subtract/divide
│   ├── index.js               # consumes first-module.js via require
│   └── wrapper-explorer.js    # explores Node's module wrapper function
├── 3.node-package-manager/
│   ├── package.json           # project manifest + lodash dependency
│   ├── package-lock.json      # locked dependency tree
│   └── index.js               # uses lodash to capitalize a list of names
└── 4.path-module/
    └── index.js               # tour of the built-in path module
```

## Lesson 2: Node Module System

Covers how Node.js wraps every file in a function to provide module-scoped
variables (`module`, `exports`, `require`, `__filename`, `__dirname`), and how
to export/import functionality between files.

**Run it:**

```bash
node 2.node-module-system/index.js
node 2.node-module-system/wrapper-explorer.js
```

## Lesson 3: Node Package Manager (npm)

Covers using npm to manage a project: what `package.json` and
`package-lock.json` are for, installing third-party packages into
`node_modules`, requiring them in code, and defining npm scripts. The example
uses `lodash` to capitalize each name in an array.

**Run it:**

```bash
cd 3.node-package-manager
npm install
npm start          # or: node index.js
```

> `node_modules/` is gitignored, so run `npm install` before the first run.

## Lesson 4: Path Module

Covers Node's built-in `path` module for working with file and directory paths
in a cross-platform way — inspecting a path (`dirname`, `basename`, `extname`)
and building or cleaning one up (`join`, `resolve`, `normalize`).

**Run it:**

```bash
node 4.path-module/index.js
```

## Tech Stack

- Node.js (v20)
- npm
- lodash (lesson 3)

## Author

Sahil Rawat

# Node.js Learning Journey

A running log of my Node.js learning path — one folder per lesson, with runnable
code and notes on what each lesson covers. This README is updated as new
lessons are added.

## Progress

| # | Lesson | Topics | Status |
|---|--------|--------|--------|
| 2 | [Node Module System](./2.node-module-system) | `module.exports`, `require`, module wrapper function, `__filename` / `__dirname`, error handling with `try/catch` | ✅ Done |

## Repository Structure

Each lesson lives in its own numbered folder:

```
LESSON/
└── 2.node-module-system/
    ├── first-module.js       # a module exporting add/subtract/divide
    ├── index.js               # consumes first-module.js via require
    └── wrapper-explorer.js    # explores Node's module wrapper function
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

## Tech Stack

- Node.js (v20)

## Author

Sahil Rawat

#!/bin/bash
cd "$(dirname "$0")"
if ! command -v npm >/dev/null; then echo 'Install Node.js 22 LTS first'; read -r; exit 1; fi
if [ ! -d node_modules ]; then npm install || { echo 'Installation failed'; read -r; exit 1; }; fi
npm start -- --open

#!/bin/zsh
cd "$(dirname "$0")"
if command -v node >/dev/null 2>&1; then
  exec node scripts/dev-lan.mjs
fi
bundled_node="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
if [[ -x "$bundled_node" ]]; then
  exec "$bundled_node" scripts/dev-lan.mjs
fi
print 'Please install Node.js 20+ first.'
read

#!/usr/bin/env bash

# Safe port clearing wrapper protecting Docker
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
node "$SCRIPT_DIR/clear-ports.mjs" "$@"

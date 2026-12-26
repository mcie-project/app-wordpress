#!/usr/bin/env bash
# Récupère le sous-dépôt mcie-wp-plugin si besoin, puis lance son installateur.
set -euo pipefail
ICI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ ! -f "$ICI/mcie-wp-plugin/installer.sh" ]; then
  if [ ! -e "$ICI/.git" ]; then
    echo "Le sous-dépôt manque. Récupérez le projet avec :" >&2
    echo "  git clone --recurse-submodules https://github.com/mcie-project/app-wordpress" >&2
    exit 1
  fi
  git -C "$ICI" submodule update --init mcie-wp-plugin
fi
exec "$ICI/mcie-wp-plugin/installer.sh" "$@"

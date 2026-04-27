#!/usr/bin/env bash
# deploy.sh — Migration GitHub Pages → Firebase Hosting
# Usage: bash deploy.sh [--preview]
set -e

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
PUBLIC_DIR="$PROJECT_DIR/public"

# ── 1. Cloner ou mettre à jour les sources GitHub Pages ──────────────────────
if [ ! -d "$PUBLIC_DIR/.git" ]; then
  echo ">>> Clonage du dépôt GitHub..."
  git clone https://github.com/dorianeoued/wellness-app.git "$PUBLIC_DIR"
else
  echo ">>> Mise à jour du dépôt..."
  git -C "$PUBLIC_DIR" pull origin main
fi

# ── 2. Vérifier l'installation de Firebase CLI ───────────────────────────────
if ! command -v firebase &> /dev/null; then
  echo ">>> Firebase CLI non trouvé. Installation..."
  npm install -g firebase-tools
fi

# ── 3. Authentification (si pas encore connecté) ─────────────────────────────
firebase login --no-localhost 2>/dev/null || true

# ── 4. Déploiement ────────────────────────────────────────────────────────────
if [ "$1" = "--preview" ]; then
  echo ">>> Déploiement en canal de prévisualisation..."
  firebase hosting:channel:deploy preview --expires 7d
else
  echo ">>> Déploiement en production..."
  firebase deploy --only hosting
  echo ""
  echo "✓ Site déployé sur : https://$(grep -o '"default": *"[^"]*"' .firebaserc | sed 's/.*"\([^"]*\)"/\1/').web.app"
fi

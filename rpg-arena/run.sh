#!/usr/bin/env bash
set -e
STEP="${1:-4}"
DIR="step${STEP}"
if [ ! -d "$DIR" ]; then
  echo "Usage: ./run.sh [1|2|3|4]"
  exit 1
fi
echo "=== Compilation de $DIR ==="
javac "$DIR"/*.java
echo "=== Exécution de $DIR/Main ==="
java -cp "$DIR" Main

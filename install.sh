#!/usr/bin/env bash
# Install the evidence-first layer into an existing Spec Kit project.
# Run from the root of a project that has already been initialised with `specify init`.
# Tested against Spec Kit 1.5.0.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
[ -d .specify ] || { echo "No .specify/ here. Run 'specify init --here --integration <agent>' first." >&2; exit 1; }
command -v specify >/dev/null || { echo "The 'specify' CLI is not on PATH." >&2; exit 1; }
specify extension add --dev "$HERE/extension"
specify preset add --dev "$HERE/preset"
specify workflow add "$HERE/workflow/workflow.yml"
echo
echo "Installed: extension 'evidence', preset 'evidence-first', workflow 'evidence-first'."
echo "Next: run /speckit-constitution with the principles in $HERE/constitution/evidence-principles.md"

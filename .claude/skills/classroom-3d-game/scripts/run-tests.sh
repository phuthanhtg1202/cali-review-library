#!/bin/sh
# Runs the parts of a game's test, three at a time, and prints every result. sh run-tests.sh <repo-root> <game> [screenshot-folder] [part ...]
# Without parts it runs them all; the long ones (units, cards) are cut into thirds.
here=$(cd "$(dirname "$0")" && pwd); root=$1; game=$2; shots=$3; out=$(mktemp -d); shift; shift; [ $# -gt 0 ] && shift
[ $# -gt 0 ] || set -- $(node "$here/test-$game.cjs" "$root" list 2>&1 | grep -o "choose .*" | sed 's/choose //; s/,//g; s/units/units-1of3 units-2of3 units-3of3/; s/cards/cards-1of3 cards-2of3 cards-3of3/')
pics=""; [ -n "$shots" ] && pics="'$shots/{}'"
printf '%s\n' "$@" | xargs -P3 -I{} sh -c "timeout 280 node '$here/test-$game.cjs' '$root' {} $pics > '$out/{}.txt' 2>&1; echo \$? > '$out/{}.code'"
bad=0; for p in "$@"; do echo "--- $p"; cat "$out/$p.txt"; [ "$(cat "$out/$p.code")" = 0 ] || { echo "FAILED part: $p"; bad=1; }; done
[ $bad = 0 ] && echo "ALL PARTS PASSED" || echo "SOME PARTS FAILED"; exit $bad

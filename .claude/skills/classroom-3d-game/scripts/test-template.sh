#!/bin/sh
# Does new-game.mjs still give a working game? Makes one in a throw-away copy (the units are only linked) and runs its tests.
# sh test-template.sh <repo-root> [screenshot-folder] [parts...]      run it after changing _3d/lib or template/
set -e; root=$(cd "$1" && pwd); shots=$2; shift; [ $# -gt 0 ] && shift; skill=$(cd "$(dirname "$0")/.." && pwd); t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
mkdir -p "$t/public/reviews"; for f in "$root"/public/reviews/*; do [ "$(basename "$f")" = _3d ] || ln -s "$f" "$t/public/reviews/"; done
cp -r "$root/public/reviews/_3d" "$t/public/reviews/_3d"; mkdir "$t/skill"; cp -r "$skill/scripts" "$skill/template" "$t/skill/"
node "$t/skill/scripts/new-game.mjs" "$t" box-test "Box Test" "Thử hộp" > /dev/null
[ $# -gt 0 ] || set -- rules solo lose teams wide small
sh "$t/skill/scripts/run-tests.sh" "$t" box-test "$shots" "$@"

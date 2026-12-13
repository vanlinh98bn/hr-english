#!/bin/sh
# Builds the app and publishes dist/ to the gh-pages branch (served by GitHub Pages).
set -e
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll
GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/pages-index"
export GIT_INDEX_FILE
rm -f "$GIT_INDEX_FILE"
gitdir=$(git rev-parse --absolute-git-dir)
(cd dist && git --git-dir="$gitdir" --work-tree=. add -A -f .)
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"
unset GIT_INDEX_FILE
git fetch -q origin gh-pages 2>/dev/null && parent="-p $(git rev-parse FETCH_HEAD)" || parent=""
commit=$(git commit-tree "$tree" $parent -m "Deploy $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"

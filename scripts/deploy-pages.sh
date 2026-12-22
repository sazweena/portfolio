#!/bin/sh
# Build the site for GitHub Pages (served at /portfolio/) and publish dist/ to the gh-pages branch.
set -e
cd "$(dirname "$0")/.."
GITHUB_PAGES=true npm run build
touch dist/.nojekyll
REMOTE=$(git remote get-url origin)
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q -f "$REMOTE" gh-pages
rm -rf .git
echo "Published to gh-pages"

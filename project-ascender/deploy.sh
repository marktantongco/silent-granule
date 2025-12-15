#!/usr/bin/env sh

# abort on errors
set -e

# build
npm run build

# navigate into the build output directory
cd dist

# place .nojekyll to bypass Jekyll processing
echo > .nojekyll

# if you are deploying to a custom domain
# echo 'www.example.com' > CNAME

# get remote from parent repo
REMOTE=$(git -C .. remote get-url origin)

echo "Deploying to remote: $REMOTE"

git init
git checkout -b main
git add -A
git commit -m 'deploy'

# push to gh-pages branch of the detected remote
git push -f $REMOTE main:gh-pages

echo "Deployment completed successfully."

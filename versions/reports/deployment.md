# Deployment and rollback

The site is static and served by GitHub Pages from the main branch. Pushing to main publishes.

## Publish (only with the owner's explicit approval)
1. Check the originals are unchanged: `git diff --stat v1.0 -- . ':(exclude)v2' ':(exclude)v2-5' ':(exclude)v3' ':(exclude)versions'` must print nothing.
2. `git checkout main && git merge --ff-only versions`
3. `git push origin main v1.0 v2.0 v2.5 v3.0`
4. Open /, /v2/, /v2-5/, /v3/, /versions/.

The root address keeps serving V1.0. Nothing redirects to a newer version.

## Roll back
`git revert --no-edit v1.0..main && git push origin main` removes the added folders and keeps history. Do not force-push.

## Refresh data
See each version's README. Refresh only the newest version; earlier releases stay as tagged.

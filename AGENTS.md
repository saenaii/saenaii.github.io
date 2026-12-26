# Agent Instructions

## Required Git workflow

- `master` is protected: never commit or push directly to `master`.
- Start every change on a new branch created from the latest `origin/master`:
  ```sh
  git fetch origin
  git switch -c <type>/<short-description> origin/master
  ```
- Commit on that branch and push it:
  ```sh
  git push -u origin <type>/<short-description>
  ```
- Open a pull request and merge through GitHub only:
  ```sh
  gh pr create --fill
  gh pr merge --merge --delete-branch
  ```
- Do not force-push to `master`. The remote branch is deleted automatically after merge.
- Before committing, verify that `drafts/` is not staged and that no secrets or private data are included.

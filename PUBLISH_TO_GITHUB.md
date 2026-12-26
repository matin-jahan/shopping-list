# Publish this rebuilt history to GitHub

This project archive contains a **single local branch named `main`** and a clean, linear commit history. It does not contain temporary feature branches.

> **Important:** Replacing the remote `main` history is destructive. The commands below first create a backup branch on GitHub, then replace only `main`. The backup preserves the previous remote tip so it can be recovered later.

## 1. Extract and open the project

Extract the ZIP file, open the `shopping-list-final` folder in VS Code, and open a terminal in that folder.

## 2. Connect to the existing repository

```bash
git remote add origin https://github.com/matin-jahan/shopping-list.git
git fetch origin
```

If `origin` already exists, use `git remote -v` to inspect it instead of adding it again.

## 3. Back up the current GitHub history without creating another branch

If the remote branch is `main`:

```bash
git tag backup-before-main-rebuild origin/main
git push origin backup-before-main-rebuild
```

If the remote branch is `master`, use `origin/master` in the tag command instead:

```bash
git tag backup-before-main-rebuild origin/master
git push origin backup-before-main-rebuild
```

This keeps a recoverable tag rather than leaving an extra backup branch.

## 4. Replace the remote main branch with this project's main branch

```bash
git push --force-with-lease origin main:main
```

If the remote default branch is `master` and you want to keep that name instead, use:

```bash
git push --force-with-lease origin main:master
```

Use only one of these two options. `--force-with-lease` checks that the remote branch has not changed unexpectedly since your last fetch.

## 5. Set the default branch

On GitHub, open **Settings → General → Default branch** and select `main` (or `master` if you chose that name).

For GitHub Pages, open **Settings → Pages** and select the same branch with the `/(root)` folder.

## Notes

- The archive's local branch is `main` only.
- The backup tag on GitHub is intentional; it does not create an additional branch.
- If GitHub blocks the force push, check whether branch protection or a ruleset prevents force pushes. Do not delete protection blindly; review the rule first.
- The reconstructed commits document logical project stages. They are newly created commits, not the original historical commits from the old remote repository.

# MarcoSEO project: rules for agents

The source, brand, research and history of marcoseo.com. [START-HERE.md](START-HERE.md) is the folder guide.
Each main folder has its own README.md. This file only says where work goes.

| Task | Read first | Put the result in |
|---|---|---|
| change the site | [source/README.md](source/README.md), [business-voice.md](copy/business-voice.md) | `source/`, then run `node source/build.js` |
| design or brand choice | [brand-kit.md](copy/brand-kit.md) | `design-ideas/` until picked |
| keywords, page plans, results | [keywords/README.md](keywords/README.md) | `keywords/` |
| logo or original picture | [assets/README.md](assets/README.md) | `assets/` |
| something replaced or unused | [archive/README.md](archive/README.md) | `archive/`, never deleted |

- Pushing to `main` publishes marcoseo.com. Push only after the owner says yes.
- Never rename `website/`, `source/`, `copy/`, `keywords/` or the files in `keywords/` marked fixed: publishing and skills open them by name.
- The GitHub repository is public. Never commit `keywords/` or `design-ideas/`.
- `.worktrees/` holds separate copies of the site, some with unsaved work. Leave them alone unless asked.
- Before moving a file, search for its path here, in `.claude/launch.json`, `~/.claude/scheduled-tasks` and the project's memory.
- Folders use README.md, not CONTEXT.md, because the owner reads them too.

# Migration tasks

- [x] Inspect the GitHub source and record detected capabilities.
- [x] Migrate the invitation route, components, styling, event logic, and tests.
- [x] Restore the original images and intro video in this project's asset storage.
- [x] Run the migrated tests and verify desktop and phone guest flows.
- [x] Verify natural cinematic playback, the tracked announcement, and phone Skip Intro.
- [x] Finish the migration ledger and verify every capability is complete.

## Self-contained GitHub handoff

- [x] Put the four images in the repository under `public/media` and reference them by path; the film now has the repository's own copy as its second source.
- [x] Push the invitation's source, the four images and the intro film to the original GitHub repository. `main` is at `2b98e6c` (film handover fix) on top of `c117a4f` (media + media plumbing).
- [x] Verify the film is readable from the repository's own link and the invitation still plays it: the raw copy serves with byte ranges, and a replay with the project's own copy hidden plays the film from the repository, reveals the announcement, and opens the letter.

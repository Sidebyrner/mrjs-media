# Quick Hits trial reels: how we test

Quick Hits is the "what's on at J's tonight" reel (`templates/quick-hits.html`). Each night's build runs as an Instagram **Trial Reel**, and we A/B test one thing at a time.

## How Trial Reels work (checked Dec 8, 2026)

- A trial reel is shown **only to non-followers** at first, in the Reels tab and Explore. Followers don't see it, and it stays off the grid unless you share it.
- About 24 h after posting, Instagram shows views, likes, comments and shares, plus a comparison with your earlier trials.
- **Auto-share** (optional, set when posting) shares the reel with followers if it does well in its first 72 h. Otherwise, share the winner by hand.
- It needs a public professional (business or creator) account. Third-party blogs disagree on any follower minimum.
- Metricool can schedule a reel as `TRIAL_REEL` (`instagramData.type`). The API may not expose auto-share; if it doesn't, share winners by hand in the app.

Sources: Meta's announcement (about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first-see-what-perfoms-best/), Buffer's trial reels write-up, and Metricool's help center.

## What trials are good for, and what they aren't

- **Good for:** testing hooks (the first 2 s) on strangers, who are the people we want to win over. A trial measures the opening far more than the whole reel.
- **Bad for:** same-day reach to regulars. A trial doesn't reach followers on the night it matters, so every trial night still needs a Story or a regular post for followers.
- **Timing trap:** results come in at ~24 h, after the games are over. We're testing *formats and hooks* that carry over to next time, not trying to promote tonight with the trial itself.

## Rules for each test

1. Change **one thing** per pair: hook, length, end card, or posting time. Keep everything else the same.
2. Post both versions as trials at the same time, with auto-share **off**.
3. Read the numbers at 24 h, not before. Rank by (shares + saves + comments) per 1,000 views, the same metric as the hook bank, and look at views as a second signal.
4. Log the result below and in the hook bank's tested-hooks log.
5. A trial reel is still public to non-followers, so liquor rules and the no-team-marks rule apply to trials too.

## Test queue (one per night)

| # | Variable | A | B |
|---|---|---|---|
| 1 | Hook structure | Negation / surprise: "DETROIT'S OFF TONIGHT." → "WE'RE NOT." | Count / utility: "5 GAMES TONIGHT." → "ONE OF THEM IS LOCAL." |
| 2 | Length | Full 30 s | 15 s cut (hook + biggest game + end card) |
| 3 | Lead game | Chronological | Biggest local game first |
| 4 | Posting time | 1 pm | 4 pm |
| 5 | End card CTA | "PICK A TV." | A question for comments ("WHICH TV?") |

## Log

| Date | Test | Version | Views | Likes | Comments | Shares | Saves | (Sh+Sv+C)/1k | Winner / note |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 | 1 Hook | A `JS-Quick-Hits-Dec-8-A.mp4` | | | | | | | |
| 2026-12-08 | 1 Hook | B `JS-Quick-Hits-Dec-8-B.mp4` | | | | | | | |

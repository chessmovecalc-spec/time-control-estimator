# Chess time-control length estimator

Static page for tournament organisers: enter base time and increment and get the Lichess category (base + 40 x increment), the FIDE category (base + 60 x increment), the longest possible game, and a round-by-round schedule.

Live: https://time-control-estimator.onrender.com/

## Example output

| Time control | Lichess | FIDE | Longest game (60 moves) |
| --- | --- | --- | --- |
| 3+2 | 260 s, Blitz | 5 min, Blitz | 10 min |
| 10+0 | 600 s, Rapid | 10 min, Blitz | 20 min |
| 15+10 | 1300 s, Rapid | 25 min, Rapid | 50 min |
| 45+15 | 3300 s, Classical | 60 min, Standard | 2 h |

Five rounds of 15+10 from 10:00 with 15-minute breaks: rounds at 10:00, 11:05, 12:10, 13:15, 14:20; last round can end at 15:10.

## Run locally

Open `index.html`. No build step, no dependencies, no tracking.

## License

MIT

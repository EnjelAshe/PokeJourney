# Performance results (Chrome, Disable cache on, Wi-Fi on)

## Before optimization (all Pokemon loaded at once, full-size artwork)
| Test              | Requests | Transferred | Finish  | DOMContentLoaded | Load   |
|-------------------|----------|-------------|---------|------------------|--------|
| Cold cache        | 408      | 54.6 MB     | 10.09 s | 2.54 s           | 2.55 s |
| Warm cache (1st)  | 408      | 54.6 MB     | 7.92 s  | 602 ms           | 608 ms |
| Warm cache (2nd)  | 408      | 54.6 MB     | 8.40 s  | 605 ms           | 611 ms |

## After optimization
(fill in on Day 3)
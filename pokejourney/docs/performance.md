# Performance results (Chrome, Disable cache on, Wi-Fi on)

## Before optimization (all Pokemon loaded at once, full-size artwork)
| Test              | Requests | Transferred | Finish  | DOMContentLoaded | Load   |
|-------------------|----------|-------------|---------|------------------|--------|
| Cold cache        | 408      | 54.6 MB     | 10.09 s | 2.54 s           | 2.55 s |
| Warm cache (1st)  | 408      | 54.6 MB     | 7.92 s  | 602 ms           | 608 ms |
| Warm cache (2nd)  | 408      | 54.6 MB     | 8.40 s  | 605 ms           | 611 ms |

## After optimization (lazy loading, small sprites, 24 per page with Show more)
| Test              | Requests | Transferred | Finish | DOMContentLoaded | Load   |
|-------------------|----------|-------------|--------|------------------|--------|
| Cold cache        | 48       | 1.9 MB      | 8.76 s | 7.47 s           | 7.48 s |
| Warm cache        | 48       | 1.9 MB      | 1.68 s | 495 ms           | 501 ms |

## Summary
- Requests: 408 to 48 (88% fewer)
- Data transferred: 54.6 MB to 1.9 MB (96.5% less)
- Warm Finish time: 7.92 s to 1.68 s (about 79% faster)
- Cold time depends on how fast PokeAPI responds, because Laravel fetches three regions before rendering. Cached visits skip this wait entirely.
- Optimizations used: smaller sprite images, loading="lazy" on images, "Show more" pagination (24 per region), and a 24 hour server cache.
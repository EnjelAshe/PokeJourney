# Test cases

| # | Test | Expected result | Actual result |
|---|------|-----------------|---------------|
| 1 | Click "Add to favorites" while logged out | Redirected to login page | Pass |
| 2 | Log in and add 3 Pokemon | 3 favorites saved | Pass |
| 3 | Open /favorites | The 3 favorites are listed | Pass |
| 4 | Edit a note and save | Note updates on the page | Pass |
| 5 | Remove a favorite and confirm | Favorite disappears | Pass |
| 6 | Second account opens /favorites | Does not see the first user's favorites | Pass |
| 7 | Log out, then open /favorites | Redirected to login | Pass |
| 8  | Favorite the same Pokemon twice | Button shows "Favorited" and is disabled | Pass |
| 9  | Favorite whose Pokemon is not in the API | Amber "no longer available" warning | Pass |
| 10 | Note longer than 500 characters | Validation error shown | Pass |
| 11 | API unavailable on /journey | Saved fallback data and amber notice | Pass |
| 10 | Type more than 500 characters in a note | Input stops at 500 characters | Pass |
| 11 | Turn off Wi-Fi, clear cache, open /journey | Amber notice and saved fallback Pokemon shown | Pass |
| 12 | Wi-Fi off, open /favorites | Saved favorites still listed | Pass |
| 13 | Open /journey on a phone-sized screen (390 px) | 2 columns, no sideways scrolling | Pass |
| 14 | Click "Show more" in a region | 24 more Pokemon appear | Pass |
| 15 | Click a region name in the top bar | Page scrolls to that chapter | Pass |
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
| 16 | Hover over "Add to favorites" | Tooltip explains the action | Pass |
| 17 | Hover over a "Favorited" button | Tooltip says it is already saved, not-allowed cursor | Pass |
| 18 | Click "Back to journey" on /favorites | Returns to /journey | Pass |
| 19 | Hover over buttons and links | Cursor changes to a hand | Pass |
| 20 | Click "Catch a surprise Pokemon" | Ball shakes, then a random Pokemon is revealed | Pass |
| 21 | Click "Catch it" while logged in | Pokemon saved to favorites, button shows "Caught!" | Pass |
| 22 | Click the catch button while logged out | Shows "Log in to keep it" | Pass |
| 23 | Press Esc or click outside the popup | Popup closes | Pass |
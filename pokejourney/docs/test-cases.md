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
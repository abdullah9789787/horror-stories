# Daily Arabic 3D horror stories (one story a day, two parts)

Schedule (Kuwait time, UTC+3): part 1 at 12:00 noon, part 2 at 00:00 midnight the same night.

## Make a story
1. Copy the layout of `stories/001-البير/` to `stories/NNN-name/`: `story.json`, `shots.js`, `cues.json`.
   - Original story every time: read all earlier `story.json` files first, never repeat a premise or twist.
   - Gulf (Kuwaiti) Arabic, short sentences, a hook in line one. Part 1 ends on a cliffhanger, part 2 on a twist. EXACTLY 30 seconds a part (60 for the story, the owner's rule): 9 to 12 lines, about 300 to 330 characters a part. `build_voice.py` prints the tail left after the last line; it must be 2.8 to 4.6 s. Adjust `speed` (max 1.2), `gap` or `skip` (drops lines without renumbering) until it is.
   - Blocky original characters, scary but no gore, no real people, no sexual content, nobody hurting themselves, no copied characters or brands.
   - `shots.js` must define PEOPLE, RESET, PARTS. `engine/world.js` has the village, rich house (x=90), rooms rA (200), rB (300), rC (400), `man()`, `mon`, `candle`, `lantern`. In `lean`, a positive angle leans forward.
2. Voice. ElevenLabs first: check `account_get_usage`; if the credits left cover both parts, generate each part once with eleven_v4, voice Saad (look it up with creative_list_voices), generations_count 1, never call twice to retry, then `python3 engine/get_eleven.py STORY GEN1 GEN2` and `python3 engine/build_voice.py STORY 1 eleven` (and 2).
   Otherwise use the free VoiceStudio engine (OmniVoice): `engine/setup_free_voice.sh`, then `OV_MODEL=~/ov/model ~/ov/v/bin/python -W ignore engine/build_voice.py STORY 1 free` (and 2). About 5 to 6 seconds of work per second of speech.
3. `engine/stills.sh STORY 1`, look at `build1/sheet.jpg`, fix hidden faces and bad framing, same for part 2.
4. `engine/finish.sh STORY 1`, then 2. Look at `buildN/final.jpg`.
5. Write `captions.json`: a list of two captions with a hook, a question for comments, a note that it is made with AI, and 5 to 8 relevant hashtags.

## Publish
- `published.json` records each post. Never post a part that is already in it. If a post's result is unclear, check the account's recent videos before trying again, never post twice.
- The TikTok tool takes only a direct public link. Tried from the cloud on 2026-12-25 and failed: Litterbox (412 Invalid uploader), tmpfiles.org (connection reset), uguu.se (502). Use the owner's public GitHub repository.
- Public link: https://raw.githubusercontent.com/abdullah9789787/horror-stories/main/stories/NNN-name/partN.mp4 (percent-encode the Arabic). Push first, then download it once and compare before posting.
- At noon: if an earlier story has part 1 posted and part 2 not, post that part 2 at 12:00 instead of a new part 1. This applies on 2026-12-25: the owner had story 001 part 1 posted early at night and wants its part 2 at noon. The next new story then starts at noon on 2026-12-26, and midnight posts nothing in between.

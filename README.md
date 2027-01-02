# Daily Arabic 3D videos

Current plan: see the last section, "Two a day", which overrides anything older. The story guide below is kept for reference.

Schedule (Kuwait time, UTC+3): part 1 at 12:00 noon, part 2 at 00:00 midnight the same night.

## Make a story
1. Copy the layout of `stories/001-البير/` to `stories/NNN-name/`: `story.json`, `shots.js`, `cues.json`.
   - Original story every time: read all earlier `story.json` files first, never repeat a premise or twist.
   - Vary the genre from day to day: horror, mystery, funny, touching, adventure. The owner does not want only horror. Set `genre` in `story.json`; `"mood": "warm"` swaps the horror sound bed for soft music.
   - A story with one part is allowed when a slot would be empty: one entry in `parts`, `"label": ""`.
   - Gulf (Kuwaiti) Arabic, short sentences, a hook in line one. Part 1 ends on a cliffhanger, part 2 on a twist. EXACTLY 30 seconds a part (60 for the story, the owner's rule): 9 to 12 lines, about 300 to 330 characters a part. `build_voice.py` prints the tail left after the last line; it must be 2.8 to 4.6 s. Adjust `speed` (max 1.2), `gap` or `skip` (drops lines without renumbering) until it is.
   - HOOK FIRST. On 2026-12-26 viewers watched only 4 to 7 s of 30 on average, so the first 3 s decide everything: set `"hook"` in every part (3 to 6 words shown huge for 2.6 s, a question or a shocking claim, true to the story); the first line is at most 6 words and starts in the middle of the event, never with "in our village" or an introduction; the first shot is a close-up with movement and a sound cue at 0 s.
   - Change shots every 2 to 3 s. End with one easy question viewers can answer in a word. Captions: hook line, the question, the AI note, at most 5 specific hashtags.
   - About once a week read `video_average_time_watched` and `video_full_watched_rate` from Windsor and adjust these rules to what held viewers. Never buy or fake views, likes or follows.
   - Every video has light background music (the owner's rule); `engine/mix.py` adds it for every mood. Keep it under the voice.
   - Blocky original characters, no gore, no real people, no sexual content, nobody hurting themselves, no copied characters or brands.
   - `shots.js` must define PEOPLE, RESET, PARTS. `engine/world.js` has the village, rich house (x=90), rooms rA (200), rB (300), rC (400), `man()`, `mon`, `candle`, `lantern`. In `lean`, a positive angle leans forward.
2. Voice. ElevenLabs first: check `account_get_usage`; if the credits left cover both parts, generate each part once with eleven_v4, voice Saad (look it up with creative_list_voices), generations_count 1, never call twice to retry, then `python3 engine/get_eleven.py STORY GEN1 GEN2` and `python3 engine/build_voice.py STORY 1 eleven` (and 2).
   Otherwise use the free VoiceStudio engine (OmniVoice): `engine/setup_free_voice.sh`, then `OV_MODEL=~/ov/model ~/ov/v/bin/python -W ignore engine/build_voice.py STORY 1 free` (and 2). Lines are cached in buildN, so rerun after a text change is quick.
3. `engine/stills.sh STORY 1`, look at `build1/sheet.jpg`, fix hidden faces and bad framing, same for part 2.
4. `engine/finish.sh STORY 1`, then 2. Look at `buildN/final.jpg`.
5. Write `captions.json`: a list of two captions with a hook, a question for comments, a note that it is made with AI, and 5 to 8 relevant hashtags.

## Publish
- `published.json` records each post. Never post a part that is already in it. If a post's result is unclear, check the account's recent videos before trying again, never post twice.
- The TikTok tool takes only a direct public link. Tried from the cloud on 2026-12-25 and failed: Litterbox (412 Invalid uploader), tmpfiles.org (connection reset), uguu.se (502). Use the owner's public GitHub repository.
- Public link: https://raw.githubusercontent.com/abdullah9789787/horror-stories/main/stories/NNN-name/partN.mp4 (percent-encode the Arabic). Push first, then download it once and compare before posting.

## "What if" videos (space simulation style)
- Folder `whatif/NNN-name/`: `story.json` (one part), `scene.js`, `cues.json`, `captions.json`. Textures in `whatif/tex` (NASA Blue Marble and night lights, from the three-globe package).
- Voice as for stories, then `RENDER=whatif.js engine/stills.sh DIR 1` and `RENDER=whatif.js engine/finish.sh DIR 1`.
- Facts must be right; say "about" for estimates; keep the "محاكاة تخيلية" label on screen.
- Since 2026-12-28 the owner wants ONLY these videos, no more daily stories: one at 12:00 noon and one at 00:00 midnight, Kuwait time. Each is complete in 30 to 40 s, script under 380 characters (about 24,000 ElevenLabs characters a month for two a day).
- New topic every time (read the earlier `whatif/*/story.json`). First 2.6 s: huge question on screen and the event starting. One changing number on screen (clock, temperature, speed). End with a one-word question. Light background music always.
- `whatif/001-الشمس/scene.js` is the model to copy: Earth shader (day, city lights, ice), Moon, Sun, stars, captions, badge. Change the scenes, not only the text.
- Published entries use `"story": "whatif/NNN-name"`, `"part": 1`.
- Voice since 2026-12-28: ElevenLabs Starter, about 30,000 credits a month (renews around the 28th). Use voice Saad for every video, one generation each, and keep the script with tags under 420 credits (two a day is about 25,000). Free voice only if credits run out; tell the owner if it happens.

## Variety (owner, 2026-12-29: not every video about space)
- Rotate topic types, never two of the same type in a row: (1) "ماذا لو" (space, Earth, body, sea...), (2) Gulf folk jinn and tales from heritage (بو درياه، أم السعف والليف، الطنطل، أم حمار...), told as folklore ("أهلنا قالوا"), label "من التراث", never as fact, not gory, (3) a surprising true fact (checked).
- All still live in `whatif/NNN-name/` so the queue stays one list. Folklore uses the blocky 3D engine: `shots.js` with `engine/finish.sh DIR 1` (no RENDER); copy `whatif/003-حمارة-القايلة`.
- (4) Religious videos (owner, 2027-01-01), genre "ديني", about one in four. Stories from the Quran or well-known authentic hadith only, with the source (sura and verse) on screen and in the caption. Retell the meaning in dialect; show verse text exactly, never let the AI voice recite it. Never draw or voice a prophet, companion or angel: show places, animals, light. No fatwas, sects, politics or disputed matters. Copy `whatif/012-النملة`.

## Two a day (owner, 2027-01-01; overrides older rules)
- 12:00 noon: a random topic (genre not "ديني"), rotating the types above. 00:00 midnight: a religious story (genre "ديني"). Each slot takes the oldest unposted video of its kind.
- Length about 30 s, 30 to 34 at most, 8 or 9 lines (owner, 2027-01-02, after trying a minute). Keep the script with tags under 340 ElevenLabs credits.
- Religious videos have NO music: `"mood": "none"` (soft wind only), and no `ding` cues. Light music stays in the others.
- `engine/add_lines.py DIR GENERATION_ID LINE` joins a second voice generation into a finished video (lines in story.json `extra`, sounds in `extra_cues.json`).
- `news/` holds one-off news explainers the owner asks for. They are outside the daily queue: never post one without a clear yes, check the facts again just before posting, show sources and the "رسم توضيحي" label, no real siren sounds, sites or damage.

# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.7 | 25/26 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 45 cues for 46 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 2.5 | 2.1 weighted events per 10 s, longest silence 10.2 s |
| variety | 10.0 | 3 source recordings, 3 families in 3 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 14.7 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.5 dBTP |
| loudness | 10.0 | final -16.4 LUFS (the author's own balance is kept) |
| balance | 7.0 | median event peak +1 dB vs the original around it, big sounds -8 dB (whole-track gap +9 LU) (21 event(s) on speech left to the speech axis) |
| audibility | 7.5 | 8 of 44 sounds sit more than 30 dB under the film's own sound in the mix (median -24 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 10.0 | 0 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.4 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 45 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 2.5 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. pacing: nothing happens between 47.21s and 57.45s (10.2 s)
2. balance: median sound is +1 dB under the original, weakest at 23.61s, 0.05s: raise gain_db there (sheet.py gain --db +N --between A B) and render with --no-match-layer: the layer match keeps the whole layer at the loudness of the sound it replaces and takes back a raise that is made on every cue
3. audibility: 8 sounds (click) are 30+ dB under the film's own sound in the mix: they cannot be heard. The ducking took them out: --voice-depth light (or normal), or a higher gain_db on those

Listen to these 4 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.00s  'whoosh': the first sound of the film: the hook; also 'hit' at 0.05s: the quietest by perceived loudness among the sounds that are not ticks. Listen for: does it land with the picture at once, and is it clearly there under the music or the voice? / can it be heard at all?
  2.    5.45s  'click': the highest peak of the film (-8 dBFS before the master); also '' at 4.27s: the busiest two seconds (4 sounds). Listen for: is it big without hurting on headphones, and does the music under it pump? / is every sound still distinct, or does it turn to mud?
  3.   15.36s  'click': its attack was moved 303 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  4.   47.21s  'click': its peak sits -35 ms from the moment. Listen for: does it feel early or late against the picture?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

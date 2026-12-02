# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 10.0 | 24/24 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 33 cues for 33 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 6.7 weighted events per 10 s, longest silence 3.4 s |
| variety | 10.0 | 19 source recordings, 18 families in 19 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 11.2 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.1 dBTP |
| loudness | 10.0 | final -15.7 LUFS (the author's own balance is kept) |
| balance | 7.0 | median event peak -10 dB vs the original around it, big sounds -9 dB (whole-track gap +13 LU) (14 event(s) on speech left to the speech axis) |
| audibility | 9.1 | 2 of 32 sounds sit more than 30 dB under the film's own sound in the mix (median -17 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 5.5 | 3 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.3 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 33 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 5.5 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'hit' at 0.05s piles onto the bass already there (-25 dB); lower it 4 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit x0.60' at 19.75s piles onto the bass already there (-18 dB); lower it 3 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. balance: median sound is -10 dB under the original, weakest at 25.59s, 30.80s: raise gain_db there (sheet.py gain --db +N --between A B) and render with --no-match-layer: the layer match keeps the whole layer at the loudness of the sound it replaces and takes back a raise that is made on every cue

Listen to these 3 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   25.01s  'hit x0.80': the highest peak of the film (-4 dBFS before the master); also '' at 24.90s: the busiest two seconds (6 sounds). Listen for: is it big without hurting on headphones, and does the music under it pump? / is every sound still distinct, or does it turn to mud?
  3.   30.80s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

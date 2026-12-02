# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.2 | 22/24 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 38 cues for 39 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 7.9 weighted events per 10 s, longest silence 3.9 s |
| variety | 10.0 | 22 source recordings, 21 families in 22 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 11.0 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.5 dBTP |
| loudness | 10.0 | final -16.8 LUFS (the author's own balance is kept) |
| balance | 10.0 | median event peak -7 dB vs the original around it, big sounds -5 dB (whole-track gap +12 LU) (14 event(s) on speech left to the speech axis) |
| audibility | 10.0 | 0 of 37 sounds sit more than 30 dB under the film's own sound in the mix (median -10 dB, after the ducking) |
| speech | 8.5 | 1 sound(s) in 1 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 4.0 | 4 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.1 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 38 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 4.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'sub_drop' at 0.02s piles onto the bass already there (-28 dB); lower it 20 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit' at 0.05s piles onto the bass already there (-28 dB); lower it 20 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. speech: 1 sound(s) around 14.84s ('riser' -1.6 dB vs the voice); lower them, shorten them, move into a pause (--voice-depth deep ducks by about 24 dB in speech: check the LUFS of *_sfx_ducked.wav before you use it)

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   14.08s  'pop': its peak sits -14 ms from the moment; also 'riser' at 14.84s: 1 sound(s) on top of the voice, -1.6 dB against it. Listen for: does it feel early or late against the picture? / is every word still understood?
  3.   17.66s  'pop': its peak sits -14 ms from the moment. Listen for: does it feel early or late against the picture?
  4.   19.49s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  5.   26.87s  'hit x0.80': the highest peak of the film (-4 dBFS before the master); also 'riser' at 27.88s: the quietest by perceived loudness among the sounds that are not ticks. Listen for: is it big without hurting on headphones, and does the music under it pump? / can it be heard at all?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

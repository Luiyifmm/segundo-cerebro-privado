# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.2 | 40/44 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 61 cues for 61 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 7.5 weighted events per 10 s, longest silence 3.2 s |
| variety | 9.5 | 45 source recordings, 40 families in 46 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 15.7 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.2 dBTP |
| loudness | 10.0 | final -16.6 LUFS (the author's own balance is kept) |
| balance | 10.0 | median event peak -10 dB vs the original around it, big sounds -5 dB (whole-track gap +11 LU) (38 event(s) on speech left to the speech axis) |
| audibility | 8.7 | 5 of 55 sounds sit more than 30 dB under the film's own sound in the mix (median -18 dB, after the ducking) |
| speech | 5.5 | 4 sound(s) in 3 moment(s) are within 3 dB of the voice or above it (4 above) even after ducking |
| low_end | 1.0 | 9 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.1 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 61 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 1.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'hit x0.80' at 10.81s piles onto the bass already there (-21 dB); lower it 8 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit x0.70' at 17.09s piles onto the bass already there (-22 dB); lower it 2 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. speech: 1 sound(s) around 22.71s ('hit x0.60' +3.7 dB vs the voice); lower them, shorten them, move into a pause (--voice-depth deep ducks by about 24 dB in speech: check the LUFS of *_sfx_ducked.wav before you use it)

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    3.88s  'tick': its peak sits -40 ms from the moment. Listen for: does it feel early or late against the picture?
  3.   22.71s  'hit x0.60': 1 sound(s) on top of the voice, +3.7 dB against it. Listen for: is every word still understood?
  4.   24.44s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  5.   42.88s  'hit x0.80': the highest peak of the film (-4 dBFS before the master); also 'whoosh x0.45' at 41.41s: the quietest by perceived loudness among the sounds that are not ticks. Listen for: is it big without hurting on headphones, and does the music under it pump? / can it be heard at all?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

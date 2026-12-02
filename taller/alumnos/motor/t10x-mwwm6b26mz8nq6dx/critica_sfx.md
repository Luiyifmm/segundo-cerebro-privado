# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.6 | 20/21 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 29 cues for 30 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 9.9 | 5.6 weighted events per 10 s, longest silence 5.2 s |
| variety | 10.0 | 20 source recordings, 19 families in 20 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 12.5 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -5.0 dBTP |
| loudness | 10.0 | final -16.2 LUFS (the author's own balance is kept) |
| balance | 10.0 | median event peak -10 dB vs the original around it, big sounds -4 dB (whole-track gap +13 LU) (16 event(s) on speech left to the speech axis) |
| audibility | 7.5 | 5 of 28 sounds sit more than 30 dB under the film's own sound in the mix (median -16 dB, after the ducking) |
| speech | 8.5 | 1 sound(s) in 1 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 4.0 | 4 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.3 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 29 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 4.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'hit' at 0.05s piles onto the bass already there (-28 dB); lower it 7 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit x0.60' at 16.94s piles onto the bass already there (-20 dB); lower it 5 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. audibility: 5 sounds (click, riser, whoosh) are 30+ dB under the film's own sound in the mix: they cannot be heard. The ducking took them out: --voice-depth light (or normal), or a higher gain_db on those

Listen to these 4 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   16.82s  'whoosh': 1 sound(s) on top of the voice, -2.9 dB against it; also '' at 16.27s: the busiest two seconds (5 sounds). Listen for: is every word still understood? / is every sound still distinct, or does it turn to mud?
  3.   26.05s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  4.   29.60s  'riser': its peak sits -26 ms from the moment; the quietest by perceived loudness among the sounds that are not ticks. Listen for: does it feel early or late against the picture? / can it be heard at all?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.5 | 32/34 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 46 cues for 46 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 5.3 weighted events per 10 s, longest silence 5.0 s |
| variety | 10.0 | 31 source recordings, 30 families in 31 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 12.8 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.8 dBTP |
| loudness | 7.0 | final -17.1 LUFS (the author's own balance is kept) |
| balance | 10.0 | median event peak -8 dB vs the original around it, big sounds -8 dB (whole-track gap +10 LU) (9 event(s) on speech left to the speech axis) |
| audibility | 8.5 | 5 of 46 sounds sit more than 30 dB under the film's own sound in the mix (median -19 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 1.0 | 6 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.1 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 46 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 1.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'hit' at 0.05s piles onto the bass already there (-27 dB); lower it 6 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit x0.70' at 21.86s piles onto the bass already there (-27 dB); lower it 13 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. sync: 'riser' at 0.03s peaks -26 ms from the moment

Listen to these 4 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.03s  'riser': its peak sits -26 ms from the moment; also 'hit' at 0.05s: brought 6 dB up to the perceived level of its role. Listen for: does it feel early or late against the picture? / a thin recording lifted that far can turn harsh: is it clean?
  2.    4.71s  the busiest two seconds (5 sounds). Listen for: is every sound still distinct, or does it turn to mud?
  3.   29.97s  'magic': the quietest by perceived loudness among the sounds that are not ticks. Listen for: can it be heard at all?
  4.   47.90s  'pop': its peak sits -14 ms from the moment. Listen for: does it feel early or late against the picture?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

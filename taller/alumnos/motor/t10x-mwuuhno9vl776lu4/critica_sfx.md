# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 10.0 | 22/22 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 35 cues for 37 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 6.2 weighted events per 10 s, longest silence 4.5 s; 1 runs of typing/ticks count once (7 sounds) |
| variety | 10.0 | 20 source recordings, 19 families in 20 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 15.2 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.6 dBTP |
| loudness | 10.0 | final -16.9 LUFS (the author's own balance is kept) |
| balance | 10.0 | median event peak -8 dB vs the original around it, big sounds -8 dB (whole-track gap +12 LU) (12 event(s) on speech left to the speech axis) |
| audibility | 7.2 | 6 of 30 sounds sit more than 30 dB under the film's own sound in the mix (median -15 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 4.0 | 4 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.3 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 35 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 4.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'hit x0.50' at 19.43s piles onto the bass already there (-28 dB); lower it 10 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit' at 22.71s piles onto the bass already there (-26 dB); lower it 7 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. audibility: 6 sounds (click, riser, ui) are 30+ dB under the film's own sound in the mix: they cannot be heard. The ducking took them out: --voice-depth light (or normal), or a higher gain_db on those

Listen to these 4 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    7.93s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  3.   19.93s  the busiest two seconds (9 sounds). Listen for: is every sound still distinct, or does it turn to mud?
  4.   24.62s  'riser': the quietest by perceived loudness among the sounds that are not ticks. Listen for: can it be heard at all?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

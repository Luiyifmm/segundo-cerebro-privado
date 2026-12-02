# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 10.0 | 11/11 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 14 cues for 14 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 5.1 weighted events per 10 s, longest silence 3.9 s |
| variety | 10.0 | 9 source recordings, 9 families in 9 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 11.1 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.3 dBTP |
| loudness | 7.0 | final -17.5 LUFS (the author's own balance is kept) |
| balance | 3.0 | median event peak +15 dB vs the original around it, big sounds +15 dB (whole-track gap +9 LU) (10 event(s) on speech left to the speech axis) |
| audibility | 8.9 | 1 of 13 sounds sit more than 30 dB under the film's own sound in the mix (median -11 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 5.5 | 3 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.2 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 14 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 3.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'hit' at 2.04s piles onto the bass already there (-23 dB); lower it 10 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit x0.80' at 2.40s piles onto the bass already there (-23 dB); lower it 10 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. balance: sounds sit +15 dB over the original around them: they bury the voice/music, lower with --sfx-trim-db or --voice-safe

Listen to these 3 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    7.35s  'riser': its attack was moved 133 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  3.   16.92s  'magic': the quietest by perceived loudness among the sounds that are not ticks. Listen for: can it be heard at all?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

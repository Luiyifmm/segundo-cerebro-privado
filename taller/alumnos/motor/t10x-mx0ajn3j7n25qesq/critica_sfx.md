# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.6 | 22/23 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 36 cues for 36 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 7.9 | 4.8 weighted events per 10 s, longest silence 6.5 s |
| variety | 10.0 | 27 source recordings, 25 families in 27 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 11.7 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.1 dBTP |
| loudness | 7.0 | final -18.2 LUFS (the author's own balance is kept) |
| balance | 7.0 | median event peak -2 dB vs the original around it, big sounds +5 dB (whole-track gap +11 LU) (30 event(s) on speech left to the speech axis) |
| audibility | 8.8 | 3 of 36 sounds sit more than 30 dB under the film's own sound in the mix (median -17 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 2.5 | 5 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.1 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 36 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 2.5 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. low end: 'sub_drop' at 0.00s piles onto the bass already there (-26 dB); lower it 19 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
2. low end: 'hit' at 0.05s piles onto the bass already there (-26 dB); lower it 19 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. balance: sounds sit +5 dB over the original around them: they bury the voice/music, lower with --sfx-trim-db or --voice-safe

Listen to these 4 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    7.90s  the busiest two seconds (5 sounds); also 'magic' at 9.16s: the quietest by perceived loudness among the sounds that are not ticks. Listen for: is every sound still distinct, or does it turn to mud? / can it be heard at all?
  3.   13.90s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  4.   26.02s  'pop': its peak sits -14 ms from the moment. Listen for: does it feel early or late against the picture?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

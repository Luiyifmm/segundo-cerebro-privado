# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 9.7 | 29/30 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 42 cues for 42 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 9.6 | 4.9 weighted events per 10 s, longest silence 5.5 s |
| variety | 7.6 | 20 source recordings, 19 families in 23 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 10.2 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.4 dBTP |
| loudness | 7.0 | final -17.3 LUFS (the author's own balance is kept) |
| balance | 10.0 | median event peak -9 dB vs the original around it, big sounds -8 dB (whole-track gap +7 LU) (21 event(s) on speech left to the speech axis) |
| audibility | 8.7 | 4 of 42 sounds sit more than 30 dB under the film's own sound in the mix (median -18 dB, after the ducking) |
| speech | 10.0 | 0 sound(s) in 0 moment(s) are within 3 dB of the voice or above it (0 above) even after ducking |
| low_end | 1.0 | 6 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.0 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 42 sounds lose more than 6 dB; the film loses 0.0 LU in mono against 0.0 LU for the original (+0.0 added) |

**FIX**: lowest axis 1.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. variety: ES_Bass Drop - SFX Producer.mp3 is the source of 4 sounds (0.00s, 9.37s, 20.52s, 40.32s); a slice or a pitch step does not make it another sound
2. low end: 'sub_drop' at 0.00s piles onto the bass already there (-24 dB); lower it 16 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer
3. low end: 'hit' at 0.05s piles onto the bass already there (-24 dB); lower it 17 dB, highpass >= 140 Hz (the check measures 30-140 Hz: 90 Hz is not enough), or drop its sub layer

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.00s  'whoosh': the first sound of the film: the hook. Listen for: does it land with the picture at once, and is it clearly there under the music or the voice?
  2.    8.09s  'whoosh x0.45': brought 6 dB down to the perceived level of its role; also '' at 9.44s: the busiest two seconds (7 sounds). Listen for: a sound brought down that far can get lost: does it still carry its moment? / is every sound still distinct, or does it turn to mud?
  3.   13.90s  'pop': its peak sits -14 ms from the moment. Listen for: does it feel early or late against the picture?
  4.   21.18s  'riser': its attack was moved 350 ms so that it lands on the moment. Listen for: does the lead-in still read as part of the sound?
  5.   35.48s  'click': the highest peak of the film (-8 dBFS before the master). Listen for: is it big without hurting on headphones, and does the music under it pump?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

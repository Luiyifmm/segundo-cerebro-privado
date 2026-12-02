# Critique, round 1

| axis | score | basis |
|---|---|---|
| hook | 10.0 | first sound at 0.00s |
| sync | 8.9 | 15/17 sounds on their frame (peaks, arrivals, or first onsets for clicks) |
| coverage | n/a | 26 cues for 26 declared events (the list is the reference; runs and clusters are thinned on purpose) |
| pacing | 10.0 | 4.0 weighted events per 10 s, longest silence 3.6 s (the original audio fills the gaps it has sounds in) |
| variety | 10.0 | 19 source recordings, 18 families in 19 sounds (runs and interface sounds not counted) |
| hierarchy | 10.0 | 11.4 dB between the loud and the quiet sounds |
| headroom | 10.0 | true peak -4.2 dBTP |
| loudness | 5.0 | final -26.1 LUFS (the author's own balance is kept) |
| balance | 3.0 | median event peak +9 dB vs the original around it, big sounds +9 dB (whole-track gap +2 LU) (5 event(s) on speech left to the speech axis) |
| audibility | 10.0 | 0 of 15 sounds sit more than 30 dB under the film's own sound in the mix (median +9 dB, after the ducking) |
| speech | 4.0 | 4 sound(s) in 4 moment(s) are within 3 dB of the voice or above it (4 above) even after ducking |
| low_end | 8.5 | 1 heavy sound(s) on top of existing bass |
| mono | 10.0 | the SFX track loses 0.3 dB when folded to mono (0 = the channels agree, 3 = unrelated, 6+ = parts cancel); 0 of 26 sounds lose more than 6 dB; the film loses 0.1 LU in mono against 0.0 LU for the original (+0.1 added) |

**FIX**: lowest axis 3.0 (every axis must reach 8; ok to show)

Three worst problems, fix only these, re-render, run again:
1. speech: 1 sound(s) around 14.90s ('riser' +10.6 dB vs the voice); lower them, shorten them, move into a pause (--voice-depth deep ducks by about 24 dB in speech: check the LUFS of *_sfx_ducked.wav before you use it)
2. speech: 1 sound(s) around 36.28s ('pop' +6.4 dB vs the voice); lower them, shorten them, move into a pause (--voice-depth deep ducks by about 24 dB in speech: check the LUFS of *_sfx_ducked.wav before you use it)
3. balance: sounds sit +9 dB over the original around them: they bury the voice/music, lower with --sfx-trim-db or --voice-safe

Every moment on top of the voice (speech axis):
    14.90s  1 sound(s)  'riser' +10.6 dB vs the voice -> lower by 15 dB, shorten, or move into a pause
    24.54s  1 sound(s)  'hit x0.70' +1.0 dB vs the voice -> lower by 5 dB, shorten, or move into a pause
    34.74s  1 sound(s)  'pop' +1.5 dB vs the voice -> lower by 6 dB, shorten, or move into a pause
    36.28s  1 sound(s)  'pop' +6.4 dB vs the voice -> lower by 10 dB, shorten, or move into a pause

Listen to these 5 moments, on headphones and then once on a phone speaker. This script cannot hear: they are the places where the numbers above are least certain, and none of them says that it sounds good:
  1.    0.05s  'hit': brought 6 dB up to the perceived level of its role; also 'whoosh' at 0.00s: the first sound of the film: the hook. Listen for: a thin recording lifted that far can turn harsh: is it clean? / does it land with the picture at once, and is it clearly there under the music or the voice?
  2.   14.90s  'riser': 1 sound(s) on top of the voice, +10.6 dB against it. Listen for: is every word still understood?
  3.   24.54s  'pop': its peak sits -22 ms from the moment; also 'hit x0.70' at 24.54s: 1 sound(s) on top of the voice, +1.0 dB against it. Listen for: does it feel early or late against the picture? / is every word still understood?
  4.   30.60s  'magic': the quietest by perceived loudness among the sounds that are not ticks. Listen for: can it be heard at all?
  5.   33.85s  'riser': its attack was moved 350 ms so that it lands on the moment; also '' at 33.54s: the busiest two seconds (4 sounds). Listen for: does the lead-in still read as part of the sound? / is every sound still distinct, or does it turn to mud?
  (--listen-out FILE.wav cuts them into one file of the film's own sound)

Still to judge by eye on review.png: character fit (each sound suits its picture), cleanliness (no mud in the low end under music/voice, nothing masks speech), taste (designed, not sprayed on).

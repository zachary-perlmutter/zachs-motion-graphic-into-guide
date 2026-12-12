# Speed-up ideas

Baseline (original flow replayed): 81.3 s machine time
- transcribe 25.6 · cut pauses 5.4 · test stills 20.3 · render 21.8 · verify 7.6 · look 0.6
Plus my own work in the original session (~9 min from request to first video): reading output,
deciding the cut, hand-writing ~250 lines of graphics code, ~15 tool round trips.

Target: ≤ 40 s machine time, and far fewer steps for me.

## Transcribe (25.6 s)
1. Only transcribe the part we need (intro lives in the first ~90 s of a 209 s video).
2. Greedy decoding (beam_size=1) instead of beam 5.
3. Try Apple GPU (MPS) backend, or a smaller model (base.en) — only if words stay accurate.
4. Re-use the first transcript for checking instead of a second full run.

## Cut pauses (5.4 s)
5. Hardware video encoder (h264_videotoolbox) instead of x264 software.
6. Read only the section (seek before decode) instead of the whole file.
7. Vectorize the loudness scan with numpy.
8. Output 30 fps (what we render at) with frequent keyframes so Remotion decodes faster.

## Test stills (20.3 s)
9. One process that bundles once and renders all test frames, not 10 separate `npx` calls (each re-bundles and opens Chrome).
10. Tile the frames into one contact sheet in the same step.

## Render (21.8 s)
11. Re-use the bundle from the stills step.
12. More parallel tabs (concurrency) on this 18-core Mac.
13. Hardware encoding (VideoToolbox) for the final MP4.
14. JPEG frames at quality ~80.

## Verify (7.6 s)
15. Check sync from the cut map + one quick transcript of the output with greedy decoding, or a smaller model.
16. Run checks in parallel with each other.

## Overlap
17. Start bundling the Remotion project while transcribing.
18. One command (`make_video.py`) that runs every step, so I don't spend tool round trips between steps.

## My own work
19. Graphics from a short plan file (JSON: time, template, words) instead of hand-written code each time.
20. Skip the separate "look at frames" step unless the camera setup is new.

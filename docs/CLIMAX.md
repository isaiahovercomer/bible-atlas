# 主結局的收場戲

`scripts/climax.py` 的 `X(關卡, 氣氛, 鏡頭…)`，每關三、四個鏡頭，在最後一節經文以後、「你留在哪裏」以前演出。跑 `python3 -I scripts/scene_acts.py` 就寫進各關的 json。

- 臺詞只引恢復本，用 `Q('4:10', 中, 英)`；別的字用 `SAY`，**只說畫面看得見的事**，不替經文加解釋。神不出現，只有光；不加祂沒有說過的話。
- 氣氛：calm、hope、wonder、sorrow、dread，配樂（`site/scene-score.js`）和調色跟着走。
- 換場用 `NW(…)`（全黑、清場、擺人、亮起）；`CUT` 直接換鏡頭，`MVC` 慢慢推，`NR` 近景看臉，`HUG` 擁抱。
- 演完畫面會復原，所以可以隨便改天色和人的位置。
- 快進、略過：等待一律用 `TIME`（`site/scene-time.js`）的 `wait`，不要用 setTimeout，否則快進不會跟着快。到了要人選、要人動手的地方，呼叫 `TIME.stop()` 停下快轉。

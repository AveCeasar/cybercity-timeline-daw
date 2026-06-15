const fs = require("fs");
const html = fs.readFileSync("timeline_daw_editor.html", "utf8");

function expect(name, condition) {
  if (!condition) {
    console.error(`FAIL ${name}`);
    process.exitCode = 1;
    return;
  }
  console.log(`PASS ${name}`);
}

expect("manual lane field is normalized", /event\.lane\s*=/.test(html));
expect("range collision resolver exists", /function resolveRangeCollisions/.test(html));
expect("moving ranges can carry contained points", /function expandMovingIds[\s\S]*pointsByRangeId/.test(html));
expect("process A items become editable eras", /const layer = group === "A" \? "era" : "clip"/.test(html));
expect("phase bands are rendered from state eras", /function renderEraBands/.test(html));
expect("new era button exists", /id="addEra"/.test(html) && /function addEra/.test(html));
expect("era bands cover the whole timeline", /band\.style\.height = `\$\{eraTimelineHeight\(\)\}px`;/.test(html) && !/band\.style\.height = `\$\{trackHeight\(event\.trackId\)\}px`;/.test(html));
expect("era gradient reacts to next era", /function nextEraForTrack/.test(html) && /--era-fade-start/.test(html));
expect("manual slots use compact lane layout", /trackLaneLayouts = new Map/.test(html) && /laneTops\[lane\]/.test(html));
expect("gregorian zero year is editable", /id="gregorianZeroYear"/.test(html) && /function updateGregorianZeroYear/.test(html) && /state\.gregorianZeroYear/.test(html));
expect("gregorian conversion uses editable zero", /function calendarZeroYear/.test(html) && /return calendarZeroYear\(\) \+ Number\(ppYear\)/.test(html));
expect("arrow keys swap whole selected lane", /function swapSelectedLane/.test(html) && /swapLaneWithNeighbor/.test(html) && /ev\.key === "ArrowUp"/.test(html) && /ev\.key === "ArrowDown"/.test(html));
expect("whole timeline PNG export exists", /id="exportPng"/.test(html) && /function exportTimelinePng/.test(html) && /canvas\.toBlob/.test(html));
expect("saved JSON is embedded as default state", /id="seed-state"/.test(html) && /function loadSeedState/.test(html) && /timeline-daw-2026-06-15\.json/.test(html));
expect("new seed bypasses old local browser saves", /cybercity-three-lanes-timeline-daw-v4/.test(html) && /cybercity-three-lanes-timeline-daw-checkpoint-v4/.test(html));

if (process.exitCode) process.exit(1);

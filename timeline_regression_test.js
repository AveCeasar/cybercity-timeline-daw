const fs = require("fs");
const html = fs.readFileSync("timeline_daw_editor.html", "utf8");
const librarySource = fs.readFileSync("timeline-data-library.js", "utf8");
const libraryJson = librarySource.match(/window\.CYBERCITY_TIMELINE_LIBRARY = ([\s\S]*);\s*$/)?.[1] || "{}";
const library = JSON.parse(libraryJson);
const statusBlock = html.match(/const STATUS = \{[\s\S]*?\n  \};/)?.[0] || "";
const renderTrackHeadBlock = html.match(/head\.innerHTML = `[\s\S]*?`;/)?.[0] || "";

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
expect("vertical scanner renders inspected events", /id="toggleScanner"/.test(html) && /function renderScanLine/.test(html) && /function scanEventsAtYear/.test(html) && /function renderScanInspector/.test(html));
expect("scanner orders hits by visual position", /function scanEventVisualOrder/.test(html) && /scanEventsAtYear[\s\S]*scanEventVisualOrder/.test(html));
expect("top toolbar scanner replaces point tool", /id="toggleScanner"[\s\S]*>\|<\/button>/.test(html) && !/id="toolPoint" type="button"/.test(html));
expect("points can be added from a range", /function createPointInRange/.test(html) && /id="addPointToRange"/.test(html) && /point\.parentId = range\.id/.test(html));
expect("explicit point parent wins containment", /parentId/.test(html) && /function syncPointToParentRange/.test(html) && /function automaticPointParent/.test(html));
expect("range cleanup respects explicit point parents", /function pointBelongedToRangeBefore/.test(html) && /function automaticPointParentBefore/.test(html) && /currentParentId && currentParentId !== rangeId/.test(html));
expect("points can move between ranges", /function onPointPointerDown/.test(html) && /function pointPlacementFromClient/.test(html) && /function rangeAtClientPosition/.test(html));
expect("tracks can be swapped and collapsed", /function moveTrack/.test(html) && /function toggleTrackCollapsed/.test(html) && /data-track-collapse/.test(html));
expect("track action icons sit under clip count", /track-meta[\s\S]*track-sub[\s\S]*track-actions/.test(renderTrackHeadBlock) && /\.track-head[\s\S]*grid-template-columns: 4px minmax\(0, 1fr\)/.test(html));
expect("active color chip keeps inner color", /\.color-chip\[aria-pressed="true"\][\s\S]*background: var\(--chip-color\)/.test(html));
expect("removed disliked color chips", !/(pomarańcz|cyjan|limonka|perła|coral:|teal:|lime:|slate:)/.test(statusBlock));
expect("toolbar filters by color and tag", />filtry<\/span>/.test(html) && /activeStatus/.test(html) && /function isFiltered[\s\S]*activeStatus[\s\S]*activeTag/.test(html) && /\.era-band\.is-filtered/.test(html));
expect("legacy arena and phase fields stay import-compatible but hidden", /event\.arenas = Array\.isArray/.test(html) && /event\.phase = String/.test(html) && !/<label>Areny/.test(html) && !/<label>Faza/.test(html));
expect("point creation preserves timeline viewport", /function createPointInRange[\s\S]*const viewport[\s\S]*dom\.rowsScroll\.scrollLeft = viewport\.left/.test(html) && !/saveAndRender\(\);\s*scrollToEvent\(point\.id\)/.test(html));
expect("zero-clip tracks can be deleted despite global eras", /event\.trackId === trackId && event\.layer !== "era"/.test(html) && /event\.trackId === trackId && event\.layer === "era"/.test(html));
expect("reset and quick range conversion are removed", !/id="resetSeed"/.test(html) && !/function resetSeed/.test(html) && !/id="makeRange"/.test(html) && !/zakres \+10 pp/.test(html));
expect("JSON exports can be imported", /import MD\/JSON/.test(html) && /function importDataFile/.test(html) && /JSON\.parse\(content\)/.test(html) && /application\/json/.test(html));
expect("arrow keys swap whole selected lane", /function swapSelectedLane/.test(html) && /swapLaneWithNeighbor/.test(html) && /ev\.key === "ArrowUp"/.test(html) && /ev\.key === "ArrowDown"/.test(html));
expect("arrow keys can move selected range into empty lane", /function moveSelectedLaneByKeyboard/.test(html) && /targetLine\.length/.test(html) && /targetLane > maxLane/.test(html));
expect("whole timeline PNG export exists", /id="exportPng"/.test(html) && /function exportTimelinePng/.test(html) && /canvas\.toBlob/.test(html));
expect("saved JSON is embedded as default state", /id="seed-state"/.test(html) && /function loadSeedState/.test(html) && /timeline-daw-2026-06-25\.json/.test(html));
expect("new seed bypasses old local browser saves", /cybercity-three-lanes-timeline-daw-v5/.test(html) && /cybercity-three-lanes-timeline-daw-checkpoint-v5/.test(html));
expect("repo JSON picker is available", /id="repoJsonSelect"/.test(html) && /function openSelectedRepoJson/.test(html) && /timeline-data-library\.js/.test(html));
expect("latest repo JSON is the default", library.defaultFile === "timeline-daw-2026-06-25.json" && library.files?.[library.defaultFile]?.events?.length === 88);
expect("older repo JSON remains selectable", Boolean(library.files?.["timeline-daw-2026-06-15.json"]));
expect("saved edits win for the same selected JSON", /savedState && \(!requested \|\| savedState\.sourceName === requested\)/.test(html));
expect("checkpoint status is scoped to its JSON", /checkpointMeta\.sourceName === state\.sourceName/.test(html) && /sourceName: payload\.state\?\.sourceName/.test(html));

if (process.exitCode) process.exit(1);

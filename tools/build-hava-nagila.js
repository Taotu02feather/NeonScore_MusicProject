"use strict";

/**
 * Build the traditional Hebrew/Israeli tune "Hava Nagila" (הבה נגילה)
 * as an editable NeonScore template. The melody is traditional/public domain;
 * this electronic arrangement and the generated files are original.
 */

const fs = require("fs");
const path = require("path");

globalThis.NS = globalThis.NS || {};
const U = require("../js/util.js");
require("../js/theory.js");
require("../js/presets.js");
const M = require("../js/model.js");
const MIDI = require("../js/midi.js");
const TEXT = require("../js/textscore.js");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "scores");
const BAR = 4;
const BARS = 36;

// A phrase, 8 bars, beats relative to the phrase start (1-based bar/beat).
const A_PHRASE = [
  [[1, 64, 1], [2, 64, 1.5], [3.5, 68, 0.5], [4, 65, 0.5], [4.5, 64, 0.5]],
  [[1, 68, 1], [2, 68, 1.5], [3.5, 71, 0.5], [4, 69, 0.5], [4.5, 67, 0.5]],
  [[1, 69, 1], [2, 69, 1.5], [3.5, 72, 0.5], [4, 71, 0.5], [4.5, 69, 0.5]],
  [[1, 68, 1], [2, 65, 0.5], [2.5, 64, 0.5], [3, 65, 0.5], [3.5, 67, 1.5]],
  [[1, 68, 0.5], [1.5, 67, 1], [2.5, 65, 0.5], [3, 64, 0.5], [3.5, 64, 0.5], [4, 64, 1]],
  [[1, 65, 0.5], [1.5, 65, 1], [2.5, 64, 0.5], [3, 62, 0.5], [3.5, 62, 0.5], [4, 62, 1]],
  [[1, 62, 0.5], [1.5, 65, 1.5], [3, 64, 0.5], [3.5, 62, 0.5], [4, 69, 1]],
  [[1, 68, 1], [2, 65, 0.5], [2.5, 64, 0.5], [3, 65, 0.5], [3.5, 67, 1.5]],
];

// B phrase, 8 bars.
const B_PHRASE = [
  [[1, 69, 2], [3, 72, 2]],
  [[1, 69, 1], [2, 72, 1], [3, 69, 1], [4, 72, 1]],
  [[1, 69, 0.5], [1.5, 69, 0.5], [2, 69, 0.5], [2.5, 72, 0.5], [3, 71, 0.5], [3.5, 69, 0.5], [4, 72, 0.5], [4.5, 71, 0.5]],
  [[1, 69, 0.5], [1.5, 69, 0.5], [2, 69, 0.5], [2.5, 72, 0.5], [3, 71, 0.5], [3.5, 69, 0.5], [4, 72, 0.5], [4.5, 71, 0.5]],
  [[1, 71, 0.5], [1.5, 71, 0.5], [2, 71, 0.5], [2.5, 74, 0.5], [3, 72, 0.5], [3.5, 71, 0.5], [4, 74, 0.5], [4.5, 72, 0.5]],
  [[1, 71, 0.5], [1.5, 71, 0.5], [2, 71, 0.5], [2.5, 74, 0.5], [3, 72, 0.5], [3.5, 71, 0.5], [4, 74, 0.5], [4.5, 72, 0.5]],
  [[1, 71, 0.5], [1.5, 71, 0.5], [2, 71, 0.5], [2.5, 76, 1], [3.5, 71, 0.5], [4, 71, 0.5], [4.5, 71, 0.5]],
  [[1, 76, 1], [2, 76, 0.5], [2.5, 72, 0.5], [3, 71, 0.5], [3.5, 69, 0.5], [4, 68, 0.5], [4.5, 69, 0.5]],
];

const A_CHORDS = ["Am", "E7", "Am", "E7", "Am", "Dm", "E7", "Am"];
const B_CHORDS = ["Am", "Am", "Dm", "Dm", "Am", "Am", "E7", "Am"];
const CHORDS = [
  "Am", "Am",
  ...A_CHORDS, ...A_CHORDS, ...B_CHORDS, ...A_CHORDS,
  "Am", "Am",
];

function addPhrase(track, phrase, startBar, transpose) {
  phrase.forEach((barNotes, barIndex) => {
    barNotes.forEach(([beat, pitch, duration]) => {
      track.notes.push(M.note(
        U.clamp(pitch + transpose, 0, 127),
        (startBar + barIndex - 1) * BAR + (beat - 1),
        duration,
        0.78
      ));
    });
  });
}

function findTrack(song, role) {
  return song.tracks.find((track) => track.role === role);
}

function build() {
  const song = M.createSong({
    title: "Hava Nagila · 让我们欢乐（模板）",
    bpm: 124,
    meter: "4/4",
    bars: BARS,
    root: 9,
    mode: "minor",
    progressionPreset: "axis",
    styleId: "dream",
  });
  M.applyStyle(song, "dream");
  song.chords = CHORDS.slice();
  song.density = 64;
  song.arpPattern = "updown";
  song.drumStyle = "classic";
  song.swing = 8;
  song.fx = { reverb: 36, delay: 16, drive: 18, sidechain: 48, brightness: 62 };

  const lead = findTrack(song, "lead");
  lead.name = "主旋律（长笛/单簧管风）";
  lead.instrument = "softFlute";
  lead.volume = 0.86;
  lead.notes = [];
  addPhrase(lead, A_PHRASE, 3, 0);
  addPhrase(lead, A_PHRASE, 11, 0);
  addPhrase(lead, B_PHRASE, 19, 0);
  addPhrase(lead, A_PHRASE, 27, 0);
  // Final held A, two bars.
  lead.notes.push(M.note(69, 34 * BAR, 8, 0.75));

  M.generateArrangement(song, { preserveLead: true, seed: 1818 });

  const arp = findTrack(song, "arp");
  arp.name = "玻璃琶音";
  arp.instrument = "glassArp";
  arp.volume = 0.5;

  const bass = findTrack(song, "bass");
  bass.name = "模拟低音";
  bass.instrument = "analogBass";
  bass.volume = 0.8;

  const pad = findTrack(song, "pad");
  pad.name = "暖色铺底";
  pad.instrument = "warmPad";
  pad.volume = 0.55;

  const drums = findTrack(song, "drums");
  drums.name = "门限鼓组";
  drums.instrument = "gated80s";
  drums.volume = 0.82;

  // A quiet octave counter in the second A section.
  const counter = M.createTrack("extra", song.tracks.length, "dream");
  counter.name = "八度副旋律";
  counter.instrument = "crystalLead";
  counter.color = "#7fe8ff";
  counter.volume = 0.22;
  addPhrase(counter, A_PHRASE, 11, 12);
  song.tracks.push(counter);

  const normalized = M.normalizeSong(song);
  const project = {
    app: "NEONSCORE",
    schema: 1,
    savedAt: new Date().toISOString(),
    source: {
      title: "Hava Nagila / הבה נגילה / 让我们欢乐",
      tradition: "Traditional Hebrew/Israeli folk song",
      melodyAttribution: "Melody widely attributed to Abraham Zvi Idelsohn (1918); traditional/public domain.",
      reference: "https://abcnotation.com/tunePage?a=trillian.mit.edu/~jc/music/abc/Contra/KC/KF_B/0018",
      note: "This 36-bar electronic arrangement is an original NeonScore template based on the traditional tune.",
    },
    song: normalized,
  };

  fs.writeFileSync(path.join(outDir, "hava-nagila-neonscore.json"), `${JSON.stringify(project, null, 2)}\n`, "utf8");

  const nstLines = TEXT.stringify(normalized).split("\n");
  const swingIndex = nstLines.findIndex((line) => line.startsWith("swing:"));
  const chordComments = [];
  for (let index = 0; index < normalized.chords.length; index += 4) {
    const end = Math.min(index + 4, normalized.chords.length);
    chordComments.push(`# bars ${index + 1}–${end}: ${normalized.chords.slice(index, end).join(" | ")}`);
  }
  nstLines.splice(
    swingIndex + 1,
    0,
    "# 和弦参考（实际和弦保存在工程 JSON；这一段只供阅读）：",
    ...chordComments
  );
  fs.writeFileSync(path.join(outDir, "hava-nagila.nst"), `${nstLines.join("\n")}`, "utf8");

  const card = {
    id: "hava-nagila",
    title: "Hava Nagila · 让我们欢乐",
    description: "传统希伯来/以色列民歌，A 小调，124 BPM，36 小节 Klezmer/电子模板：长笛风主旋律、暖色铺底、玻璃琶音、模拟贝斯与门限鼓组。",
    styleLabel: "DREAMWAVE",
    style: "dream",
    color: "#f2c14e",
    badge: "TRAD",
    license: "Traditional Hebrew/Israeli melody; this electronic arrangement is by NeonScore.",
    song: normalized,
  };

  fs.writeFileSync(
    path.join(outDir, "library.js"),
    `/* Generated by tools/build-hava-nagila.js — traditional tune template. */\nwindow.NEON_SCORE_LIBRARY = ${JSON.stringify([card], null, 2)};\n`,
    "utf8"
  );

  return { normalized, project };
}

async function main() {
  const { normalized } = build();
  const blob = MIDI.write(normalized);
  fs.writeFileSync(path.join(outDir, "hava-nagila.mid"), Buffer.from(await blob.arrayBuffer()));
  console.log(`hava-nagila: ${normalized.bars} bars, ${normalized.tracks.length} tracks, ${M.noteCount(normalized)} notes, ${M.durationSeconds(normalized).toFixed(1)}s`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

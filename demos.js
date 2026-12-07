/*
 * EDIT ONLY THIS FILE to add/remove examples or change filenames.
 * Default: assets/audio/<section>/<example_id>/<filename>
 * For an existing filename, customize the optional "files" dictionary,
 * e.g. files: { source: "my_utterance.wav", reg: "actual_output.wav" }.
 */
window.DEMO_CONFIG = {
  // true while preparing the page: display expected paths for missing audio.
  // Change to false before publishing. Missing audio is still marked clearly.
  showPathHints: true,

  // Set false if you only have NoReg and Reg recordings.
  showBaselineAudio: true,

  // All fractions must be in [0,1]. Filenames follow t0p00.wav, t0p20.wav, etc.
  // Add steps if you have them. The 5 default values are 0%, 20%, 50%, 80%, 100% B.
  steps: [0, 0.2, 0.5, 0.8, 1],

  zeroShot: [
    { id: "example_01", label: "Example 1", sourceLabel: "Source speaker", targetLabel: "Target speaker" },
    { id: "example_02", label: "Example 2", sourceLabel: "Source speaker", targetLabel: "Target speaker" },
    { id: "example_03", label: "Example 3", sourceLabel: "Source speaker", targetLabel: "Target speaker" },
    { id: "example_04", label: "Example 4", sourceLabel: "Source speaker", targetLabel: "Target speaker" }
  ],

  interpolation: [
    { id: "example_01", label: "Example 1", speakerA: "Speaker A", speakerB: "Speaker B" },
    { id: "example_02", label: "Example 2", speakerA: "Speaker A", speakerB: "Speaker B" }
  ],

  oneShot: [
    { id: "example_01", label: "Example 1", speakerA: "Speaker A", speakerB: "Speaker B" },
    { id: "example_02", label: "Example 2", speakerA: "Speaker A", speakerB: "Speaker B" }
  ]
};

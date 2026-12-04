// English: the source language. Piece and Life-example text lives in English in
// src/pieces/*.js and src/lifeExamples.js, so this file only holds the interface strings.
// Every other language copies the keys below and, optionally, `pieces` and `life` (see it.js).
export default {
  code: 'en',
  name: 'English',
  short: 'EN',
  ui: {
    tagline: 'Moving studies in proportion, recursion and emergence. Pick a piece, then play with it.',
    language: 'Language',
    catalogue: 'Catalogue',
    previousPiece: 'Previous piece',
    nextPiece: 'Next piece',
    animated: '{title}, animated',
    play: 'Play',
    pause: 'Pause',
    fullScreen: 'Full screen',
    tryThis: 'Try this',
    reset: 'Reset to defaults',
    lifeExamples: 'Life examples',
    via: 'via',
    footer: 'Built with React and plain Canvas 2D. Every piece is one small file in {path}.',
  },
}

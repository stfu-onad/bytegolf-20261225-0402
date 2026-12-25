// Byte Golf: reverse every line in Node 22.
//
// The grader gives this program one input file, the only file in
// the input directory. The program reads that file as UTF-8 text,
// reverses every line of the text, and writes the answer to the
// output directory under the same name, with the extension for
// output files in place of the extension for input files.
//
// A line ends at a line feed and at nothing else. Every other
// character belongs to its line and reverses with it: carriage
// returns, spaces and tabs, control characters, and the
// byte-order mark. The characters of a line are its Unicode code
// points, so a character past the basic multilingual plane stays
// whole and a combining character moves like any other code
// point. Nothing is trimmed, normalized or dropped.

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// Find the name of the one input file, and read it as UTF-8 text.
const inputFileName = readdirSync('/input')[0];
const inputText = readFileSync('/input/' + inputFileName, 'utf8');

// Split the text into lines at every line feed. A line feed at
// the end of the text starts no new line, and an empty text has
// no lines: both leave an empty last piece, which is not a line.
const lines = inputText.split('\n');
if (lines[lines.length - 1] === '') {
  lines.pop();
}

// Reverse one line by spreading it into code points, reversing
// their order, and joining them back into a string. Every
// reversed line ends with one line feed, the last line included.
function reverseLine(line) {
  const codePoints = [...line];
  codePoints.reverse();
  return codePoints.join('') + '\n';
}

// Reverse every line in the order the lines came, and write the
// joined answer. No lines gives an empty answer file.
const outputText = lines.map(reverseLine).join('');
const outputFileName = inputFileName.slice(0, -2) + 'out';
writeFileSync('/output/' + outputFileName, outputText);

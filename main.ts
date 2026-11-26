// Compost CLI
// Prints a small fortune, optionally in uppercase.

const LINE = 'You will soon inherit a thriving garden. Until then, congratulations on your compost with commitment issues.';
const VALID_FLAGS = new Set(['--help', '--shout']);

let parsedFlags = new Set();

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }

  return LINE;
}

function parseFlags(argv) {
  const flags = new Set();

  for (const arg of argv) {
    if (!VALID_FLAGS.has(arg)) {
      throw new Error(`Unknown argument: ${arg}`);
    }

    flags.add(arg);
  }

  return flags;
}

function hasFlag(flag) {
  return parsedFlags.has(flag);
}

function usage() {
  return 'Usage: node main.ts [--shout] [--help]';
}

function printUsage() {
  console.error(usage());
}

function main() {
  try {
    parsedFlags = parseFlags(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    printUsage();
    process.exit(1);
  }

  if (hasFlag('--help')) {
    printUsage();
    process.exit(0);
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();

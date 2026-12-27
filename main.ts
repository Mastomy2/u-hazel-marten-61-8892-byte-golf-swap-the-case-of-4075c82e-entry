

import {existsSync, readFileSync, readdirSync, writeFileSync} from "node:fs";
import {join, resolve} from "node:path";
const INPUT=process.env.MAKEFUN_INPUT_DIR||"/input";
if (existsSync(INPUT)) {
  for (const name of readdirSync(INPUT).sort()) {
    const path=resolve(join(INPUT,name));
    writeFileSync(path.split("in").join("out"),readFileSync(path).map(n=>n^[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32][n|32]));
  }
}
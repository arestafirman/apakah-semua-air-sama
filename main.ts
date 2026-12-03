import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — air minum astronaut 98% urine daur ulang, dan kata NASA rasanya lebih enak dari air keranmu.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

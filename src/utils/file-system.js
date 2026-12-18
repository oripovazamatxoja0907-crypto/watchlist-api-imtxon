import fs from "fs/promises";
import path from "path";

const dataDir = path.join(import.meta.dirname, "..", "data");

export const readFile = async (fileName) => {
  const filePath = path.join(dataDir, fileName);
  const content = await fs.readFile(filePath, "utf-8");
  return JSON.parse(content);
};

export const writeFile = async (fileName, data) => {
  const filePath = path.join(dataDir, fileName);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
};

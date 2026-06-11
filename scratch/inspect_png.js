import fs from "fs";

function readPngChunks(filePath) {
  console.log("Reading PNG:", filePath);
  try {
    const buffer = fs.readFileSync(filePath);
    let offset = 8; // skip PNG signature
    while (offset < buffer.length) {
      if (offset + 8 > buffer.length) break;
      const length = buffer.readUInt32BE(offset);
      const type = buffer.toString("ascii", offset + 4, offset + 8);
      console.log(`Chunk: ${type}, Length: ${length}`);

      if (type === "tEXt" || type === "iTXt" || type === "zTXt") {
        const chunkData = buffer.slice(offset + 8, offset + 8 + length);
        console.log(`  Data: ${chunkData.toString("utf8").replace(/[^\x20-\x7E]/g, " ")}`);
      }

      offset += 12 + length; // 4 bytes length + 4 bytes type + length + 4 bytes CRC
    }
  } catch (e) {
    console.error("Error:", e);
  }
}

readPngChunks("C:\\Projects\\Certificate\\Google\\Google Certificate\\download.png");

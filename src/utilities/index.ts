import fs from 'node:fs';

// Utility function to read a file and log its contents asynchronously
/** @param {Object} params - The parameters object.
 * @param {string} params.filePath - The path to the file to be read.
 * @param {BufferEncoding} [params.encoding='utf8'] - The encoding of the file.
 */
export function readFile({
  filePath,
  encoding = 'utf8',
}: {
  filePath: string;
  encoding?: BufferEncoding;
}) {
  fs.readFile(filePath, encoding, (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log(data);
    return data;
  });
}

/**
 * Utility function to write content to a file asynchronously
 * @param {Object} params - The parameters object.
 * @param {string} params.content - The content to be written to the file.
 * @param {string} params.filePath - The path to the file where content will be written.
 * @returns {void}
 */
export function writeFileAsync({
  content = 'Some content!',
  filePath,
}: {
  content: string;
  filePath: string;
}) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.error(err);
      return;
    } else {
      console.log('File written successfully');
    }
  });
}

// All three of fs.readFile(), fs.readFileSync() and fsPromises.readFile() read the full content of the file in memory before returning the data.
// This means that big files are going to have a major impact on your memory consumption and speed of execution of the program.
// In this case, a better option is to read the file content using streams.

import fs from 'fs';
import { pipeline } from 'node:stream/promises';
import path from 'path';

const fileUrl = 'https://www.gutenberg.org/files/2701/2701-0.txt';
const outputFilePath = path.join(process.cwd(), 'moby.md');

async function downloadFile(url, outputPath) {
  const response = await fetch(url);

  if (!response.ok || !response.body) {
    throw new Error(`Failed to fetch ${url}. Status: ${response.status}`);
  }

  const fileStream = fs.createWriteStream(outputPath);
  console.log(`Downloading file from ${url} to ${outputPath}`);

  await pipeline(response.body, fileStream);
  console.log('File downloaded successfully');
}

async function readFile(filePath) {
  const readStream = fs.createReadStream(filePath, { encoding: 'utf8' });

  try {
    for await (const chunk of readStream) {
      console.log('--- File chunk start ---');
      console.log(chunk);
      console.log('--- File chunk end ---');
    }
    console.log('Finished reading the file.');
  } catch (error) {
    console.error(`Error reading file: ${error.message}`);
  }
}

try {
  await downloadFile(fileUrl, outputFilePath);
  await readFile(outputFilePath);
} catch (error) {
  console.error(`Error: ${error.message}`);
}

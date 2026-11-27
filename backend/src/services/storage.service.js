import ImageKit, { toFile } from "@imagekit/nodejs";

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY, // Automatically read from .env if omitted
});

export async function uploadFile(file, fileName) {
  // Convert Buffer/Uint8Array to a file object if needed (streams & File objects work directly)
  const uploadableFile =
    Buffer.isBuffer(file) || file instanceof Uint8Array
      ? await toFile(file, fileName)
      : file;

  const result = await imagekit.files.upload({
    file: uploadableFile, // Accepts a ReadStream, File, Fetch Response, or toFile() output
    fileName: fileName,
  });

  return result;
}

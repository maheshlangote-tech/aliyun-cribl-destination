const OSS = require('ali-oss');
const fs = require('fs');

// 🔹 Configure your OSS details here
const client = new OSS({
  region: 'oss-{{ALIYUN_REGION}}', // change to your region
  accessKeyId: '{{ALIYUN_ACCESS_KEY_ID}}',
  accessKeySecret: '{{ALIYUN_ACCESS_KEY_SECRET}}',
  bucket: '{{ALIYUN_BUCKET_NAME}}',
});

async function uploadFile() {
  try {

    // Check if file exists
    if (!fs.existsSync('sample.txt')) {
      console.log("sample.txt not found!");
      return;
    }

    console.log("Uploading file to OSS...");

    const result = await client.put('uploads/sample.txt', 'sample.txt');

    console.log("Upload successful!");
    console.log("File URL:", result.url);

  } catch (err) {
    console.error("Upload failed:", err);
  }
}



async function listFiles(prefix = '') {
  try {

    console.log(`Listing files from bucket with prefix: "${prefix}"`);

    const result = await client.list({
      prefix: prefix,     // optional: folder path like 'uploads/'
      maxKeys: 100        // limit number of results
    });

    if (!result.objects) {
      console.log("No files found.");
      return;
    }

    result.objects.forEach((obj, index) => {
      console.log(`${index + 1}. ${obj.name}  |  Size: ${obj.size} bytes  |  Last Modified: ${obj.lastModified}`);
    });

  } catch (err) {
    console.error("Error listing files:", err);
  }
}

uploadFile();
// listFiles()
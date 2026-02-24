# Aliyun OSS Upload & List (Node.js)

This project demonstrates how to:

- Upload a file (`sample.txt`) to Alibaba Cloud OSS
- List files from an OSS bucket
- Use Node.js with the official `ali-oss` SDK

Service Used:
Alibaba Cloud Object Storage Service (OSS)

---

## Project Structure

```
aliyun-oss-upload/
├── index.js
├── sample.txt(Need to create it )
├── package.json
└── README.md
```

---

## Dependency

Install required package:

```
npm install ali-oss
or
npm install
```

---

## Configuration

Update the following placeholders inside `index.js`:

```js
region: 'oss-{{ALIYUN_REGION}}',
accessKeyId: '{{ALIYUN_ACCESS_KEY_ID}}',
accessKeySecret: '{{ALIYUN_ACCESS_KEY_SECRET}}',
bucket: '{{ALIYUN_BUCKET_NAME}}'
```

Example:

```js
region: 'oss-cn-hangzhou',
accessKeyId: 'LTAIxxxxxx',
accessKeySecret: 'xxxxxxxx',
bucket: 'my-test-bucket'
```

---

## How to Run

1. Ensure `sample.txt` exists in project directory.
2. Run:

```
node index.js
```

---

## Upload Function

- Uploads `sample.txt`
- Destination path inside bucket:
```
uploads/sample.txt
```

Console output:
```
Uploading file to OSS...
Upload successful!
File URL: https://bucket-name.oss-region.aliyuncs.com/uploads/sample.txt
```

---

## List Files Function

To list files from bucket:

Uncomment:

```js
listFiles();
```

Or list specific folder:

```js
listFiles('uploads/');
```
---

##  Troubleshooting

Check:

- Correct region format (must start with `oss-`)
- Bucket name correctness
- Network connectivity

---

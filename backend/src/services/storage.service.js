const ImageKit = require("imagekit");
require("dotenv").config();

const { IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, IMAGEKIT_URL_ENDPOINT } = process.env;

if (!IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_PRIVATE_KEY) {
    throw new Error("Missing ImageKit keys in environment variables: IMAGEKIT_PUBLIC_KEY and IMAGEKIT_PRIVATE_KEY");
}

const imagekit = new ImageKit({
    publicKey: IMAGEKIT_PUBLIC_KEY,
    privateKey: IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: IMAGEKIT_URL_ENDPOINT || "https://ik.imagekit.io/your_imagekit_id/"
});

async function uploadFile(file, fileName) {
    const result = await imagekit.upload({
        file: file,
        fileName: fileName
    })
    
    return result
}

module.exports = {
    uploadFile
}
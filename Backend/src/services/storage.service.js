const { ImageKit, toFile } = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})


async function uploadFile(buffer) {
    const result = await imagekit.files.upload({
        // file: await toFile(buffer, "image.jpg"),

        file: buffer.toString("base64"),
        fileName: "image.jpg"
    })

    return result;
}

module.exports = uploadFile;

const fs = require('fs');
const sharp = require('sharp');

const run = async () => {

  const filesDir = `.\\source\\screenshots`;
  const inputDir = `.\\source\\input`;
  const outputDir = `.\\source\\output`;
  
  const prefix = ``;
  const filesFormat = "png";

  const imageSizes = [
    {
      "height": 1152,
      "prefix": prefix,
      "suffix": "-icon-2048x1152"
    },
    {
      "height": 576,
      "prefix": prefix,
      "suffix": "-icon-1024x576"
    },
    {
      "height": 288,
      "prefix": prefix,
      "suffix": "-icon-512x288"
    },
    {
      "height": 144,
      "prefix": prefix,
      "suffix": "-icon-256x144"
    },
    {
      "height": 72,
      "prefix": prefix,
      "suffix": "-icon-128x72"
    }
  ];

  fs.readdirSync(filesDir).forEach(async (file) => {
    // input image file path
    const filename = file.substring(0, file.indexOf("."));
    const inputFilePath = `${inputDir}\\${file}`;

    // output image file path
    const outputFilePath = 'output.jpg';
    let imageHeight, imageWidth;

    sharp(`${filesDir}\\${filename}.${filesFormat}`)
      .trim(sharp.strategy.entropy)
      .toFile(inputFilePath, (err) => {
        if (err) {
          console.log(err);
        } else {
          console.log('Image trimmed and resized successfully');
        }
        
        for (let params of imageSizes) {
          sharp(inputFilePath)
            .resize(imageWidth, params.height, { fit: 'cover' })
            .toFile(`${outputDir}\\${params.prefix + filename + params.suffix}.${filesFormat}`, (err) => {
              if (err) console.log(err);
            })
            .metadata()
            .then((metadata) => {
              imageWidth = metadata.width / 2;
            })
        }
      })
  });
}

(async () => await run())();

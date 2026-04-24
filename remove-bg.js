import sharp from 'sharp';

const removeBackgroundFromLogo = async () => {
  try {
    // Read the original image
    const image = sharp('src/assets/logo.png');
    const metadata = await image.metadata();
    
    // Extract as raw RGBA
    const buffer = await image
      .ensureAlpha()
      .raw()
      .toBuffer();
    
    // Create a new buffer with transparency
    const newBuffer = Buffer.alloc(buffer.length);
    
    for (let i = 0; i < buffer.length; i += 4) {
      const r = buffer[i];
      const g = buffer[i + 1];
      const b = buffer[i + 2];
      const a = buffer[i + 3];
      
      // Copy RGB values
      newBuffer[i] = r;
      newBuffer[i + 1] = g;
      newBuffer[i + 2] = b;
      
      // If pixel is black, make transparent; otherwise make opaque
      if (r < 10 && g < 10 && b < 10) {
        newBuffer[i + 3] = 0;
      } else {
        newBuffer[i + 3] = 255;
      }
    }
    
    // Convert back to PNG
    await sharp(newBuffer, {
      raw: {
        width: metadata.width,
        height: metadata.height,
        channels: 4
      }
    })
      .png()
      .toFile('src/assets/logo.png');
    
    console.log('✓ Logo background removed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
};

removeBackgroundFromLogo();

const sharp = require('sharp');

/**
 * Derives automatic tags from an uploaded image: file type,
 * orientation, and a rough size bucket. Keeps tagging fast and
 * predictable rather than running heavier vision models.
 */
async function deriveTags(filePath, mimeType) {
  const tags = [];

  const typeTag = mimeType.split('/')[1];
  if (typeTag) tags.push(typeTag);

  try {
    const metadata = await sharp(filePath).metadata();
    const { width, height } = metadata;

    if (width && height) {
      if (width > height) tags.push('landscape');
      else if (height > width) tags.push('portrait');
      else tags.push('square');

      const megapixels = (width * height) / 1_000_000;
      if (megapixels < 1) tags.push('small');
      else if (megapixels < 4) tags.push('medium');
      else tags.push('large');
    }

    return { tags, width, height };
  } catch (err) {
    // Non-raster files (e.g. SVG) may not carry pixel metadata — tag by type only.
    return { tags, width: null, height: null };
  }
}

module.exports = { deriveTags };

#!/bin/bash
# Script to download images from the original site

IMAGES_DIR="/home/yec/Coding/wtd_site/frontend/public/images"
mkdir -p "$IMAGES_DIR"

# List of image URLs from the original site
IMAGES=(
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58047374.png"
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58058755.png"
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58053663.png"
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58324932.png"
)

for url in "${IMAGES[@]}"; do
  filename=$(basename "$url")
  echo "Downloading $filename..."
  curl -L -s "$url" \
    -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
    -H "Referer: https://srils.ac.cn/" \
    -o "$IMAGES_DIR/$filename"
  
  if [ -f "$IMAGES_DIR/$filename" ]; then
    file_size=$(stat -f%z "$IMAGES_DIR/$filename" 2>/dev/null || stat -c%s "$IMAGES_DIR/$filename" 2>/dev/null)
    if [ "$file_size" -lt 1000 ]; then
      echo "Warning: $filename seems too small ($file_size bytes), might be an error page"
      rm "$IMAGES_DIR/$filename"
    else
      echo "Successfully downloaded $filename ($file_size bytes)"
    fi
  fi
done

echo "Download complete!"

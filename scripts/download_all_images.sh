#!/bin/bash
# Script to download all images from the original site

IMAGES_DIR="/home/yec/Coding/wtd_site/frontend/public/images"
mkdir -p "$IMAGES_DIR"

echo "Starting image download..."
echo "Target directory: $IMAGES_DIR"
echo ""

# Known images from the site
KNOWN_IMAGES=(
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58047374.png"
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58058755.png"
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58053663.png"
  "https://img.wanwang.xin/contents/sitefiles2073/10368525/images/58324932.png"
  "https://img.wanwang.xin/Content/images/code.png"
  "https://img.wanwang.xin/sitefiles10368/10368525/微信截图_20250709174003.png"
  "https://nwzimg.wezhan.cn/contents/sitefiles2069/10347179/images/52576960.png"
)

# Download known images
for url in "${KNOWN_IMAGES[@]}"; do
  filename=$(basename "$url" | sed 's/[?&].*//')
  filename=$(echo "$filename" | sed 's/%20/_/g')
  
  # Skip if file already exists and is valid
  if [ -f "$IMAGES_DIR/$filename" ]; then
    file_size=$(stat -c%s "$IMAGES_DIR/$filename" 2>/dev/null || stat -f%z "$IMAGES_DIR/$filename" 2>/dev/null)
    if [ "$file_size" -gt 1000 ]; then
      echo "✓ $filename already exists ($file_size bytes), skipping..."
      continue
    fi
  fi
  
  echo "Downloading $filename..."
  
  http_code=$(curl -L -s -w "%{http_code}" -o "$IMAGES_DIR/$filename.tmp" \
    -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
    -H "Referer: https://srils.ac.cn/" \
    "$url" 2>/dev/null)
  
  if [ "$http_code" = "200" ]; then
    file_size=$(stat -c%s "$IMAGES_DIR/$filename.tmp" 2>/dev/null || stat -f%z "$IMAGES_DIR/$filename.tmp" 2>/dev/null)
    if [ "$file_size" -gt 1000 ]; then
      mv "$IMAGES_DIR/$filename.tmp" "$IMAGES_DIR/$filename"
      echo "✓ Successfully downloaded $filename ($file_size bytes)"
    else
      rm -f "$IMAGES_DIR/$filename.tmp"
      echo "✗ $filename is too small ($file_size bytes), might be an error page"
    fi
  else
    rm -f "$IMAGES_DIR/$filename.tmp"
    echo "✗ Failed to download $filename (HTTP $http_code)"
  fi
done

# Download images from extracted URLs
if [ -f "/tmp/all_image_urls.txt" ]; then
  echo ""
  echo "Downloading additional images from extracted URLs..."
  
  while IFS= read -r url; do
    if [ -z "$url" ]; then
      continue
    fi
    
    filename=$(basename "$url" | sed 's/[?&].*//' | sed 's/%20/_/g' | sed 's/%[0-9A-Fa-f][0-9A-Fa-f]/_/g')
    
    # Skip if already exists
    if [ -f "$IMAGES_DIR/$filename" ]; then
      file_size=$(stat -c%s "$IMAGES_DIR/$filename" 2>/dev/null || stat -f%z "$IMAGES_DIR/$filename" 2>/dev/null)
      if [ "$file_size" -gt 1000 ]; then
        continue
      fi
    fi
    
    # Skip if already in KNOWN_IMAGES
    skip=0
    for known_url in "${KNOWN_IMAGES[@]}"; do
      if [ "$url" = "$known_url" ]; then
        skip=1
        break
      fi
    done
    if [ "$skip" -eq 1 ]; then
      continue
    fi
    
    echo "Downloading: $filename from $url..."
    
    http_code=$(curl -L -s -w "%{http_code}" -o "$IMAGES_DIR/$filename.tmp" \
      -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" \
      -H "Referer: https://srils.ac.cn/" \
      "$url" 2>/dev/null)
    
    if [ "$http_code" = "200" ]; then
      file_size=$(stat -c%s "$IMAGES_DIR/$filename.tmp" 2>/dev/null || stat -f%z "$IMAGES_DIR/$filename.tmp" 2>/dev/null)
      if [ "$file_size" -gt 1000 ]; then
        mv "$IMAGES_DIR/$filename.tmp" "$IMAGES_DIR/$filename"
        echo "✓ Downloaded $filename ($file_size bytes)"
      else
        rm -f "$IMAGES_DIR/$filename.tmp"
      fi
    else
      rm -f "$IMAGES_DIR/$filename.tmp"
    fi
  done < /tmp/all_image_urls.txt
fi

echo ""
echo "Download complete!"
echo ""
echo "Summary of downloaded images:"
ls -lh "$IMAGES_DIR" | tail -n +2 | awk '{print $9, "(" $5 ")"}'

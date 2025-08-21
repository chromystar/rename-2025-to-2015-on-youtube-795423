# Time Shift - Chrome Extension

A lightweight Chrome extension that automatically replaces all occurrences of "2025" with "2015" on YouTube pages.

## Features

- ✅ Only activates on YouTube domains (`*.youtube.com`)
- ✅ Automatic text replacement of "2025" → "2015"
- ✅ Works with dynamically loaded content (scrolling, navigation)
- ✅ Preserves user input fields and editable areas
- ✅ Lightweight and efficient using MutationObserver
- ✅ No impact on video data or metadata

## Installation

### Method 1: Load Unpacked Extension (Developer Mode)

1. **Enable Developer Mode in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Toggle "Developer mode" on (top right corner)

2. **Load the Extension:**
   - Click "Load unpacked"
   - Select the folder containing this extension
   - The extension should now appear in your extensions list

3. **Verify Installation:**
   - Navigate to any YouTube page
   - Look for "2025" in video titles, descriptions, or comments
   - Verify they appear as "2015"

### Method 2: Chrome Web Store (Future)

*This extension is not yet published on the Chrome Web Store.*

## How It Works

The extension uses a content script that:

1. **Scans Page Content:** Processes all text nodes on YouTube pages
2. **Replaces Text:** Changes "2025" to "2015" in display text only
3. **Watches Dynamic Content:** Uses MutationObserver to catch new content
4. **Protects Input Fields:** Excludes text areas, input fields, and editable elements
5. **Handles Navigation:** Works with YouTube's single-page application navigation

## Technical Details

- **Manifest Version:** 3 (latest Chrome extension standard)
- **Permissions:** Only `activeTab` and YouTube domain access
- **Content Script:** Runs at `document_end` for optimal performance
- **Safe Operation:** Only modifies display text, not underlying data

## Files Structure

```
/
├── manifest.json      # Extension configuration
├── content.js        # Main functionality script  
├── icon16.png        # 16x16 icon
├── icon48.png        # 48x48 icon
├── icon128.png       # 128x128 icon
└── README.md         # This file
```

## Troubleshooting

**Extension not working?**
- Ensure you're on a YouTube page (`*.youtube.com`)
- Check that the extension is enabled in `chrome://extensions/`
- Try refreshing the YouTube page

**Text not being replaced?**
- The extension only affects visible text content
- Input fields and editable areas are intentionally preserved
- Some text might load dynamically - give it a moment

**Performance issues?**
- The extension is designed to be lightweight
- If you notice issues, try disabling and re-enabling the extension

## Privacy & Security

- **No Data Collection:** This extension does not collect or transmit any user data
- **Limited Permissions:** Only requires access to YouTube pages
- **Local Processing:** All text replacement happens locally in your browser
- **Open Source:** Full source code is available for review

## Support

If you encounter any issues or have suggestions for improvement, please check the extension's source code or contact the developer.

## Version History

- **v1.0.0** - Initial release
  - Basic text replacement functionality
  - YouTube domain restriction
  - MutationObserver for dynamic content
  - Input field protection
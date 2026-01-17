# Salesforce CRM Extractor

## Description
A Chrome Extension designed to extract specific data from Salesforce CRM pages. This tool helps users easily gather and manage information directly from their Salesforce dashboard.

## Features
- **Data Extraction**: targeted extraction of fields from Salesforce pages.
- **Modern UI**: Clean and responsive popup interface built with React.
- **Manifest V3**: Compliant with the latest Chrome Extension standards.

## Project Structure
- `extension/`: Contains the core extension files (manifest, content scripts, background service worker).
- `popup/`: A Vite + React application for the extension's popup UI.

## Installation

### Prerequisites
- Node.js and npm installed.

### Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/Sahil0114/Chrome-Extension--SalesForce.git
   cd Chrome-Extension--SalesForce
   ```

2. **Build the Popup**
   The popup UI needs to be built before the extension can be loaded.
   ```bash
   cd popup
   npm install
   npm run build
   ```
   *Note: Ensure the build output is correctly linked in your extension files if you customized the build configuration.*

3. **Load in Chrome**
   1. Open Chrome and navigate to `chrome://extensions/`.
   2. Enable **Developer mode** in the top-right corner.
   3. Click **Load unpacked**.
   4. Select the `extension` folder from this project.

## Development

### Popup UI
The popup is built using React and Vite. To work on the UI:
1. Navigate to the `popup` directory: `cd popup`
2. Start the development server (for UI testing only, note that chrome APIs might not work outside the extension context):
   ```bash
   npm run dev
   ```
3. To apply changes to the extension, run `npm run build`.

### Extension Logic
- **Manifest**: `extension/manifest.json`
- **Content Script**: `extension/content.js` (Handles page interaction)
- **Service Worker**: `extension/service-worker.js` (Background tasks)

## Technologies
- React
- Vite
- Chrome Extensions API (Manifest V3)

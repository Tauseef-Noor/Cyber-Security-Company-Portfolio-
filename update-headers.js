const fs = require('fs');
const path = require('path');

// List of all HTML files
const htmlFiles = [
    'index.html',
    'about.html',
    'services.html',
    'sectors.html',
    'careers.html'
];

// The new header HTML
const newHeader = `
    <!-- Header will be inserted here by header.js -->
    <div id="header-placeholder"></div>
    <script src="js/header.js"></script>
`;

// The new head content with all necessary includes
const newHeadContent = `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Professional Security Services - Protecting what matters most with state-of-the-art security solutions">
    <title>SecureShield | Professional Security Services</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/cyberpunk.css">
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700&display=swap" rel="stylesheet">
`;

// Function to update a single file
function updateFile(filePath) {
    try {
        // Read the file
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace the head section
        content = content.replace(/<head>[\s\S]*?<\/head>/, `<head>${newHeadContent}</head>`);
        
        // Remove existing header and add the new header placeholder
        content = content.replace(/<header[\s\S]*?<\/header>/, newHeader);
        
        // Add header.js script if not present
        if (!content.includes('header.js')) {
            // Add before the closing body tag
            content = content.replace('</body>', `    <script src="js/header.js"></script>\n    <script src="js/cyberpunk-effects.js"></script>\n</body>`);
        }
        
        // Add the header placeholder if not present
        if (!content.includes('header-placeholder')) {
            content = content.replace('<body>', '<body>\n' + newHeader);
        }
        
        // Write the updated content back to the file
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    } catch (error) {
        console.error(`Error updating ${filePath}:`, error);
    }
}

// Update all HTML files
htmlFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        updateFile(filePath);
    } else {
        console.log(`File not found: ${filePath}`);
    }
});

console.log('Header update complete!');

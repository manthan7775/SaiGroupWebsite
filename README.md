# Sai Care Group of Institute - Website Project

## Project Structure
```
SaiGroupWebsite/
├── extract_docx_content.py     # Main script to extract content from docx files
├── website/                    # Generated website files
│   ├── index.html             # Main HTML file
│   ├── css/
│   │   └── style.css          # Website styling
│   ├── js/
│   │   └── script.js          # Interactive features
│   └── images/                # Place for images
├── extracted_content.json     # Extracted content from docx files (generated)
└── *.docx                     # Your institute documents (to be added)
```

## How to Use

### Step 1: Install Required Dependencies
```bash
pip install python-docx
```

### Step 2: Add Your DOCX Files
Place all your Sai Care Group institute documents (.docx files) in the main project directory.

### Step 3: Extract Content and Generate Website
```bash
python extract_docx_content.py
```

This will:
- Read all .docx files in the directory
- Extract text, headings, and tables
- Generate a professional website in the `website/` folder
- Save extracted content to `extracted_content.json`

### Step 4: View Your Website
Open `website/index.html` in your browser to see the generated website.

## Features

### Content Extraction
- Extracts all paragraphs and text content
- Identifies and preserves heading hierarchy
- Converts tables to HTML format
- Saves content in JSON format for future use

### Website Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Professional Styling**: Modern gradient design with smooth animations
- **Navigation**: Smooth scrolling navigation menu
- **Print Friendly**: Optimized for printing
- **Accessible**: Proper heading structure and contrast

### Technical Features
- Modern CSS with Flexbox and Grid
- Interactive JavaScript for better UX
- Cross-browser compatibility
- Fast loading and optimized performance

## Customization

### Adding More Content
1. Add new .docx files to the main directory
2. Run `python extract_docx_content.py` again
3. The website will be updated with new content

### Styling Changes
- Edit `website/css/style.css` for visual changes
- Colors, fonts, and layout can be customized
- Responsive breakpoints can be adjusted

### Adding Features
- Edit `website/js/script.js` for new functionality
- Add contact forms, image galleries, etc.
- Integrate with databases or APIs

## Next Steps

1. **Add Institute Documents**: Place your .docx files in the main directory
2. **Run the Extractor**: Execute the Python script
3. **Review Content**: Check the generated website
4. **Customize**: Modify styling and add institute-specific features
5. **Deploy**: Upload to a web server when ready

## Supported Content Types

- **Text Content**: All paragraph text from documents
- **Headings**: Maintains proper heading hierarchy (H1-H6)
- **Tables**: Converts to responsive HTML tables
- **Lists**: Preserves bulleted and numbered lists
- **Formatted Text**: Basic formatting is maintained

## File Descriptions

- **extract_docx_content.py**: Main extraction script
- **style.css**: Complete responsive styling
- **script.js**: Interactive features and animations
- **index.html**: Generated HTML structure (created after running script)

Ready to build your institute's website! Add your documents and run the script to get started.
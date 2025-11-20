import os
from docx import Document
import json

def extract_docx_content(file_path):
    """Extract all content from a docx file"""
    try:
        doc = Document(file_path)
        content = {
            'filename': os.path.basename(file_path),
            'paragraphs': [],
            'tables': [],
            'headings': []
        }
        
        # Extract paragraphs and headings
        for paragraph in doc.paragraphs:
            text = paragraph.text.strip()
            if text:  # Only include non-empty paragraphs
                # Check if it's a heading
                if paragraph.style.name.startswith('Heading'):
                    content['headings'].append({
                        'level': paragraph.style.name,
                        'text': text
                    })
                else:
                    content['paragraphs'].append(text)
        
        # Extract tables
        for table in doc.tables:
            table_data = []
            for row in table.rows:
                row_data = []
                for cell in row.cells:
                    row_data.append(cell.text.strip())
                table_data.append(row_data)
            content['tables'].append(table_data)
        
        return content
    
    except Exception as e:
        print(f"Error reading {file_path}: {str(e)}")
        return None

def process_all_docx_files(directory_path="docx"):
    """Process all docx files in the directory"""
    docx_files = [f for f in os.listdir(directory_path) if f.endswith('.docx')]
    
    if not docx_files:
        print("No docx files found in the current directory.")
        return {}
    
    all_content = {}
    
    for file_name in docx_files:
        file_path = os.path.join(directory_path, file_name)
        print(f"Processing: {file_name}")
        
        content = extract_docx_content(file_path)
        if content:
            all_content[file_name] = content
    
    # Save extracted content to JSON for easy access
    with open('extracted_content.json', 'w', encoding='utf-8') as f:
        json.dump(all_content, f, indent=2, ensure_ascii=False)
    
    print(f"\nExtracted content from {len(all_content)} files")
    print("Content saved to 'extracted_content.json'")
    
    return all_content

def create_website_structure(content_data):
    """Create basic website structure based on extracted content"""
    
    # Create directories
    os.makedirs('website', exist_ok=True)
    os.makedirs('website/css', exist_ok=True)
    os.makedirs('website/js', exist_ok=True)
    os.makedirs('website/images', exist_ok=True)
    
    # Organize content by course type
    courses = {}
    other_content = {}
    
    for file_name, content in content_data.items():
        # Check if it's a course document
        if any(keyword in file_name.lower() for keyword in ['nursing', 'dmlt', 'd.m.l.t', 'physiotherapy', 'physiotheraphy', 'bsc']):
            courses[file_name] = content
        else:
            other_content[file_name] = content
    
    # Generate About Section
    about_section = """
        <section id="about" class="content-section">
            <h2>About Sai Care Group of Institute</h2>
            <div class="section-card">
                <p>Welcome to Sai Care Group of Institute, a premier educational institution dedicated to excellence in healthcare education. Our institutes operate under the Shivanjali Educational & Social Foundation, Nashik, and are approved by the Government of Maharashtra, Maharashtra University of Health Sciences (MUHS), Nashik, and relevant regulatory councils.</p>
                <p>We are committed to providing quality education with modern infrastructure, experienced faculty, and comprehensive clinical training opportunities.</p>
            </div>
        </section>
    """
    
    # Generate Courses Section
    courses_section = '<section id="courses" class="content-section">\n<h2>Our Courses</h2>\n<div class="courses-container">\n'
    
    for file_name, content in courses.items():
        course_name = file_name.replace('.docx', '').replace('_', ' ').strip()
        
        # Create course card
        courses_section += f'<div class="course-card">\n'
        courses_section += f'<h3>{course_name}</h3>\n'
        
        # Extract key information
        eligibility = []
        features = []
        intake = ""
        duration = ""
        
        for para in content['paragraphs']:
            # Extract course details
            if 'intake capacity' in para.lower() or 'प्रवेश क्षमता' in para.lower():
                intake = para
            elif 'duration' in para.lower() or 'कालावधी' in para.lower():
                duration = para
            elif 'eligibility' in para.lower() or 'पात्रता' in para.lower():
                eligibility.append(para)
            elif any(keyword in para.lower() for keyword in ['feature', 'वैशिष्ट्ये', 'facilities']):
                features.append(para)
        
        # Add course info
        if intake:
            courses_section += f'<p><strong>📊 {intake}</strong></p>\n'
        if duration:
            courses_section += f'<p><strong>⏱️ {duration}</strong></p>\n'
        
        # Add a "Read More" toggle
        courses_section += f'<button class="toggle-details" onclick="toggleDetails(\'{course_name.replace(" ", "_")}\')">View Details</button>\n'
        courses_section += f'<div id="{course_name.replace(" ", "_")}" class="course-details" style="display:none;">\n'
        
        # Add all paragraphs in details
        for para in content['paragraphs'][:15]:  # Limit to first 15 paragraphs
            if len(para) > 30:
                courses_section += f'<p>{para}</p>\n'
        
        courses_section += '</div>\n'
        courses_section += '</div>\n\n'
    
    courses_section += '</div>\n</section>\n'
    
    # Generate Facilities Section
    facilities_section = """
        <section id="facilities" class="content-section">
            <h2>Our Facilities</h2>
            <div class="facilities-grid">
                <div class="facility-item">
                    <h3>🏫 15-Acre Campus</h3>
                    <p>Beautiful and scenic educational campus with modern infrastructure</p>
                </div>
                <div class="facility-item">
                    <h3>🏥 100-Bed Hospital</h3>
                    <p>Fully equipped hospital for hands-on clinical training</p>
                </div>
                <div class="facility-item">
                    <h3>🏠 Hostel Facility</h3>
                    <p>Comfortable accommodation with mess and canteen services</p>
                </div>
                <div class="facility-item">
                    <h3>📚 Modern Library</h3>
                    <p>Well-stocked library with latest books and journals</p>
                </div>
                <div class="facility-item">
                    <h3>🔬 Advanced Labs</h3>
                    <p>State-of-the-art laboratories for practical training</p>
                </div>
                <div class="facility-item">
                    <h3>📡 Wi-Fi Campus</h3>
                    <p>High-speed internet connectivity across campus</p>
                </div>
                <div class="facility-item">
                    <h3>🚌 Transport</h3>
                    <p>Bus facility for students traveling from the city</p>
                </div>
                <div class="facility-item">
                    <h3>👨‍🏫 Expert Faculty</h3>
                    <p>Experienced and well-trained teaching professionals</p>
                </div>
            </div>
        </section>
    """
    
    # Generate Contact Section
    contact_section = """
        <section id="contact" class="content-section">
            <h2>Contact Us</h2>
            <div class="contact-grid">
                <div class="contact-card">
                    <h3>🏫 Campus Address</h3>
                    <p>Survey No. 134, Near Kishor Suryawanshi School<br>
                    Behind Maharashtra University of Health Sciences<br>
                    Dindori Road, Manori, Nashik</p>
                </div>
                <div class="contact-card">
                    <h3>🏢 Office Address</h3>
                    <p>2nd Floor, Walzade Arcade<br>
                    Near Supertech Hospital<br>
                    Om Nagar, New Adgaon Naka, Panchavati, Nashik</p>
                </div>
                <div class="contact-card">
                    <h3>📞 Contact Numbers</h3>
                    <p>Phone: 0253-2629555<br>
                    Mobile: 9370724488<br>
                    Mobile: 8600444888<br>
                    Mobile: 7350647086</p>
                </div>
                <div class="contact-card">
                    <h3>⏰ Office Hours</h3>
                    <p>Monday to Saturday<br>
                    9:00 AM to 5:00 PM<br>
                    (Closed on Sundays & Public Holidays)</p>
                </div>
            </div>
        </section>
    """
    
    # Add terms & conditions if available
    terms_section = ""
    if other_content:
        terms_section = '<section id="terms" class="content-section">\n<h2>Terms & Conditions</h2>\n'
        for file_name, content in other_content.items():
            for para in content['paragraphs']:
                if len(para) > 30:
                    terms_section += f'<p>{para}</p>\n'
        terms_section += '</section>\n'
    
    return about_section + courses_section + facilities_section + contact_section + terms_section

if __name__ == "__main__":
    print("Sai Care Group Institute - Document Processor")
    print("=" * 50)
    
    # Process all docx files
    content_data = process_all_docx_files()
    
    if content_data:
        print("\nGenerating website structure...")
        website_content = create_website_structure(content_data)
        
        # Create basic HTML template
        html_template = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sai Care Group of Institute</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <header>
        <nav class="navbar">
            <div class="nav-container">
                <div class="logo">
                    <h1>Sai Care Group of Institute</h1>
                </div>
                <div class="nav-menu">
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#courses">Courses</a></li>
                        <li><a href="#facilities">Facilities</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>
    
    <main>
        <section class="hero">
            <div class="container">
                <h1>Welcome to Sai Care Group of Institute</h1>
                <p>Excellence in Education and Care</p>
            </div>
        </section>
        
        <section class="content">
            <div class="container">
                {website_content}
            </div>
        </section>
    </main>
    
    <footer>
        <div class="container">
            <p>&copy; 2024 Sai Care Group of Institute. All rights reserved.</p>
        </div>
    </footer>
    
    <script src="js/script.js"></script>
</body>
</html>"""
        
        # Save HTML file
        with open('website/index.html', 'w', encoding='utf-8') as f:
            f.write(html_template)
        
        print("Website structure created in 'website' directory!")
        print("\nFiles created:")
        print("- website/index.html")
        print("- website/css/ (directory)")
        print("- website/js/ (directory)")
        print("- website/images/ (directory)")
    else:
        print("No docx files found. Please add docx files and run again.")
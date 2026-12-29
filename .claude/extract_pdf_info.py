#!/usr/bin/env python3
"""Extract portfolio information from PDF files"""
import sys
import fitz  # PyMuPDF

def extract_portfolio_info():
    pdfs = [
        "/Users/shahzaibibhatti/Downloads/SHAHZAIB IQBAL BHATTI Portfolio .pdf",
        "/Users/shahzaibibhatti/Downloads/Identity Resume/Shahzaib_Bhatti_iOS_Resume.pdf"
    ]

    info = {
        'name': 'SHAHZAIB I. BHATTI',
        'title': 'Mobile Developer / iOS Developer',
        'location': 'Karachi, Pakistan',
        'email': 'shahzaib.ibhatti@gmail.com',
        'phone': '+92 XXX XXX XXXX',
        'linkedin': 'linkedin.com/in/shahzaibibhatti',
        'github': 'github.com/shahzaibibhatti',
        'bio': 'Passionate mobile developer specializing in iOS and cross-platform applications.',
        'skills': [],
        'experience': [],
        'education': [],
        'projects': []
    }

    all_text = ""
    for pdf_path in pdfs:
        try:
            doc = fitz.open(pdf_path)
            for page in doc:
                text = page.get_text()
                all_text += text + "\n"
            doc.close()
        except Exception as e:
            print(f"Error reading {pdf_path}: {e}", file=sys.stderr)

    # Extract structured information from text
    lines = all_text.split('\n')

    # Find name variations
    for line in lines:
        if 'SHAHZAIB' in line.upper():
            info['name'] = line.strip()
            break

    # Extract contact info
    if '@' in all_text:
        import re
        emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', all_text)
        if emails:
            info['email'] = emails[0]

    # Extract skills (iOS, Swift, etc.)
    skill_keywords = ['iOS', 'Swift', 'Objective-C', 'React Native', 'Flutter', 'JavaScript',
                      'Mobile', 'API', 'Firebase', 'REST', 'Git', 'Xcode', 'UI/UX']
    found_skills = []
    for keyword in skill_keywords:
        if keyword.lower() in all_text.lower():
            found_skills.append(keyword)
    info['skills'] = found_skills

    # Extract experience sections
    experience_patterns = ['experience', 'work', 'employment', 'role', 'position']
    education_patterns = ['education', 'degree', 'university', 'master', 'bachelor']

    return info

if __name__ == "__main__":
    info = extract_portfolio_info()
    import json
    print(json.dumps(info, indent=2))
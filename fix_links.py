import re

with open('index.html', 'r') as f:
    content = f.read()

# 1. Standardize "View Code" and its icon
content = re.sub(
    r'View Code\s*<i class="fab fa-github"></i>',
    r'<i class="fab fa-github"></i> Source Code',
    content
)

content = re.sub(
    r'View Code\s*<i class="fa-brands fa-github"></i>',
    r'<i class="fa-brands fa-github"></i> Source Code',
    content
)

# 2. Standardize "Live Demo" to "View Live" and its icon
content = re.sub(
    r'Live Demo\s*<i class="fas fa-external-link-alt"></i>',
    r'<i class="fas fa-external-link-alt"></i> View Live',
    content
)

content = re.sub(
    r'Live Demo\s*<i class="fa-solid fa-arrow-up-right-from-square"></i>',
    r'<i class="fa-solid fa-arrow-up-right-from-square"></i> View Live',
    content
)

# Replace any lingering "Live Demo" text inside btn-link
content = re.sub(
    r'(<i class="fa-solid fa-arrow-up-right-from-square"></i>\s*)Live Demo',
    r'\1View Live',
    content
)
content = re.sub(
    r'(<i class="fas fa-external-link-alt"></i>\s*)Live Demo',
    r'\1View Live',
    content
)


# 3. Standardize "Watch Demo" and its icon
content = re.sub(
    r'Watch Demo\s*<i class="fab fa-youtube"></i>',
    r'<i class="fab fa-youtube"></i> Watch Demo',
    content
)

# 4. Open YouTube channel link in new tab
content = content.replace(
    '<a href="https://youtube.com/@mrappucodes?si=EvASc4h_Y2Mjfd0X" aria-label="YouTube">',
    '<a href="https://youtube.com/@mrappucodes?si=EvASc4h_Y2Mjfd0X" target="_blank" rel="noopener noreferrer" aria-label="YouTube">'
)

# 5. Add Watch Demo button on photo hover for Guide and VDescribe
guide_overlay = """                                    <a href="https://appetize.io/app/b_2omlcvcpvwmf6x5ek2n4pare6a" target="_blank" rel="noopener noreferrer" title="Live Demo">
                                        <i class="fas fa-external-link-alt"></i>
                                    </a>"""
guide_overlay_new = """                                    <a href="https://appetize.io/app/b_2omlcvcpvwmf6x5ek2n4pare6a" target="_blank" rel="noopener noreferrer" title="View Live">
                                        <i class="fas fa-external-link-alt"></i>
                                    </a>
                                    <a href="https://youtu.be/KED9O8Dfcxw?si=hwmNlAE643W7PS12" target="_blank" rel="noopener noreferrer" title="Watch Demo">
                                        <i class="fab fa-youtube"></i>
                                    </a>"""
content = content.replace(guide_overlay, guide_overlay_new)

vdesc_overlay = """                                    <a href="https://github.com/Kool-K/VDescribe" target="_blank" rel="noopener noreferrer" title="View Source Code">
                                        <i class="fab fa-github"></i>
                                    </a>
                                </div>"""
vdesc_overlay_new = """                                    <a href="https://github.com/Kool-K/VDescribe" target="_blank" rel="noopener noreferrer" title="View Source Code">
                                        <i class="fab fa-github"></i>
                                    </a>
                                    <a href="https://youtu.be/gq4Q69sSEaY?si=tjb2hzwLq-pod3xY" target="_blank" rel="noopener noreferrer" title="Watch Demo">
                                        <i class="fab fa-youtube"></i>
                                    </a>
                                </div>"""
content = content.replace(vdesc_overlay, vdesc_overlay_new)

# 6. Change all title="Live Demo" to title="View Live"
content = content.replace('title="Live Demo"', 'title="View Live"')

with open('index.html', 'w') as f:
    f.write(content)

print("Updates completed successfully.")

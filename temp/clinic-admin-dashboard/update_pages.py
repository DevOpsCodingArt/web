import os
import re

# List of pages and their namespaces
pages_to_update = [
    ("appointments.html", "appointments"),
    ("prescriptions.html", "prescriptions"),
    ("lab-orders.html", "lab-orders"),
    ("operations.html", "operations"),
    ("billing.html", "billing"),
    ("reports.html", "reports"),
    ("settings.html", "settings"),
]

pages_dir = r"c:\Users\moizs\Music\Web\temp\clinic-admin-dashboard\public\pages"

for filename, namespace in pages_to_update:
    filepath = os.path.join(pages_dir, filename)
    
    if not os.path.exists(filepath):
        print(f"File not found: {filepath}")
        continue
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Update body tag
    content = re.sub(r'<body>', '<body data-barba="wrapper">', content)
    
    # Update main content area
    content = re.sub(
        r'<main class="flex-1 overflow-y-auto">\s+<div class="p-4 sm:p-6 lg:p-8 animate-fade-in">',
        f'<main class="flex-1 overflow-y-auto" data-barba="container" data-barba-namespace="{namespace}">\n          <div class="p-4 sm:p-6 lg:p-8 animate-fade-in">',
        content,
        flags=re.MULTILINE
    )
    
    # Update script tags - add layout.js and barba-init.js
    # First check if they're already there
    if 'src="/js/layout.js"' not in content:
        content = re.sub(
            r'<script src="/js/utils\.js"><\/script>',
            '<script src="/js/utils.js"></script>\n    <script src="/js/layout.js"></script>',
            content
        )
    
    if 'src="/js/barba-init.js"' not in content:
        content = re.sub(
            r'(</main>\s+</div>\s+</div>\s+)\n\s+<script src="/js/utils\.js"',
            r'\1\n\n    <script src="/js/utils.js"',
            content
        )
        # Add barba-init.js before closing body
        content = re.sub(
            r'(</script>\n\s+)<\/body>',
            r'\1<script src="/js/barba-init.js"></script>\n  </body>',
            content
        )
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Updated: {filename}")

print("All files updated!")

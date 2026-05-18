import os
import shutil
import re

source_dir = "/Users/raynnn/KULIAH/MSIB /Sertifikat Course"
dest_dir = "/Users/raynnn/Profile/Portfolio/assets/sertifikat"
html_file = "/Users/raynnn/Profile/Portfolio/index.html"

with open(html_file, 'r') as f:
    html_content = f.read()

png_files = [f for f in os.listdir(source_dir) if f.endswith('.png')]

cards_html = ""
delay = 350
for f in sorted(png_files):
    sanitized_name = f.replace(" ", "-").lower()
    # Handle weird characters if any, but replacing spaces to hyphen and lowercase is enough
    shutil.copy2(os.path.join(source_dir, f), os.path.join(dest_dir, sanitized_name))
    
    title = f.replace(".png", "")
    platform = "Kampus Merdeka" if "MSIB" in title else "Bisa AI Academy"
    
    card = f"""
        <div class="cert-card glass-card" data-aos="zoom-in" data-aos-delay="{delay}"
             data-cert-img="assets/sertifikat/{sanitized_name}"
             data-cert-title="{title}"
             data-cert-platform="{platform}"
             data-cert-year="2024">
          <div class="cert-icon" style="background: linear-gradient(135deg, #0e7490, #0891b2);"><i class="fas fa-certificate"></i></div>
          <div class="cert-body">
            <span class="cert-platform">{platform}</span>
            <h3 class="cert-title">{title}</h3>
            <span class="cert-year"><i class="fas fa-calendar"></i> 2024</span>
          </div>
          <button class="cert-link" onclick="openCertModal(this.closest('.cert-card'))">
            <i class="fas fa-eye"></i> Lihat Sertifikat
          </button>
        </div>"""
    cards_html += card
    delay += 50
    if delay > 500:
        delay = 100

# Let's find exactly the end of the certs section by searching for the SERVICES section comment
# And insert cards_html right before the closing tags of the certs grid
target = """      </div>
    </div>
  </section>

  <!-- ===================== SERVICES ===================== -->"""

if target in html_content:
    replacement = cards_html + "\n\n" + target
    new_html = html_content.replace(target, replacement)
    with open(html_file, 'w') as f:
        f.write(new_html)
    print(f"Success updating HTML! added {len(png_files)} certificates.")
else:
    print("Failed to match insertion point!")

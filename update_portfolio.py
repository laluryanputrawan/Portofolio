import os
import shutil

html_file = "/Users/raynnn/Profile/Portfolio/index.html"
brain_dir = "/Users/raynnn/.gemini/antigravity/brain/e7446115-a4b4-427c-beef-5bf16be52f11/"

with open(html_file, 'r') as f:
    html = f.read()

# Replace .jpg extensions for the existing 3 placeholders
html = html.replace('cert-myskill-figma.jpg', 'cert-myskill-figma.png')
html = html.replace('cert-stemsel-uiux.jpg', 'cert-stemsel-uiux.png')
html = html.replace('cert-msib-kampusmerdeka.jpg', 'cert-msib-kampusmerdeka.png')

# Copy the 4 newly uploaded images
shutil.copy2(os.path.join(brain_dir, "media__1773900364638.png"), "/Users/raynnn/Profile/Portfolio/assets/sertifikat/cert-msib-kampusmerdeka.png")
shutil.copy2(os.path.join(brain_dir, "media__1773900421468.png"), "/Users/raynnn/Profile/Portfolio/assets/sertifikat/cert-stemsel-uiux.png")
shutil.copy2(os.path.join(brain_dir, "media__1773900427693.png"), "/Users/raynnn/Profile/Portfolio/assets/sertifikat/cert-myskill-figma.png")
shutil.copy2(os.path.join(brain_dir, "media__1773900433334.png"), "/Users/raynnn/Profile/Portfolio/assets/sertifikat/cert-bisaai-penyelesaian.png")

# Append the 4th new certificate
cert_penyelesaian = """
        <div class="cert-card glass-card" data-aos="zoom-in" data-aos-delay="250"
             data-cert-img="assets/sertifikat/cert-bisaai-penyelesaian.png"
             data-cert-title="Sertifikat Penyelesaian UI/UX SIB Batch 7"
             data-cert-platform="BISA AI"
             data-cert-year="2024">
          <div class="cert-icon" style="background: linear-gradient(135deg, #1e3a8a, #1d4ed8);"><i class="fas fa-award"></i></div>
          <div class="cert-body">
            <span class="cert-platform">BISA AI</span>
            <h3 class="cert-title">Sertifikat Penyelesaian UI/UX SIB Batch 7</h3>
            <span class="cert-year"><i class="fas fa-calendar"></i> 2024</span>
          </div>
          <button class="cert-link" onclick="openCertModal(this.closest('.cert-card'))">
            <i class="fas fa-eye"></i> Lihat Sertifikat
          </button>
        </div>"""

target_cert = "      </div>\n    </div>\n  </section>\n\n  <!-- ===================== SERVICES ===================== -->"
if target_cert in html:
    html = html.replace(target_cert, cert_penyelesaian + "\n\n" + target_cert)

# Add Web Desa Karombo to Experience Timeline
exp_timeline = """
        <div class="timeline-item" data-aos="fade-right" data-aos-delay="100">
          <div class="timeline-dot"></div>
          <div class="timeline-content glass-card">
            <div class="timeline-header">
              <span class="timeline-year">2024</span>
              <span class="timeline-badge">Web Development</span>
            </div>
            <h3>Web Developer — Website Desa Karombo</h3>
            <h4><i class="fas fa-laptop-code"></i> Project Desa</h4>
            <p>Berhasil merancang dan membangun <strong>Website Informasi Desa Karombo</strong> untuk meningkatkan transparansi data dan digitalisasi pelayanan kepada masyarakat.</p>
            <div class="timeline-tags">
              <span class="tag">Web Dev</span><span class="tag">PHP</span><span class="tag">Digitalisasi</span>
            </div>
          </div>
        </div>
"""

parts = html.split('<!-- ===================== EDUCATION ===================== -->')
if len(parts) == 2:
    exp_part = parts[0].replace('<div class="timeline">', '<div class="timeline">\n' + exp_timeline, 1)
    html = exp_part + '<!-- ===================== EDUCATION ===================== -->' + parts[1]

# Remove Logos
html = html.replace('<img src="assets/logo.png" alt="raynnn Logo" class="nav-logo-img" />', '<span class="gradient-text" style="font-weight: 800; font-size: 1.5rem; letter-spacing: 1px;">raynnn</span>')
html = html.replace('<img src="assets/logo.png" alt="raynnn Logo" class="footer-logo-img" />', '<span class="gradient-text" style="font-weight: 800; font-size: 1.8rem; letter-spacing: 1px;">raynnn</span>')

with open(html_file, 'w') as f:
    f.write(html)
print("Updated successfully!")

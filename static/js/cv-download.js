// Add this to static/js/cv-download.js
// Requires: https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js

document.addEventListener('DOMContentLoaded', function () {
    const downloadBtn = document.getElementById('download-cv-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function () {
            // Select the CV content you want to export
            const cvElement = document.getElementById('cv-content');
            if (!cvElement) {
                alert('CV content not found!');
                return;
            }
            // Clone the CV element and absolutely position at (0,0) for PDF rendering
            const clone = cvElement.cloneNode(true);
            clone.style.position = 'absolute';
            clone.style.left = '0';
            clone.style.top = '0';
            clone.style.margin = '0';
            clone.style.zIndex = '-9999';
            clone.style.background = '#fff';
            clone.style.boxShadow = 'none';
            clone.style.borderRadius = '0';
            clone.id = 'cv-content-pdf';
            document.body.appendChild(clone);

            html2pdf()
                .set({
                    margin: 0,
                    filename: 'Thabang_Mulaudzi_CV.pdf',
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { scale: 2, scrollY: 0 },
                    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
                })
                .from(clone)
                .save()
                .then(() => {
                    document.body.removeChild(clone);
                });
        });
    }
});

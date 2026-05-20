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
            html2pdf()
                .set({
                    margin: 0.5,
                    filename: 'Thabang_Mulaudzi_CV.pdf',
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { scale: 2 },
                    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
                })
                .from(cvElement)
                .save();
        });
    }
});

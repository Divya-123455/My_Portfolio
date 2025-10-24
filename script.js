document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        darkModeToggle.textContent = body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });

    // Typing effect
    const typingEffectContainer = document.querySelector('.typing-effect');
    const words = ["Full Stack Developer", "Coder", "Innovator"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const currentChar = currentWord.substring(0, charIndex);

        typingEffectContainer.textContent = currentChar;

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(type, 150);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(type, 100);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(type, 1200);
        }
    }

    type();

    const downloadPortfolioBtn = document.getElementById('downloadPortfolio');
    downloadPortfolioBtn.addEventListener('click', () => {
        const element = document.documentElement;
        const hireMeBtn = document.querySelector('a.btn[href="#contact"]');
        const downloadResumeBtn = document.querySelector('a.btn[download]');
        const downloadPortfolioButton = document.getElementById('downloadPortfolio');
        const darkModeButton = document.getElementById('darkModeToggle');

        // Hide buttons before generating PDF
        hireMeBtn.style.display = 'none';
        downloadResumeBtn.style.display = 'none';
        downloadPortfolioButton.style.display = 'none';
        darkModeButton.style.display = 'none';

        const opt = {
          margin:       [0, 0, 0, 0],
          filename:     'Divya_T_Portfolio.pdf',
          image:        { type: 'jpeg', quality: 0.98 },
          html2canvas:  { scale: 2, useCORS: true },
          jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().from(element).set(opt).save().then(() => {
            // Show buttons again after generating PDF
            hireMeBtn.style.display = '';
            downloadResumeBtn.style.display = '';
            downloadPortfolioButton.style.display = '';
            darkModeButton.style.display = '';
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const platformBtns = document.querySelectorAll('.platform-btn');
    const platformSpecificContent = document.querySelectorAll('.platform-specific');
    
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    mobileMenuBtn.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mainNav.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
    
    platformBtns.forEach(btn => {
        btn.addEventListener('click', function() {

            platformBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const selectedPlatform = this.getAttribute('data-platform');
            
            platformSpecificContent.forEach(content => {
                if (content.classList.contains(selectedPlatform)) {
                    content.style.display = 'block';
                    setTimeout(() => {
                        content.style.opacity = '1';
                    }, 10);
                } else {
                    content.style.display = 'none';
                }
            });
            
            document.querySelector('.content-section.active').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                if (targetElement.classList.contains('content-section')) {
                    document.querySelectorAll('.content-section').forEach(section => {
                        section.classList.remove('active');
                    });
                    targetElement.classList.add('active');
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    document.querySelectorAll('.platform-specific').forEach(content => {
        if (!content.classList.contains('windows')) {
            content.style.display = 'none';
        }
    });
    
    const stepNumbers = document.querySelectorAll('.step-number');
    stepNumbers.forEach(number => {
        number.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = '0 6px 12px rgba(230, 57, 70, 0.4)';
        });
        
        number.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 4px 6px rgba(230, 57, 70, 0.3)';
        });
    });
});
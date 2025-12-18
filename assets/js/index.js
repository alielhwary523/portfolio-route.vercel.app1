
document.addEventListener('DOMContentLoaded', function() {
    

    
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle-button');
    const htmlElement = document.documentElement;
    
    // Settings Sidebar
    const settingsToggle = document.getElementById('settings-toggle');
    const settingsSidebar = document.getElementById('settings-sidebar');
    const closeSettings = document.getElementById('close-settings');
    const resetSettingsBtn = document.getElementById('reset-settings');
    
    // Font Options
    const fontOptions = document.querySelectorAll('.font-option');
    
    // Color Options Grid
    const themeColorsGrid = document.getElementById('theme-colors-grid');
    
    // Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    // Portfolio Filters
    const portfolioFilters = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // Testimonials Carousel
    const testimonialsCarousel = document.getElementById('testimonials-carousel');
    const nextTestimonialBtn = document.getElementById('next-testimonial');
    const prevTestimonialBtn = document.getElementById('prev-testimonial');
    const carouselIndicators = document.querySelectorAll('.carousel-indicator');
    
    // Custom Selects
    const customSelects = document.querySelectorAll('.custom-select');
    
    // Contact Form
    const contactForm = document.querySelector('form');
    
  
    const colorThemes = [
        { 
            color: '#7860F3', 
            name: 'بنفسجي'
        },
        { 
            color: '#F35E54', 
            name: 'أحمر'
        },
        { 
            color: '#0AA573', 
            name: 'أخضر'
        },
        { 
            color: '#209DE4', 
            name: 'أزرق'
        },
        { 
            color: '#F24154', 
            name: 'وردي'
        },
        { 
            color: '#F07F0B', 
            name: 'برتقالي'
        }
    ];
    
    // ============================================
    // Settings Management
    // ============================================
    
    // Load saved settings or use defaults
    const savedSettings = localStorage.getItem('portfolioSettings');
    let settings = savedSettings ? JSON.parse(savedSettings) : {
        theme: 'dark',
        primaryColor: '#7860F3',
        fontFamily: 'tajawal'
    };
    
    // Apply saved settings on page load
    applySettings();
    
    // ============================================
    // Theme Toggle Functionality
    // ============================================
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            toggleTheme();
        });
    }
    
    function toggleTheme() {
        if (htmlElement.classList.contains('dark')) {
            htmlElement.classList.remove('dark');
            settings.theme = 'light';
        } else {
            htmlElement.classList.add('dark');
            settings.theme = 'dark';
        }
        saveSettings();
    }
    
    // ============================================
    // Settings Sidebar Functionality
    // ============================================
    
    if (settingsToggle && settingsSidebar && closeSettings) {
        settingsToggle.addEventListener('click', function() {
            openSettings();
        });
        
        closeSettings.addEventListener('click', function() {
            closeSettingsSidebar();
        });
    }
    
    function openSettings() {
        settingsSidebar.classList.remove('translate-x-full');
        settingsSidebar.setAttribute('aria-hidden', 'false');
        settingsToggle.setAttribute('aria-expanded', 'true');
    }
    
    function closeSettingsSidebar() {
        settingsSidebar.classList.add('translate-x-full');
        settingsSidebar.setAttribute('aria-hidden', 'true');
        settingsToggle.setAttribute('aria-expanded', 'false');
    }
    
    // ============================================
    // Font Selection Functionality
    // ============================================
    
    fontOptions.forEach(option => {
        option.addEventListener('click', function() {
            selectFont(this);
        });
    });
    
    function selectFont(option) {
        const selectedFont = option.getAttribute('data-font');
        
        // Remove active class from all options
        fontOptions.forEach(opt => {
            opt.classList.remove('active');
            opt.setAttribute('aria-checked', 'false');
        });
        
        // Add active class to selected option
        option.classList.add('active');
        option.setAttribute('aria-checked', 'true');
        
        // Update page font
        document.body.className = document.body.className.replace(/font-\w+/g, '');
        document.body.classList.add(`font-${selectedFont}`);
        
        // Save settings
        settings.fontFamily = selectedFont;
        saveSettings();
    }
    
    // ============================================
    // Color Theme Selection Functionality
    // ============================================
    
    // Create color option buttons
    createColorOptions();
    
    function createColorOptions() {
        if (!themeColorsGrid) return;
        
        colorThemes.forEach((theme, index) => {
            const colorOption = document.createElement('button');
            colorOption.className = 'color-option relative h-12 w-12 rounded-lg overflow-hidden transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2';
            colorOption.setAttribute('aria-label', `اختيار لون ${theme.name}`);
            colorOption.setAttribute('data-color', theme.color);
            colorOption.setAttribute('data-index', index);
            
            // Set background color
            colorOption.style.backgroundColor = theme.color;
            
            // Add checkmark for selected state
            const checkmark = document.createElement('div');
            checkmark.className = 'absolute inset-0 flex items-center justify-center bg-white/30 opacity-0 transition-opacity';
            checkmark.innerHTML = '<i class="fa-solid fa-check text-white text-xl"></i>';
            colorOption.appendChild(checkmark);
            
            // Add click event
            colorOption.addEventListener('click', function() {
                selectColorTheme(this);
            });
            
            themeColorsGrid.appendChild(colorOption);
        });
    }
    
    function selectColorTheme(option) {
        // Remove checkmark from all options
        document.querySelectorAll('.color-option').forEach(opt => {
            opt.querySelector('div:last-child').style.opacity = '0';
        });
        
        // Add checkmark to selected option
        option.querySelector('div:last-child').style.opacity = '1';
        
        // Get color value
        const color = option.getAttribute('data-color');
        
        updateThemeColor(color);
        
        // Save settings
        settings.primaryColor = color;
        saveSettings();
    }
    
    function updateThemeColor(color) {
        // Create style element if it doesn't exist
        let styleElement = document.getElementById('theme-colors-style');
        if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.id = 'theme-colors-style';
            document.head.appendChild(styleElement);
        }
        
        // Extract RGB values for opacity variants
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);
        
        //  CSS variables
        document.documentElement.style.setProperty('--primary', color);
        document.documentElement.style.setProperty('--secondary', color);
        document.documentElement.style.setProperty('--accent', color);
        
        // Create CSS rules for all elements using this color
        styleElement.textContent = `
            :root {
                --primary: ${color};
                --secondary: ${color};
                --accent: ${color};
                --primary-rgb: ${r}, ${g}, ${b};
            }
            
            /* Apply color to elements with specific classes */
            .text-primary { color: ${color} !important; }
            .text-secondary { color: ${color} !important; }
            .text-accent { color: ${color} !important; }
            
            .bg-primary { background-color: ${color} !important; }
            .bg-secondary { background-color: ${color} !important; }
            .bg-accent { background-color: ${color} !important; }
            
            .border-primary { border-color: ${color} !important; }
            .border-secondary { border-color: ${color} !important; }
            .border-accent { border-color: ${color} !important; }
            
            /* Apply to hover states */
            .hover\\:text-primary:hover { color: ${color} !important; }
            .hover\\:text-secondary:hover { color: ${color} !important; }
            .hover\\:text-accent:hover { color: ${color} !important; }
            
            .hover\\:bg-primary:hover { background-color: ${color} !important; }
            .hover\\:bg-secondary:hover { background-color: ${color} !important; }
            .hover\\:bg-accent:hover { background-color: ${color} !important; }
            
            .hover\\:border-primary:hover { border-color: ${color} !important; }
            .hover\\:border-secondary:hover { border-color: ${color} !important; }
            .hover\\:border-accent:hover { border-color: ${color} !important; }
            
            /* Apply to gradient classes - using single color instead of gradients */
            .bg-linear-to-r.from-primary.to-secondary {
                background: ${color} !important;
            }
            
            .bg-linear-to-l.from-primary.to-secondary {
                background: ${color} !important;
            }
            
            .bg-linear-to-br.from-primary.to-secondary {
                background: ${color} !important;
            }
            
            .bg-linear-to-r.from-secondary.to-accent {
                background: ${color} !important;
            }
            
            .bg-linear-to-l.from-secondary.to-accent {
                background: ${color} !important;
            }
            
            .bg-linear-to-br.from-secondary.to-accent {
                background: ${color} !important;
            }
            
            .bg-linear-to-r.from-accent.to-primary {
                background: ${color} !important;
            }
            
            .bg-linear-to-l.from-accent.to-primary {
                background: ${color} !important;
            }
            
            .bg-linear-to-br.from-accent.to-primary {
                background: ${color} !important;
            }
            
            .bg-linear-to-r.from-primary.via-secondary.to-accent {
                background: ${color} !important;
            }
            
            .bg-linear-to-l.from-primary.via-secondary.to-accent {
                background: ${color} !important;
            }
            
            .bg-linear-to-br.from-primary.via-secondary.to-accent {
                background: ${color} !important;
            }
            
            /* Apply to gradient text */
            .bg-clip-text.text-transparent.bg-linear-to-r.from-primary.to-secondary {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-l.from-primary.to-secondary {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-r.from-secondary.to-accent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-l.from-secondary.to-accent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-r.from-accent.to-primary {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-l.from-accent.to-primary {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-r.from-primary.via-secondary.to-accent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-clip-text.text-transparent.bg-linear-to-l.from-primary.via-secondary.to-accent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            /* Apply to focus states */
            .focus\\:border-primary:focus { border-color: ${color} !important; }
            .focus\\:border-secondary:focus { border-color: ${color} !important; }
            .focus\\:border-accent:focus { border-color: ${color} !important; }
            
            .focus\\:ring-primary:focus { box-shadow: 0 0 0 3px ${color}40 !important; }
            .focus\\:ring-secondary:focus { box-shadow: 0 0 0 3px ${color}40 !important; }
            .focus\\:ring-accent:focus { box-shadow: 0 0 0 3px ${color}40 !important; }
            
            .focus-visible\\:ring-primary:focus-visible { box-shadow: 0 0 0 3px ${color}40 !important; }
            .focus-visible\\:ring-secondary:focus-visible { box-shadow: 0 0 0 3px ${color}40 !important; }
            .focus-visible\\:ring-accent:focus-visible { box-shadow: 0 0 0 3px ${color}40 !important; }
            
            /* Apply to shadow states */
            .hover\\:shadow-primary\\/50:hover { box-shadow: 0 10px 15px -3px ${color}66, 0 4px 6px -2px ${color}33 !important; }
            .hover\\:shadow-secondary\\/50:hover { box-shadow: 0 10px 15px -3px ${color}66, 0 4px 6px -2px ${color}33 !important; }
            .hover\\:shadow-accent\\/50:hover { box-shadow: 0 10px 15px -3px ${color}66, 0 4px 6px -2px ${color}33 !important; }
            
            .hover\\:shadow-primary\\/30:hover { box-shadow: 0 10px 15px -3px ${color}4D, 0 4px 6px -2px ${color}26 !important; }
            .hover\\:shadow-secondary\\/30:hover { box-shadow: 0 10px 15px -3px ${color}4D, 0 4px 6px -2px ${color}26 !important; }
            .hover\\:shadow-accent\\/30:hover { box-shadow: 0 10px 15px -3px ${color}4D, 0 4px 6px -2px ${color}26 !important; }
            
            .hover\\:shadow-primary\\/20:hover { box-shadow: 0 10px 15px -3px ${color}33, 0 4px 6px -2px ${color}1A !important; }
            .hover\\:shadow-secondary\\/20:hover { box-shadow: 0 10px 15px -3px ${color}33, 0 4px 6px -2px ${color}1A !important; }
            .hover\\:shadow-accent\\/20:hover { box-shadow: 0 10px 15px -3px ${color}33, 0 4px 6px -2px ${color}1A !important; }
            
            .hover\\:shadow-2xl.hover\\:shadow-primary\\/50:hover { box-shadow: 0 25px 50px -12px ${color}66 !important; }
            .hover\\:shadow-2xl.hover\\:shadow-secondary\\/50:hover { box-shadow: 0 25px 50px -12px ${color}66 !important; }
            .hover\\:shadow-2xl.hover\\:shadow-accent\\/50:hover { box-shadow: 0 25px 50px -12px ${color}66 !important; }
            
            /* Apply to progress bars */
            .bg-linear-to-r.from-primary.to-secondary.h-3.rounded-full {
                background: ${color} !important;
            }
            
            .bg-linear-to-r.from-secondary.to-accent.h-3.rounded-full {
                background: ${color} !important;
            }
            
            .bg-linear-to-r.from-accent.to-primary.h-3.rounded-full {
                background: ${color} !important;
            }
            
            /* Apply to background colors with opacity */
            .bg-primary\\/20 { background-color: ${color}33 !important; }
            .bg-secondary\\/20 { background-color: ${color}33 !important; }
            .bg-accent\\/20 { background-color: ${color}33 !important; }
            
            .bg-primary\\/10 { background-color: ${color}1A !important; }
            .bg-secondary\\/10 { background-color: ${color}1A !important; }
            .bg-accent\\/10 { background-color: ${color}1A !important; }
            
            .bg-primary\\/30 { background-color: ${color}4D !important; }
            .bg-secondary\\/30 { background-color: ${color}4D !important; }
            .bg-accent\\/30 { background-color: ${color}4D !important; }
            
            /* Apply to hover states with opacity */
            .hover\\:bg-primary\\/20:hover { background-color: ${color}33 !important; }
            .hover\\:bg-secondary\\/20:hover { background-color: ${color}33 !important; }
            .hover\\:bg-accent\\/20:hover { background-color: ${color}33 !important; }
            
            /* Apply to specific elements that use these colors */
            .animate-gradient {
                background-size: 200% auto;
                animation: gradient 3s ease infinite;
            }
            
            @keyframes gradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            /* Apply to specific elements in page */
            .bg-linear-to-l.pb-8.from-primary.via-secondary.to-accent.bg-clip-text.text-transparent.bg-[length:200%_auto].animate-gradient {
                background: ${color} !important;
                background-size: 200% auto !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-r.from-primary.to-secondary.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-l.from-primary.to-secondary.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-r.from-secondary.to-accent.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-l.from-secondary.to-accent.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-r.from-accent.to-primary.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-l.from-accent.to-primary.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-r.from-primary.via-secondary.to-accent.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-l.from-primary.via-secondary.to-accent.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-r.from-secondary.to-accent.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-l.from-secondary.to-accent.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-r.from-accent.to-primary.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
            
            .bg-linear-to-l.from-accent.to-primary.bg-clip-text.text-transparent {
                background: ${color} !important;
                -webkit-background-clip: text !important;
                background-clip: text !important;
            }
        `;
        
        // Add transition effect for smooth color change
        document.documentElement.style.transition = 'color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease';
        
        // Remove transition after animation completes
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 300);
    }
    
    
    
    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', function() {
            resetSettings();
        });
    }
    
    function resetSettings() {
        // Reset to default settings
        settings = {
            theme: 'dark',
            primaryColor: '#7860F3',
            fontFamily: 'tajawal'
        };
        
        // Apply default settings
        applySettings();
        
        // Show notification
        showNotification('تم إعادة تعيين الإعدادات بنجاح', 'success');
    }
    
    
    
    function applySettings() {
        // Apply theme
        if (settings.theme === 'dark') {
            htmlElement.classList.add('dark');
        } else {
            htmlElement.classList.remove('dark');
        }
        
        // Apply font
        document.body.className = document.body.className.replace(/font-\w+/g, '');
        document.body.classList.add(`font-${settings.fontFamily}`);
        
        // Apply color
        updateThemeColor(settings.primaryColor);
        
        fontOptions.forEach(option => {
            if (option.getAttribute('data-font') === settings.fontFamily) {
                option.classList.add('active');
                option.setAttribute('aria-checked', 'true');
            } else {
                option.classList.remove('active');
                option.setAttribute('aria-checked', 'false');
            }
        });
        
        // Update color option selection
        setTimeout(() => {
            document.querySelectorAll('.color-option').forEach(opt => {
                const color = opt.getAttribute('data-color');
                
                if (color === settings.primaryColor) {
                    opt.querySelector('div:last-child').style.opacity = '1';
                } else {
                    opt.querySelector('div:last-child').style.opacity = '0';
                }
            });
        }, 100);
    }
    
    // ============================================
    
    function saveSettings() {
        localStorage.setItem('portfolioSettings', JSON.stringify(settings));
    }
    
    // ============================================
    // Scroll to Top Functionality
    // ============================================
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.remove('opacity-0', 'invisible');
                scrollToTopBtn.classList.add('opacity-100', 'visible');
            } else {
                scrollToTopBtn.classList.add('opacity-0', 'invisible');
                scrollToTopBtn.classList.remove('opacity-100', 'visible');
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // Portfolio Filter Functionality
    // ============================================
    
    portfolioFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            filterPortfolio(this);
        });
    });
    
    function filterPortfolio(filter) {
        const filterValue = filter.getAttribute('data-filter');
        
        // Update active filter
        portfolioFilters.forEach(f => {
            f.classList.remove('active');
            f.setAttribute('aria-pressed', 'false');
        });
        
        filter.classList.add('active');
        filter.setAttribute('aria-pressed', 'true');
        
        // Filter portfolio items
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                // Add animation
                item.style.animation = 'fadeIn 0.5s ease-in-out';
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // ============================================
    // Testimonials Carousel Functionality
    // ============================================
    
    let currentTestimonial = 0;
    
    function updateTestimonialCarousel() {
        if (!testimonialsCarousel) return;
        
        const testimonialWidth = window.innerWidth < 768 ? 100 : 
                                window.innerWidth < 1024 ? 50 : 33.333;
        const maxTestimonial = document.querySelectorAll('.testimonial-card').length - 
                               (window.innerWidth < 768 ? 1 : 
                                window.innerWidth < 1024 ? 2 : 3);
        
        testimonialsCarousel.style.transform = `translateX(-${currentTestimonial * testimonialWidth}%)`;
        
        // Update indicators
        carouselIndicators.forEach((indicator, index) => {
            if (index === currentTestimonial) {
                indicator.classList.add('bg-accent');
                indicator.classList.remove('bg-slate-400', 'dark:bg-slate-600');
                indicator.setAttribute('aria-selected', 'true');
            } else {
                indicator.classList.remove('bg-accent');
                indicator.classList.add('bg-slate-400', 'dark:bg-slate-600');
                indicator.setAttribute('aria-selected', 'false');
            }
        });
    }
    
    if (nextTestimonialBtn) {
        nextTestimonialBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial + 1) % carouselIndicators.length;
            updateTestimonialCarousel();
        });
    }
    
    if (prevTestimonialBtn) {
        prevTestimonialBtn.addEventListener('click', function() {
            currentTestimonial = (currentTestimonial - 1 + carouselIndicators.length) % carouselIndicators.length;
            updateTestimonialCarousel();
        });
    }
    
    // Carousel indicators
    carouselIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            currentTestimonial = index;
            updateTestimonialCarousel();
        });
    });
    
    // Auto-play carousel
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % carouselIndicators.length;
        updateTestimonialCarousel();
    }, 5000);
    
    // ============================================
    // Custom Select Functionality
    // ============================================
    
    customSelects.forEach(select => {
        const selectText = select.querySelector('.selected-text');
        const options = select.nextElementSibling.querySelectorAll('.custom-option');
        const chevron = select.querySelector('i');
        
        select.addEventListener('click', function() {
            toggleCustomSelect(this);
        });
        
        options.forEach(option => {
            option.addEventListener('click', function() {
                selectCustomOption(this, selectText, select, chevron);
            });
        });
    });
    
    function toggleCustomSelect(select) {
        // Close all other selects
        customSelects.forEach(otherSelect => {
            if (otherSelect !== select) {
                otherSelect.nextElementSibling.classList.add('hidden');
                otherSelect.querySelector('i').style.transform = 'rotate(0deg)';
                otherSelect.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Toggle current select
        const optionsContainer = select.nextElementSibling;
        const chevron = select.querySelector('i');
        
        optionsContainer.classList.toggle('hidden');
        chevron.style.transform = optionsContainer.classList.contains('hidden') ? 
                                   'rotate(0deg)' : 'rotate(180deg)';
        select.setAttribute('aria-expanded', !optionsContainer.classList.contains('hidden'));
    }
    
    function selectCustomOption(option, selectText, select, chevron) {
        const value = option.getAttribute('data-value');
        selectText.textContent = value;
        selectText.classList.remove('text-slate-500', 'dark:text-slate-400');
        selectText.classList.add('text-slate-800', 'dark:text-white');
        
        // Close select
        select.nextElementSibling.classList.add('hidden');
        chevron.style.transform = 'rotate(0deg)';
        select.setAttribute('aria-expanded', 'false');
    }
    
    // Close custom selects when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.custom-select-wrapper')) {
            customSelects.forEach(select => {
                select.nextElementSibling.classList.add('hidden');
                select.querySelector('i').style.transform = 'rotate(0deg)';
                select.setAttribute('aria-expanded', 'false');
            });
        }
    });
    
    // ============================================
    // Contact Form Functionality
    // ============================================
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(this);
        });
    }
    
    function handleContactForm(form) {
        // Collect form data
        const formData = new FormData(form);
        const formObject = {};
        
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Here you would normally send to a server
        console.log('Form data:', formObject);
        
        // Show success message
        showNotification('تم إرسال رسالتك بنجاح! سأرد عليك في أقرب وقت ممكن.', 'success');
        
        // Reset form
        form.reset();
        
        // Reset custom selects
        document.querySelectorAll('.selected-text').forEach(text => {
            text.classList.add('text-slate-500', 'dark:text-slate-400');
            text.classList.remove('text-slate-800', 'dark:text-white');
        });
        
        document.querySelectorAll('.custom-select').forEach(select => {
            const selectName = select.getAttribute('data-name');
            const selectText = select.querySelector('.selected-text');
            
            if (selectName === 'project-type') {
                selectText.textContent = 'اختر نوع المشروع';
            } else if (selectName === 'budget') {
                selectText.textContent = 'اختر الميزانية';
            }
        });
    }
    
    // ============================================
    // Smooth Scroll for Internal Links
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            smoothScrollTo(this.getAttribute('href'));
        });
    });
    
    function smoothScrollTo(targetId) {
        const targetElement = document.getElementById(targetId.substring(1));
        
        if (targetElement) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close settings sidebar if open
            if (settingsSidebar && !settingsSidebar.classList.contains('translate-x-full')) {
                closeSettingsSidebar();
            }
        }
    }
    
    // ============================================
    // Active Navigation State on Scroll
    // ============================================
    
    window.addEventListener('scroll', function() {
        updateActiveNavigation();
    });
    
    function updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('text-primary');
                    link.classList.add('text-slate-600', 'dark:text-slate-300');
                    
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.remove('text-slate-600', 'dark:text-slate-300');
                        link.classList.add('text-primary');
                    }
                });
            }
        });
    }
    
    // ============================================
    // Notification System
    // ============================================
    
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 px-6 py-4 rounded-lg shadow-lg z-50 flex items-center gap-3 transform translate-x-full transition-transform duration-300`;
        
        // Set background color based on type
        if (type === 'success') {
            notification.classList.add('bg-green-500', 'text-white');
            notification.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
        } else if (type === 'error') {
            notification.classList.add('bg-red-500', 'text-white');
            notification.innerHTML = `<i class="fa-solid fa-exclamation-circle"></i> ${message}`;
        } else {
            notification.classList.add('bg-blue-500', 'text-white');
            notification.innerHTML = `<i class="fa-solid fa-info-circle"></i> ${message}`;
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }
    
    // ============================================
    // Animation on Scroll
    // ============================================
    
    const animateElements = document.querySelectorAll('.timeline-card-left, .timeline-card-right, .skill-card');
    
    function checkAnimateElements() {
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate-fadeInUp');
            }
        });
    }
    
    // Check elements on load and scroll
    window.addEventListener('load', checkAnimateElements);
    window.addEventListener('scroll', checkAnimateElements);
    
    // ============================================
    // Initialize
    // ============================================
    
    console.log('Portfolio website initialized successfully!');
});
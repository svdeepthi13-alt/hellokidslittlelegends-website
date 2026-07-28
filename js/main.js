const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const expanded = navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', expanded);
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

const forms = document.querySelectorAll('.contact-form, .newsletter-form, .admission-form');
forms.forEach(form => {
    form.addEventListener('submit', event => {
        event.preventDefault();
        const formType = form.classList.contains('admission-form') ? 'admission' : form.classList.contains('newsletter-form') ? 'newsletter' : 'message';
        const nameField = form.querySelector('input[name="name"], input[name="newsletter-email"]');
        const friendlyName = nameField ? nameField.value.trim() : '';
        const label = formType === 'newsletter' ? 'Newsletter' : formType === 'admission' ? 'Admission' : 'Message';
        alert(`Thank you${friendlyName ? `, ${friendlyName}` : ''}! Your ${label} request has been received.`);
        form.reset();
    });
});

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => {
    el.style.animationPlayState = 'paused';
    revealObserver.observe(el);
});

const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length) {
    const statObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10) || 0;
            const suffix = el.dataset.suffix || '';
            let current = 0;
            const duration = 1500;
            const stepTime = 16;
            const step = Math.max(1, Math.floor(target / (duration / stepTime)));

            const update = () => {
                current += step;
                if (current >= target) {
                    el.textContent = `${target}${suffix}`;
                } else {
                    el.textContent = `${current}${suffix}`;
                    requestAnimationFrame(update);
                }
            };

            update();
            observer.unobserve(el);
        });
    }, { threshold: 0.3 });

    statNumbers.forEach(el => statObserver.observe(el));
}

function createAhanaWidget() {
    const widget = document.createElement('div');
    widget.className = 'ahana-widget';
    widget.innerHTML = `
        <button class="ahana-launch" type="button" aria-label="Open AHANA assistant">
            <i class="fa-solid fa-robot"></i>
            <span>Ask AHANA</span>
        </button>
        <div class="ahana-panel hidden" aria-live="polite">
            <div class="ahana-header">
                <div class="ahana-avatar">A</div>
                <div>
                    <h3>AHANA</h3>
                    <p>Montessori concierge assistant</p>
                </div>
            </div>
            <div class="ahana-messages">
                <div class="ahana-message bot">
                    <strong>Welcome to AHANA.</strong>
                    <p>Ask me about admissions, programs, fees, events, preschool hours, or contact details.</p>
                </div>
            </div>
            <div class="ahana-input-bar">
                <input class="ahana-input" type="text" placeholder="Ask about admissions, fees, or events" aria-label="Ask AHANA" />
                <button class="ahana-send" type="button">Send</button>
            </div>
        </div>
    `;

    document.body.appendChild(widget);

    const launchButton = widget.querySelector('.ahana-launch');
    const panel = widget.querySelector('.ahana-panel');
    const sendButton = widget.querySelector('.ahana-send');
    const input = widget.querySelector('.ahana-input');
    const messages = widget.querySelector('.ahana-messages');

    launchButton.addEventListener('click', () => {
        panel.classList.toggle('hidden');
    });

    function addMessage(text, type = 'bot') {
        const message = document.createElement('div');
        message.className = `ahana-message ${type}`;
        message.innerHTML = `<p>${text}</p>`;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function answerQuestion(query) {
        const text = query.toLowerCase();
        if (!text) {
            addMessage('Please type a question so I can help you.', 'bot');
            return;
        }

        const responses = [
            { keywords: ['admission', 'admissions', 'apply'], answer: 'You can apply using our online admission form and our team will contact you with personalised next steps.' },
            { keywords: ['program', 'programs', 'curriculum'], answer: 'We offer Playgroup, Nursery, LKG, UKG, and Day Care with the American Montessori Curriculum and a focus on creativity, confidence, and hands-on learning.' },
            { keywords: ['fee', 'fees', 'fee enquiry', 'fee inquiry'], answer: 'Fees are based on program and attendance. Please send a fee enquiry email to hellokidslittlelegends@gmail.com for the latest details.' },
            { keywords: ['events', 'event', 'annual day', 'sports day', 'camp'], answer: 'Our events calendar includes family mornings, celebrations, sports day, and seasonal learning experiences.' },
            { keywords: ['contact', 'phone', 'email', 'address'], answer: 'Reach us at +91 72073 11717, +91 90149 83295 or hellokidslittlelegends@gmail.com.' },
            { keywords: ['hours', 'timing', 'opening', 'schedule'], answer: 'Our preschool hours are Monday to Friday 8:30 AM to 5:30 PM and Saturday 9:00 AM to 1:00 PM.' },
            { keywords: ['visit', 'tour', 'school visit'], answer: 'Schedule a guided visit and tour of our Montessori classrooms by contacting admissions or sending an email.' },
            { keywords: ['eligibility', 'age', 'age group'], answer: 'We accept children aged 2.5 to 6 years across Playgroup, Nursery, LKG, UKG, and Day Care programs.' }
        ];

        const match = responses.find(item => item.keywords.some(keyword => text.includes(keyword)));
        if (match) {
            addMessage(match.answer, 'bot');
        } else {
            addMessage('AHANA suggests contacting hellokidslittlelegends@gmail.com for detailed assistance or visit the Admissions page for next steps.', 'bot');
        }
    }

    sendButton.addEventListener('click', () => {
        const query = input.value.trim();
        if (!query) return;
        addMessage(query, 'user');
        answerQuestion(query);
        input.value = '';
    });

    input.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            sendButton.click();
        }
    });
}

createAhanaWidget();

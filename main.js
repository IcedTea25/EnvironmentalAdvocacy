        // Scroll Reveal Animation
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // Toggle Details Function
        function toggleDetails(id) {
            const details = document.getElementById(`details-${id}`);
            const btnText = document.getElementById(`btn-text-${id}`);
            const arrow = document.getElementById(`arrow-${id}`);
            
            if (details.classList.contains('hidden')) {
                details.classList.remove('hidden');
                btnText.textContent = 'Show Less';
                arrow.style.transform = 'rotate(180deg)';
            } else {
                details.classList.add('hidden');
                btnText.textContent = 'Learn More';
                arrow.style.transform = 'rotate(0deg)';
            }
        }

        // Pledge Counter Animation
        let count = 12847;
        function takePledge() {
            const btn = document.querySelector('.pledge-btn');
            const success = document.getElementById('pledge-success');
            const counter = document.getElementById('pledge-count');
            
            btn.innerHTML = '<svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Processing...';
            
            setTimeout(() => {
                count++;
                counter.textContent = count.toLocaleString();
                btn.innerHTML = '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg> Pledge Taken!';
                btn.classList.remove('bg-green-600', 'hover:bg-green-500');
                btn.classList.add('bg-slate-600', 'cursor-default');
                success.classList.remove('hidden');
                
                // Confetti effect (simple CSS animation trigger)
                createConfetti();
            }, 1000);
        }

        function createConfetti() {
            const colors = ['#22c55e', '#3b82f6', '#a855f7', '#f59e0b'];
            for (let i = 0; i < 30; i++) {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = '50%';
                confetti.style.zIndex = '9999';
                confetti.style.pointerEvents = 'none';
                document.body.appendChild(confetti);
                
                const duration = Math.random() * 3 + 2;
                confetti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                ], {
                    duration: duration * 1000,
                    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }).onfinish = () => confetti.remove();
            }
        }

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
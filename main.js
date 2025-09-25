document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.navbar');
  
  const handleNavScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll);

  // Fetch testimonials from the API
  const fetchTestimonials = async () => {
    const testimonialContainer = document.querySelector('#testimonialCarousel .carousel-inner');
    if (testimonialContainer) {
      try {
        const res = await fetch('/api/testimonials'); // This will be created
        const testimonials = await res.json();
        testimonialContainer.innerHTML = '';
        testimonials.forEach((testimonial, index) => {
          const carouselItem = document.createElement('div');
          carouselItem.className = `carousel-item ${index === 0 ? 'active' : ''}`;
          carouselItem.innerHTML = `
            <p class="mb-0 fst-italic">"${testimonial.quote}"</p>
            <footer class="blockquote-footer text-white mt-3">${testimonial.author}</footer>
          `;
          testimonialContainer.appendChild(carouselItem);
        });
      } catch (err) {
        console.error('Error fetching testimonials:', err);
        // Keep default testimonials as fallback
        testimonialContainer.innerHTML = `
          <div class="carousel-item active">
            <p class="mb-0 fst-italic">"Rewelacyjny kontakt, pełne profesjonalizmu podejście do współpracy."</p>
            <footer class="blockquote-footer text-white mt-3">Daniel Dziubak</footer>
          </div>
        `;
      }
    }
  };

  // Fetch projects from the API
  const fetchProjects = async () => {
    const galleryContainer = document.querySelector('.tz-gallery .row');
    if (galleryContainer) {
      try {
        const res = await fetch('/api/projects');
        const projects = await res.json();
        galleryContainer.innerHTML = '';
        projects.forEach(project => {
          const galleryItem = `
            <div class="col-sm-6 col-md-4">
              <a class="lightbox" href="${project.imageUrl}">
                <img src="${project.imageUrl}" alt="${project.title}">
              </a>
            </div>
          `;
          galleryContainer.innerHTML += galleryItem;
        });
      } catch (err) {
        console.error('Error fetching projects:', err);
        galleryContainer.innerHTML = '<p class="text-center text-danger">Could not load projects.</p>';
      }
    }
  };

  // Handle contact form submission
  const contactForm = document.querySelector('#kontakt form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      const submitButton = contactForm.querySelector('button[type="submit"]');

      try {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message })
        });

        if (!res.ok) {
          throw new Error('Failed to send message');
        }

        contactForm.reset();
        alert('Message sent successfully!');
      } catch (err) {
        console.error('Error sending message:', err);
        alert('Error: ' + err.message);
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Wyślij';
      }
    });
  }

  // Price calculator
  const priceCalculatorForm = document.getElementById('price-calculator');
  const summaryElement = document.getElementById('order-summary');
  const workFee = 500;

  const calculatePrice = () => {
    let summary = 0;
    
    const serviceCheckboxes = priceCalculatorForm.querySelectorAll('input[type="checkbox"]:checked');
    let hasService = false;

    serviceCheckboxes.forEach(checkbox => {
      const value = parseFloat(checkbox.value);
      if (!isNaN(value)) {
        summary += value;
        hasService = true;
      }
    });

    if (!hasService) {
      summaryElement.innerText = `Całkowity koszt zamówienia: 0 zł`;
      return;
    }

    if (document.getElementById('pierwsze').checked) {
      summary *= 0.8;
    }
    if (document.getElementById('rabat').checked) {
      summary *= 0.8;
    }
    
    summary += workFee;

    summaryElement.innerText = `Całkowity koszt zamówienia: ${summary.toFixed(2)} zł`;
  };

  if (priceCalculatorForm) {
    priceCalculatorForm.addEventListener('change', calculatePrice);
  }

  // Initial data fetch
  fetchTestimonials();
  fetchProjects();
});
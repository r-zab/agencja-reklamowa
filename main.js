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

  const testimonials = [
    {
      quote: 'Rewelacyjny kontakt, pełne profesjonalizmu podejście do współpracy, cierpliwość oraz elastyczność w stosunku do klienta. Terminowość i fachowość, to powinno być motto przewodnie tej firmy.',
      author: " Daniel Dziubak"
    },
    {
      quote: 'Profesjonalny charakter świadczonych usług, stałe informowanie klienta o etapach realizacji powierzonego zlecenia, szybkie i w pełni satysfakcjonujące wykonanie zleconej usługi.',
      author: " Paweł Kijewski"
    },
    {
      quote: 'Współpraca z tą firmą była prawdziwą przyjemnością. Szybki kontakt, duża elastyczność i kreatywność to cechy, które czynią ją firmą godną polecenia.',
      author: " Krzysztof Kraczkowski"
    },
    {
      quote: 'Ta firma profesjonalnie i szybko zajęła się tworzeniem naszej strony internetowej. Jesteśmy pełni uznania dla ich rzetelnej i fachowej pracy.',
      author: " Halina Gembicka"
    }
  ];

  const testimonialContainer = document.querySelector('#testimonialCarousel .carousel-inner');

  if (testimonialContainer) {
    testimonials.forEach((testimonial, index) => {
      const carouselItem = document.createElement('div');
      carouselItem.className = `carousel-item ${index === 0 ? 'active' : ''}`;

      carouselItem.innerHTML = `
        <p class="mb-0 fst-italic">"${testimonial.quote}"</p>
        <footer class="blockquote-footer text-white mt-3">${testimonial.author}</footer>
      `;
      testimonialContainer.appendChild(carouselItem);
    });
  }

  const projects = [
    {
      imageUrl: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
      alt: 'Laptop na biurku'
    },
    {
      imageUrl: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
      alt: 'Projektowanie strony internetowej'
    },
    {
      imageUrl: 'https://images.pexels.com/photos/3861437/pexels-photo-3861437.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
      alt: 'Dwa monitory z kodem'
    },
    {
      imageUrl: 'https://images.pexels.com/photos/3970330/pexels-photo-3970330.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
      alt: 'Telefon i laptop'
    },
    {
      imageUrl: 'https://images.pexels.com/photos/326468/pexels-photo-326468.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
      alt: 'Osoba pisząca na klawiaturze'
    },
    {
      imageUrl: 'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
      alt: 'Biurko z tabletem graficznym'
    }
  ];

  const galleryContainer = document.querySelector('.tz-gallery .row');

  if (galleryContainer) {
    galleryContainer.innerHTML = '';
    projects.forEach(project => {
      const galleryItem = `
        <div class="col-sm-6 col-md-4">
          <a class="lightbox" href="${project.imageUrl}">
            <img src="${project.imageUrl}" alt="${project.alt}">
          </a>
        </div>
      `;
      galleryContainer.innerHTML += galleryItem;
    });
  }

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
});
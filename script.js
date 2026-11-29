function handleSubscribe(e) {
  e.preventDefault();
  document.getElementById('subscribe-msg').classList.remove('hidden');
  e.target.reset();
}

document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'svn_archive_bag';
  let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  const cartDrawer = document.getElementById('cart-drawer');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartSubtotal = document.getElementById('cart-subtotal');

  document.getElementById('open-cart-btn')?.addEventListener('click', () => cartDrawer.classList.remove('hidden'));
  document.getElementById('close-cart-btn')?.addEventListener('click', () => cartDrawer.classList.add('hidden'));
  document.getElementById('cart-backdrop')?.addEventListener('click', () => cartDrawer.classList.add('hidden'));
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.toggle('hidden');
  });

  const syncCart = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    if (!cartCount || !cartItemsContainer || !cartSubtotal) return;

    cartCount.textContent = `(${cart.length})`;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-sm text-stone-500">Your bag is currently empty.</p>';
      cartSubtotal.textContent = '$0';
      return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart.map((item, idx) => {
      total += item.price;
      return `
        <div class="flex justify-between items-center border-b border-stone-200/70 pb-4 transition-opacity duration-300">
          <div>
            <p class="text-sm font-medium">${item.name}</p>
            <p class="text-xs text-stone-500">Size: M &middot; $${item.price.toLocaleString()}</p>
          </div>
          <button data-remove-idx="${idx}" class="text-[11px] uppercase tracking-wider text-stone-400 hover:text-stone-900 transition-colors">
            Remove
          </button>
        </div>
      `;
    }).join('');

    cartSubtotal.textContent = `$${total.toLocaleString()}`;
  };

  window.addToCart = (name, price) => {
    cart.push({ name, price });
    syncCart();
    if (cartDrawer) cartDrawer.classList.remove('hidden');
  };

  window.removeFromCart = (index) => {
    cart.splice(index, 1);
    syncCart();
  };

  cartItemsContainer?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-idx]');
    if (btn) window.removeFromCart(Number(btn.dataset.removeIdx));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartDrawer && !cartDrawer.classList.contains('hidden')) {
      cartDrawer.classList.add('hidden');
    }
  });

  const filterButtons = document.querySelectorAll('#collection button');
  const productCards = document.querySelectorAll('.product-card');

  const categoryMap = {
    all: () => true,
    outerwear: (text) => text.includes('overcoat') || text.includes('coat') || text.includes('jacket'),
    tailoring: (text) => text.includes('trouser') || text.includes('shirt') || text.includes('blazer'),
    knitwear: (text) => text.includes('knit') || text.includes('cashmere') || text.includes('wool')
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.textContent.trim().toLowerCase();
      if (!categoryMap[label]) return;

      filterButtons.forEach((b) => b.classList.remove('text-stone-900', 'border-b', 'border-stone-900'));
      btn.classList.add('text-stone-900', 'border-b', 'border-stone-900');

      productCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        const matches = categoryMap[label](cardText);
        card.style.display = matches ? '' : 'none';
      });
    });
  });

  const revealTargets = document.querySelectorAll('section h1, section h2, section h3, .product-card');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((el) => observer.observe(el));

  syncCart();

  const whatsappBtn = document.getElementById("whatsappBtn");
  const phoneNumber = "2347038636477";
  const message = "Hello! I'm reaching out from your website.";

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
      const url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
});
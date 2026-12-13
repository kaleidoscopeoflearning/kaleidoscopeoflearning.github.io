(() => {
  const cart = new Map();
  const panel = document.getElementById('shop-cart');
  const count = document.getElementById('cart-count');
  const status = document.getElementById('cart-status');
  const items = document.getElementById('cart-items');
  const clear = document.getElementById('cart-clear');
  const buy = document.getElementById('cart-buy');

  function render(message) {
    const total = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
    count.textContent = total;
    status.textContent = total ? `${message} Pretend total: $${total * 10}.` : message;
    items.replaceChildren(...[...cart].map(([name, qty]) => {
      const item = document.createElement('li');
      item.textContent = `${name} × ${qty}`;
      return item;
    }));
    clear.hidden = total === 0;
    buy.disabled = total === 0;
  }
  document.querySelectorAll('[data-shirt]').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.dataset.shirt;
      cart.set(name, (cart.get(name) || 0) + 1);
      panel.open = true;
      render(`${name} added.`);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    });
  });
  clear.addEventListener('click', () => {
    cart.clear();
    panel.querySelector('summary').focus();
    render('Your pretend cart is empty.');
  });
  buy.addEventListener('click', () => {
    if (!cart.size) return;
    try {
      const key = 'kaleidoscopePretendInboxV1';
      const entries = JSON.parse(localStorage.getItem(key) || '[]');
      const itemsBought = [...cart].map(([name, qty]) => `${name} × ${qty}`);
      const quantity = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
      entries.push({
        id: String(Date.now()) + Math.random().toString(16).slice(2),
        type: 'pretend-purchase',
        createdAt: new Date().toISOString(),
        fields: [
          { label: 'Items', value: itemsBought.join(', ') },
          { label: 'Pretend total', value: `$${quantity * 10}` }
        ]
      });
      localStorage.setItem(key, JSON.stringify(entries));
    } catch (error) {
      render('This browser could not save a pretend inbox copy. No real order or payment was made.');
      return;
    }
    cart.clear();
    panel.open = true;
    render('Thank you for shopping with us! This is just a fake, no card info needed.');
  });
})();

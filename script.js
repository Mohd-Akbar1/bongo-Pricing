document.addEventListener('DOMContentLoaded', () => {
  const options = Array.from(document.querySelectorAll('.option'));
  const totalPriceEl = document.getElementById('total-price');

  const prices = { '1': 10.00, '2': 18.00, '3': 24.00 };

  // Helper to set active option by element
  function setActiveOption(optionEl) {
    options.forEach(o => o.classList.remove('active'));
    optionEl.classList.add('active');

    const r = optionEl.querySelector('.plan-radio');
    if (r) r.checked = true;

    updateTotal();
  }

  // --- new: activate the most popular option by default ---
  const popular = document.querySelector('.option-popular');
  if (popular) {
    setActiveOption(popular);
  }
  // -------------------------------------------------------

  options.forEach(optionEl => {
    optionEl.addEventListener('click', (e) => {
      setActiveOption(optionEl);
    });

    const radio = optionEl.querySelector('.plan-radio');
    if (radio) {
      radio.addEventListener('change', () => {
        if (radio.checked) setActiveOption(optionEl);
      });
    }
  });

  // Update total price based on checked radio
  function updateTotal() {
    const checked = document.querySelector('.plan-radio:checked');
    if (!checked) {
      if (totalPriceEl) totalPriceEl.textContent = `$0.00 USD`;
      return;
    }
    const value = checked.value;
    const price = prices[value] ?? 0;
    if (totalPriceEl) totalPriceEl.textContent = `$${price.toFixed(2)} USD`;
  }

  // Ensure initial total shown
  updateTotal();

  const addBtn = document.querySelector('.add-to-cart');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const checked = document.querySelector('.plan-radio:checked');
      if (!checked) {
        alert('Please select a plan first.');
        return;
      }
      const units = checked.value;
      alert(`Added ${units} unit(s) to cart`);
    });
  }
});
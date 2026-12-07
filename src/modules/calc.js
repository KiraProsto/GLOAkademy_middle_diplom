const calc = () => {
  const typeSelect = document.querySelector('#calc-type');
  const materialSelect = document.querySelector('#calc-type-material');
  const areaInput = document.querySelector('#calc-input');
  const totalInput = document.querySelector('#calc-total');

  if (!typeSelect || !materialSelect || !areaInput || !totalInput) return;

  const updateTotal = () => {
    areaInput.value = areaInput.value.replace(/[^0-9]/g, '');

    const area = Number(areaInput.value);

    if (!typeSelect.value || area <= 0) {
      totalInput.value = '';
      return;
    }

    const type = Number(typeSelect.value);
    const material = Number(materialSelect.value || '1');
    const total = area * type * material;

    totalInput.value = Number.isFinite(total)
      ? String(Number(total.toFixed(2)))
      : '';
  };

  areaInput.addEventListener('input', updateTotal);
  typeSelect.addEventListener('change', updateTotal);
  materialSelect.addEventListener('change', updateTotal);

  updateTotal();
};

export default calc;

(() => {
  const el = id => document.getElementById(id);
  const fields = ['cost','views','impressions'].map(el);
  const inr = new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR' });
  const display = n => !Number.isFinite(n) ? '—' : n > 0 && n < 0.01 ? '< ₹0.01' : inr.format(n);
  function update(){
    const [cost,views,impressions] = fields.map(field => field.validity.valid ? field.valueAsNumber : NaN);
    el('cpv').textContent = display(cost/views);
    el('cpm').textContent = display(cost/impressions*1000);
    el('note').textContent = fields.some(field => !field.validity.valid)
      ? 'Enter a non-negative cost and positive whole counts. Impressions are optional.'
      : Number.isNaN(impressions) ? 'Add impressions to calculate CPM.' : 'Based on the figures entered above.';
  }
  el('calc').addEventListener('input',update);
  el('reset-example').addEventListener('click',()=>{
    fields.forEach(field => { field.value = field.defaultValue; });
    update();
  });
  update();
})();

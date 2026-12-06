(()=>{const chart=document.querySelector('.rebuilt-multiview');if(!chart)return;const reduce=matchMedia('(prefers-reduced-motion: reduce)');let start=null;let lastTime=null;function frame(t){if(chart.dataset.inspecting==='true'){if(start!==null&&lastTime!==null)start+=t-lastTime;lastTime=t;requestAnimationFrame(frame);return}lastTime=t;if(start===null)start=t;const elapsed=(t-start)%7500;const f=reduce.matches?1:Math.min(1,Math.max(0,(elapsed-300)/2200));const q=1-Math.pow(1-f,3);chart.querySelectorAll('.mv-bar').forEach(g=>{const v=Number(g.dataset.value),height=v*3.35*q;const rect=g.querySelector('.mv-fill');rect.setAttribute('height',height);rect.setAttribute('y',478-height);g.querySelector('.mv-top').setAttribute('transform',`translate(0,${v*3.35-height})`);g.querySelector('.mv-top').style.opacity=f>0?'1':'0';g.querySelector('.mv-value').textContent=Number.isInteger(v)?Math.round(v*q):(v*q).toFixed(1)});requestAnimationFrame(frame)}requestAnimationFrame(frame)})();

// Per-bar details, shared by pointer, keyboard and touch interactions.
(() => {
  const chart = document.querySelector('.rebuilt-multiview');
  if (!chart) return;
  const methods = [...chart.children].filter(el => el.tagName.toLowerCase() === 'text' && el.getAttribute('y') === '37').map(el => el.textContent.trim());
  const tasks = [...chart.children].filter(el => el.tagName.toLowerCase() === 'text' && el.getAttribute('y') === '517').map(el => el.textContent.trim());
  const tooltip = document.createElement('div');
  tooltip.className = 'bar-detail-tooltip';
  tooltip.id = 'multiview-bar-tooltip';
  tooltip.setAttribute('role', 'tooltip');
  tooltip.hidden = true;
  const title = document.createElement('strong');
  title.className = 'bar-detail-title';
  const row = document.createElement('div');
  const swatch = document.createElement('span');
  swatch.className = 'bar-detail-swatch';
  const method = document.createElement('span');
  const value = document.createElement('b');
  row.append(swatch, method, value);
  tooltip.append(title, row);
  document.body.append(tooltip);
  let active = null;
  function position(x, y) {
    const box = tooltip.getBoundingClientRect();
    const left = Math.max(8, Math.min(x + 14, innerWidth - box.width - 8));
    const top = y + 18 + box.height < innerHeight - 8 ? y + 18 : Math.max(8, y - box.height - 14);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }
  function hide() {
    if (active) {
      active.classList.remove('bar-inspected');
      active.removeAttribute('aria-describedby');
    }
    active = null;
    tooltip.hidden = true;
    chart.dataset.inspecting = 'false';
  }
  chart.querySelectorAll('.mv-bar').forEach((bar, index) => {
    const task = tasks[Math.floor(index / methods.length)];
    const name = methods[index % methods.length];
    const percent = `${Number(bar.dataset.value)}%`;
    bar.setAttribute('tabindex', '0');
    bar.setAttribute('aria-label', `${task}, ${name}: ${percent}`);
    function show(event) {
      if (active && active !== bar) hide();
      active = bar;
      chart.dataset.inspecting = 'true';
      title.textContent = task;
      method.textContent = `${name}: `;
      value.textContent = percent;
      swatch.style.backgroundColor = bar.querySelector('.mv-fill').getAttribute('fill');
      bar.classList.add('bar-inspected');
      bar.setAttribute('aria-describedby', tooltip.id);
      tooltip.hidden = false;
      const bounds = bar.getBoundingClientRect();
      position(event.clientX ?? bounds.left + bounds.width / 2, event.clientY ?? bounds.top);
    }
    bar.addEventListener('pointerenter', show);
    bar.addEventListener('pointermove', show);
    bar.addEventListener('pointerleave', hide);
    bar.addEventListener('focus', show);
    bar.addEventListener('blur', hide);
    bar.addEventListener('click', show);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  document.addEventListener('pointerdown', event => { if (!event.target.closest('.mv-bar')) hide(); });
  window.addEventListener('scroll', hide, true);
  window.addEventListener('resize', hide);
})();

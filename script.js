// Navegação suave
(function(){
  const links = document.querySelectorAll('a[href^="#"]');
  for (const a of links){
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el){
        e.preventDefault();
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
        history.pushState(null, '', '#' + id);
      }
    });
  }
})();

// Accordion (FAQ)
(function(){
  const items = document.querySelectorAll('.acc-item');
  items.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // fechar outros (comportamento de apenas um aberto)
      items.forEach(b => b.setAttribute('aria-expanded', 'false'));
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (!expanded) btn.scrollIntoView({behavior:'smooth', block:'center'});
    });
  });
})();
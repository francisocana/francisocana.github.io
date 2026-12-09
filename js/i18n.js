/* Interruptor de idioma ES / EN.
   - El español vive en index.html (así la página se ve completa sin JavaScript).
   - Aquí solo está el inglés. Al cargar, se guarda el español original de cada elemento. */
(function () {
  'use strict';

  var EN = {
    'title': 'Francisco Ocaña · Cybersecurity Student',
    'desc': 'Portfolio of Francisco Ocaña, Cybersecurity Engineering student at UDLA, Ecuador.',
    'nav.inicio': 'home',
    'nav.formacion': 'education',
    'nav.experiencia': 'experience',
    'nav.aprendiendo': 'learning',
    'nav.habilidades': 'skills',
    'nav.contacto': 'contact',
    'hero.subtitulo': 'Cybersecurity Engineering Student · UDLA, Ecuador',
    'hero.frase': "I'm into cybersecurity, ethical hacking and AI applied to software. I'm looking for my first internship to learn in a real team.",
    'hero.boton': 'See project',
    'formacion.titulo': '> education',
    'formacion.carrera': 'Cybersecurity Engineering',
    'formacion.detalle': 'Universidad de las Américas (UDLA) · 2026 – present',
    'exp.titulo': '> experience',
    'exp.rol': 'Hands-on training in AI-assisted software development',
    'exp.meta': 'Mentorship with a senior software engineer · about 1.5 months · 2026',
    'exp.li1': 'I learned to work with spec-driven development: first you write what the software must do, then you build it.',
    'exp.li2': 'I wrote specifications and proposed layout and color ideas for the interface.',
    'exp.li3': "I made small fixes in parts of the interface that didn't fit.",
    'hb.insignia': 'Collaboration',
    'hb.caso': 'Case study of a fictional coffee shop chain',
    'hb.desc': 'Operations platform with a manager portal, an executive dashboard and shift scheduling. Stack: Next.js, React, Clerk, Vercel and Claude Code.',
    'hb.rol': 'I contributed to this project during my training. I helped write specifications, proposed layout and colors for some screens, and made small UI fixes. I saw up close how a real app is built.',
    'hb.demo': 'View the demo',
    'apr.titulo': '> learning',
    'apr.ciber.t': 'Cybersecurity and ethical hacking',
    'apr.ciber.d': "I'm getting started with TryHackMe.",
    'apr.ciber.link': 'View my TryHackMe profile',
    'apr.java.t': 'Java and AI-assisted software development',
    'apr.java.d': 'I am learning Java with the support of a senior engineer, and I see spec-driven development and Claude Code up close.',
    'hab.titulo': '> soft skills',
    'hab.apr.t': 'Active learning',
    'hab.apr.d': 'I learn on my own; in a few weeks I went from zero to writing specifications for a real app.',
    'hab.com.t': 'Effective communication',
    'hab.com.d': 'I turn ideas into clear specifications that others can build.',
    'hab.ada.t': 'Adaptability',
    'hab.ada.d': 'I adapt to new topics and to demanding schedules.',
    'hab.res.t': 'Problem solving',
    'hab.res.d': "When I can't find a solution, I look for several alternatives instead of settling on one.",
    'hab.lid.t': 'Leadership',
    'hab.lid.d': 'In the Learning and Leadership course of my degree I coordinate group projects and check that everything is in order before delivery. I am still learning.',
    'con.titulo': '> contact',
    'con.texto': "Let's talk. Reach me on LinkedIn.",
    'foot.codigo': 'Source code of this site'
  };

  var ES = {};
  var elementos = document.querySelectorAll('[data-i18n]');
  var descripcion = document.querySelector('meta[name="description"]');
  var botones = document.querySelectorAll('button[data-lang]');

  // Guardar el español original
  elementos.forEach(function (el) { ES[el.getAttribute('data-i18n')] = el.textContent; });
  ES.title = document.title;
  ES.desc = descripcion ? descripcion.getAttribute('content') : '';

  function aplicar(idioma) {
    var dic = idioma === 'en' ? EN : ES;
    elementos.forEach(function (el) {
      var clave = el.getAttribute('data-i18n');
      // textContent (nunca innerHTML): el texto no se interpreta como código
      el.textContent = dic[clave] !== undefined ? dic[clave] : ES[clave];
    });
    document.title = dic.title;
    if (descripcion) descripcion.setAttribute('content', dic.desc);
    document.documentElement.setAttribute('lang', idioma);
    botones.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === idioma ? 'true' : 'false');
    });
    try { localStorage.setItem('lang', idioma); } catch (e) { /* modo privado: no pasa nada */ }
  }

  botones.forEach(function (b) {
    b.addEventListener('click', function () { aplicar(b.getAttribute('data-lang')); });
  });

  var guardado = null;
  try { guardado = localStorage.getItem('lang'); } catch (e) { }
  if (guardado === 'en') aplicar('en');
})();

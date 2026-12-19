(function () {
  'use strict';
  const PJ = {
    tribunal: {
      t: 'Los Santos County Courthouse', lab: 'Pillbox Hill · Tribunal', prix: '36 €', badge: 'Bientôt en boutique',
      desc: "Le tribunal du comté dans l\u2019hôtel de ville de Pillbox Hill : trois circulations séparées pour le public, le personnel et les détenus, et un passage secret derrière la statue du juge.",
      list: [
        'Hall d\u2019accueil : bureau de renseignements autour de la statue de la Justice, grand escalier de marbre à double volée, mezzanine à balustrades.',
        'Grande salle d\u2019audience : voûte à arcs de noyer, cinq vitraux, box des jurés, barre à balustres ; petite salle B, greffe, affaires civiles.',
        'Étage des bureaux : procureur, substituts, avocats, salle de réunion, salle d\u2019archives à grande bibliothèque murale.',
        'Circuit des détenus : sas d\u2019arrivée, fouille, trois cellules, parloir, poste de garde, escalier jusqu\u2019à la cage de l\u2019accusé.',
        'Bureau du juge : la statue du chevalier cache un escalier de 55 marches vers un abri à porte ronde blindée (séjour, dortoir, sanitaires, garde-manger).'
      ],
      facts: [['Circulations', '3 séparées'], ['Script', 'Passage secret (offert, facultatif)'], ['Build minimum', '2802']],
      g: ['Mezzanine du hall', 'Grande salle d\u2019audience', 'Banc du juge', 'Bureau du juge', 'Bureau du procureur', 'Archives', 'Niveau des détenus', 'Porte blindée de l\u2019abri', 'Abri'],
      plans: [['tribunal/plan_rdc', 'Rez-de-chaussée'], ['tribunal/plan_e1', 'Étage des bureaux']]
    },
    lsu: {
      t: 'Los Santos Underground', lab: 'Little Seoul · Base secrète', prix: '36 €',
      desc: "Un garage de quartier sans histoire à Little Seoul… et, derrière un pan de mur, toute une base clandestine.",
      list: [
        'Garage légal en façade : Seok Auto Repair, 10 places, 2 baies de réparation, établi.',
        'Porte secrète à digicode fondue dans le mur, qui s\u2019ouvre en 4 pièces animées ; digicode caché dans un coffret électrique.',
        'Atelier caché, rideau métallique « Private Storage » et rampe en U jusqu\u2019au sous-sol.',
        'Parking clandestin façon car meet : 15 places, néons, graffitis, coin DJ, stand de snack.',
        'Sous-sol : hall de garde, 2 cellules, salle d\u2019interrogatoire, appartement de surveillance, régie, réserve.'
      ],
      facts: [['Pièces', '21'], ['Script', 'Inclus (digicode réglable)'], ['Build minimum', '2545']],
      g: ['Parking clandestin et coin DJ', 'Garage Seok Auto Repair', 'Les places du garage', 'Le parking clandestin'], plan: true
    },
    fleeca: {
      t: 'Fleeca Bank', lab: '6 agences · Banque', prix: '18 €',
      desc: "Les 6 agences Fleeca de la carte refaites à neuf : un hall lumineux côté clients et, derrière, une zone sécurisée et un coffre au sous-sol.",
      list: [
        'Hall : 3 guichets, mur d\u2019ATM, espace d\u2019attente, bureau du conseiller vitré.',
        'Zone sécurisée : couloir à badge, local sécurité avec vidéosurveillance, local technique.',
        'Sous-sol : escalier, sas, porte ronde du coffre animée, 4 chariots de billets et coffres individuels.',
        'Legion Square, Alta et Burton en version complète ; Rockford Hills, Great Ocean Highway et Route 68 en version compacte.'
      ],
      facts: [['Agences', '6'], ['Script', 'Porte du coffre synchronisée'], ['Build minimum', '2944']],
      g: ['Porte du coffre ouverte', 'Mur d\u2019ATM', 'Bureau du conseiller', 'Le hall', 'Porte ronde du coffre', 'Réserve du sous-sol'], plan: true
    },
    t247: {
      t: '24/7 Supermarket', lab: '9 magasins · Supérette', prix: '18 €',
      desc: "Un nouvel intérieur pour les 9 supérettes 24/7 de la carte, avec le bureau du gérant au sous-sol.",
      list: [
        'Surface de vente : barrières d\u2019entrée, frigos, gondoles, coin snacking, fruits et légumes, rôtissoire à hot-dogs, ATM.',
        'Comptoir-caisse fermé : 3 caisses, cigarettes, magazines, vitrine basse.',
        'Local du personnel : casiers, machine à café, fontaine à eau, porte de service.',
        'Bureau du gérant : vidéosurveillance, coffre ; au sous-sol dans 6 magasins.',
        'Affiches et enseignes avec des marques fictives dessinées par nos soins.'
      ],
      facts: [['Magasins', '9'], ['Script', 'Aucun à configurer'], ['Build minimum', '2545']],
      g: ['Entrée et barrières', 'Mur de frigos', 'Rayons et fruits', 'Comptoir-caisse', 'Coin snacking', 'Bureau du gérant'], plan: true
    },
    ltd: {
      t: 'LTD Gasoline', lab: '5 stations · Supérette', prix: '12 €',
      desc: "L\u2019intérieur des 5 supérettes LTD Gasoline entièrement refait : une salle de vente pleine et vivante, et tout l\u2019arrière du magasin pour vos scènes.",
      list: [
        'Salle de vente : gondoles pleines, murs de frigos vitrés, coin Grill & Café, caisse avec présentoir, signalétique LTD.',
        'Arrière : couloir, réserve, bureau du gérant avec écrans de vidéosurveillance, WC.',
        'Façades rafraîchies à Little Seoul, Grove Street et Richman Glen : brique blanchie, auvents, néons bleus la nuit.',
        'Little Seoul, Grove Street, Mirror Park, Richman Glen et Grapeseed.'
      ],
      facts: [['Stations', '5'], ['Façades', '3 rafraîchies'], ['Build minimum', '2060']],
      g: ['Caisse et présentoirs', 'Bureau du gérant', 'Couloir de la réserve', 'Réserve'], plan: true
    },
    ponsonbys: {
      t: 'Maison Ponsonbys', lab: '3 boutiques · Luxe', prix: '18 €',
      desc: "Les 3 boutiques Ponsonbys transformées en maison de tailleur de luxe.",
      list: [
        'Matières : travertin, parquet en point de Hongrie, lambris de noyer, laiton, lustres.',
        'Salon central, mur de vestes, atelier sur mesure, chemiserie, maroquinerie, comptoir en onyx rétroéclairé.',
        'Salon privé avec 2 cabines VIP, bureau avec coffre.',
        'Morningwood, Rockford Hills (Portola Drive) et Burton.'
      ],
      facts: [['Boutiques', '3'], ['Script', 'Aucun à configurer'], ['Build minimum', 'Aucun']],
      g: ['L\u2019entrée', 'Atelier sur mesure', 'Mur de manteaux', 'Comptoir', 'Salon privé', 'Salon central'], plan: true
    },
    suburban: {
      t: 'SubUrban Court', lab: '4 magasins · Streetwear', prix: '18 €',
      desc: "Les 4 magasins SubUrban transformés en rue couverte streetwear, avec un demi-terrain de basket au milieu.",
      list: [
        'Demi-terrain de basket peint au sol, plafond noir et néons aux 4 couleurs de la marque.',
        'Sneakers rétroéclairées, casquettes, échafaudage de vestes et hoodies, skates, jeans et joggings.',
        'Podium Drop avec mannequins et anneau néon, gradins, cabine DJ et mur d\u2019écrans.',
        'Caisse en boîtes à chaussures, cabines d\u2019essayage en tôle, réserve fermée avec coffre-fort.',
        'Chumash, Del Perro, Alta (Hawick Avenue) et Harmony.'
      ],
      facts: [['Magasins', '4'], ['Script', 'Aucun à configurer'], ['Build minimum', '2189']],
      g: ['Caisse en boîtes à chaussures', 'Cabine DJ et mur d\u2019écrans', 'Portants de vestes', 'Mur de t-shirts', 'Podium Drop'], plan: true
    },
  };

  const dlg = document.getElementById('pj');
  if (!dlg || !dlg.showModal) return;
  const q = (s) => dlg.querySelector(s);
  const img = q('[data-pj-img]'), cap = q('[data-pj-cap]'), thumbs = q('[data-pj-thumbs]');
  let opener = null;

  function vues(k, d) {
    const v = d.g.map((c, i) => ({ src: `assets/img/projets/${k}/g${i + 1}.jpg`, c }));
    if (d.plan) v.push({ src: `assets/img/projets/${k}/plan.jpg`, c: 'Plan en coupe', plan: true });
    if (d.plans) d.plans.forEach(([s, n]) => v.push({ src: s.includes('/') ? `assets/img/projets/${s}.jpg` : `assets/img/projets/pack/${s}.jpg`, c: `Plan en coupe · ${n}`, plan: true }));
    return v;
  }
  function montrer(v, b) {
    img.src = v.src; img.alt = v.c; cap.textContent = v.c;
    img.parentElement.classList.toggle('is-plan', !!v.plan);
    thumbs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-current', String(x === b)));
  }
  function ouvrir(k, from) {
    const d = PJ[k]; if (!d) return;
    opener = from;
    q('[data-pj-lab]').textContent = d.lab;
    q('[data-pj-t]').textContent = d.t;
    q('[data-pj-desc]').textContent = d.desc;
    q('[data-pj-prix]').textContent = d.prix;
    const bd = q('[data-pj-badge]'); if (bd) { bd.textContent = d.badge || ''; bd.hidden = !d.badge; }
    q('[data-pj-list]').innerHTML = d.list.map((l) => `<li>${l}</li>`).join('');
    q('[data-pj-facts]').innerHTML = d.facts.map(([a, b]) => `<div><dt class="lab">${a}</dt><dd>${b}</dd></div>`).join('');
    const vs = vues(k, d);
    thumbs.innerHTML = ''; thumbs.style.setProperty('--n', vs.length);
    vs.forEach((v) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pj__th' + (v.plan ? ' is-plan' : ''); b.setAttribute('role', 'listitem');
      b.setAttribute('aria-label', v.c);
      b.innerHTML = `<img src="${v.src}" alt="" loading="lazy">`;
      b.addEventListener('click', () => montrer(v, b));
      thumbs.append(b);
    });
    montrer(vs[0], thumbs.firstElementChild);
    document.documentElement.classList.add('pj-open');
    dlg.showModal();
    dlg.scrollTop = 0;
    q('.pj__in').scrollTop = 0;
  }
  function fermer() { dlg.close(); }
  dlg.addEventListener('close', () => { document.documentElement.classList.remove('pj-open'); opener && opener.focus({ preventScroll: true }); });
  q('[data-pj-close]').addEventListener('click', fermer);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fermer(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const bs = [...thumbs.querySelectorAll('button')], i = bs.findIndex((b) => b.getAttribute('aria-current') === 'true');
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; n && n.click();
  });
  document.querySelectorAll('[data-pj]').forEach((b) => b.addEventListener('click', () => ouvrir(b.dataset.pj, b)));
  window.anOuvrir = ouvrir;
})();

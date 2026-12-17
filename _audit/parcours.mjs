/* Parcours propres aux Maisons de Sophy : filtres gardés dans l'adresse, fiche en volet par son lien, contact prérempli. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Filtres : ?destination=mer montre les 6 maisons à la mer ; piscine en plus en montre 4. */
    await page.goto(BASE + '/maisons?destination=mer', { waitUntil: 'load' });
    await attendrePret(page);
    let n = await page.evaluate(() => document.querySelectorAll('.carte-maison:not([hidden])').length);
    if (n !== 6) R.echec('filtres', `?destination=mer montre ${n} maisons au lieu de 6`, { page: '/maisons', taille: '390×844' });
    await page.locator('button[data-option="piscine"]').click();
    await attendre(700);
    const r = await page.evaluate(() => ({ n: document.querySelectorAll('.carte-maison:not([hidden])').length, url: location.search, compte: document.querySelector('[data-compte]').textContent }));
    if (r.n !== 4 || !/piscine=1/.test(r.url) || r.compte.trim() !== '4') R.echec('filtres', `mer + piscine : ${r.n} cartes, compteur ${r.compte}, adresse ${r.url}`, { page: '/maisons', taille: '390×844' });
    /* Fiche par son lien : le volet s'ouvre sur la bonne maison, Échap le ferme. */
    await page.goto(BASE + '/maisons#villa-u-dolce', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(600);
    const f = await page.evaluate(() => ({ ouvert: document.documentElement.classList.contains('fiche-ouverte'), active: document.querySelector('.fiche.active')?.id }));
    if (!f.ouvert || f.active !== 'villa-u-dolce') R.echec('fiche', `lien #villa-u-dolce : volet ${f.ouvert ? 'ouvert' : 'fermé'} sur ${f.active}`, { page: '/maisons', taille: '390×844' });
    await page.keyboard.press('Escape');
    await attendre(600);
    if (await page.evaluate(() => document.documentElement.classList.contains('fiche-ouverte'))) R.echec('fiche', 'Échap ne ferme pas le volet', { page: '/maisons', taille: '390×844' });
    /* Contact prérempli depuis une fiche. */
    await page.goto(BASE + '/contact?sujet=location&maison=les-glaciers', { waitUntil: 'load' });
    await attendrePret(page);
    const c = await page.evaluate(() => ({ maison: document.querySelector('#f-maison')?.value, voie: document.querySelector('input[name="sujet"]:checked')?.value }));
    if (c.maison !== 'les-glaciers' || c.voie !== 'location') R.echec('contact', `prérempli : maison ${c.maison}, voie ${c.voie}`, { page: '/contact', taille: '390×844' });
    await page.goto(BASE + '/contact?sujet=proprietaire', { waitUntil: 'load' });
    await attendrePret(page);
    const p = await page.evaluate(() => ({ bloc: !document.querySelector('[data-voie="proprietaire"]').hidden, voie: document.querySelector('input[name="sujet"]:checked')?.value }));
    if (!p.bloc || p.voie !== 'proprietaire') R.echec('contact', 'voie propriétaire non préremplie', { page: '/contact', taille: '390×844' });
  } finally { await ctx.close(); }
}

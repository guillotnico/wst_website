# We Spot Turtles! — Site web

Site vitrine premium du projet de science participative **We Spot Turtles!** : observation
des tortues marines par le grand public (application mobile iOS & Android), au service
des organismes de protection.

## Concept — « La Descente »

Le site est construit comme une plongée : on démarre à la surface du lagon (héros clair),
chaque section fait descendre plus profond (constat → observations → fonctionnement →
données dans les abysses), puis on remonte sur la plage, de nuit, pour l'émergence et
l'appel au téléchargement. Un profondimètre suit la progression du scroll et le header
« s'immerge » (passe en sombre) dès qu'on quitte la surface.

## Structure

```
index.html          Page principale (français)
en/index.html       Version anglaise (hreflang)
css/styles.css      Design system complet (tokens, sections, responsive, reduced-motion)
js/main.js          Interactions : menu mobile, révélations au scroll, profondimètre, header immergé
assets/             og-image.png (1200×630), apple-touch-icon.png
favicon.svg         Favicon vectoriel
sitemap.xml         Sitemap avec alternates hreflang fr/en
robots.txt          Directives robots + sitemap
site.webmanifest    Manifest
```

Site 100 % statique, sans dépendance ni build : il suffit de servir le dossier
(Netlify, Vercel, GitHub Pages, nginx…). Seule ressource externe : Google Fonts
(Fraunces + Outfit).

## Accessibilité

- Audit **axe-core (WCAG 2.1 AA + best practices) : 0 violation** sur les deux pages.
- Contrastes vérifiés ≥ 4,5:1 sur chaque palier de couleur.
- Skip-link, landmarks sémantiques, hiérarchie de titres, focus visible partout,
  navigation clavier complète (menu mobile avec `aria-expanded`, fermeture via Échap).
- `prefers-reduced-motion` respecté (animations désactivées, contenu visible sans JS).
- Marquee et illustrations décoratives en `aria-hidden` avec alternatives textuelles.

## SEO

- Balises title/description optimisées, canonical, hreflang fr/en + x-default.
- Open Graph + Twitter Cards avec image dédiée (`assets/og-image.png`).
- Données structurées JSON-LD : `Organization`, `WebSite`, `MobileApplication`, `FAQPage`.
- `sitemap.xml`, `robots.txt`, HTML sémantique, images SVG inline (zéro poids réseau).

## À faire avant la mise en ligne

- Vérifier le domaine canonique (actuellement `https://www.wespotturtles.org/`).
- Ajouter les logos officiels des partenaires (Air Tahiti, Te mana o te moana) avec
  leur autorisation — les cartes partenaires sont prêtes à les recevoir.
- Ajouter pages mentions légales / politique de confidentialité si nécessaire.
- Remplacer l'illustration du téléphone par de vraies captures d'écran de l'app.

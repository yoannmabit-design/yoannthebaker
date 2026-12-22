# yoannthebaker — boutique en ligne

Ce que voient les clients. Interface en anglais.

## Règles critiques (communes aux dépôts de la boulangerie)

- Quatre dépôts partagent le même projet Firebase `bakertools-ae124`, région `asia-southeast1` : `yoannthebaker` (boutique), `Bakertool` (admin), `Bakerytools` (ERP), `bakery-functions` (fonctions Cloud). Toute modification de la base peut toucher les autres.
- Vérifier le dépôt et le nom du fichier avant d'enregistrer.
- Avant d'écrire dans Firestore : relire le document et conserver les champs que la page ne gère pas.
- Un produit s'identifie par son code (`BUT-CRO`, `PAI-BAG`), jamais par son nom.
- Ne jamais lancer `firebase deploy` sans `--only`. Les règles Firestore et Storage se publient à la main dans la console Firebase.
- Aucune clé secrète ni donnée client dans ce dépôt : il est public.
- Signaler un problème de structure avant de le contourner.

## Propre à ce dépôt

- Une modification envoyée sur `main` est visible par les clients : la vérifier avant.
- Firebase modulaire 10.12.0.
- Le prix se calcule uniquement dans `promo.js`. Le tarif de groupe et le code promo ne se cumulent pas ; la remise ne porte jamais sur la livraison.
- `promo.js`, `abo.js` et `qr.js` existent aussi dans `Bakertool` : toute modification se fait dans les deux dépôts. `promo.js` a aussi une copie dans `Bakerytools`.
- Après une modification de `promo.js`, augmenter le `?v=` de ses imports. Après une modification d'un fichier mis en cache, augmenter `VERSION` dans `sw.js`.
- `marche.html` est le menu du stand (QR code et NFC), réglé depuis `boutique-admin.html` dans `Bakertool`.
- Ton des textes : honnête, personnel, à la première personne du singulier.

## Style de code

- HTML et JavaScript simples : pas de framework, de TypeScript ni de bundler.
- Code lisible et modifiable par Yoann seul, avec des commentaires qui expliquent le pourquoi.
- Livrer des fichiers complets, une modification testable à la fois.
- Répondre en français.

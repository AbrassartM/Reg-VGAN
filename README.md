# RegVGAN — page statique

## Ouvrir la page

1. Dézipper TOUTE l'archive.
2. Ouvrir `RegVGAN/index.html` dans le navigateur (pas directement depuis l'archive).
3. Les 19 audios déjà fournis sont dans « Comparison with other zero-shot systems ».

Pour GitHub Pages, copier le contenu du dossier RegVGAN (index.html, style.css, assets/) dans la racine du dépôt.

## Les fichiers audio

Toutes les balises audio sont directement dans index.html. Aucun fichier JavaScript de configuration. Déposer les audios dans ces dossiers avec le nom indiqué.

### Baselines — DÉJÀ REMPLI

```
assets/audio/baselines/example_01/
    ezvc.wav
    seedvc.wav
    genvc.wav
    knnvc.wav
    fvg.wav
```

Même structure pour example_02, example_03, example_04. Les fichiers d'origine ont été renommés dans cette copie, sans modification de leur contenu. Il manque uniquement **assets/audio/baselines/example_02/knnvc.wav**. Il doit correspondre à la source LibriTTS 32 F u89 et à la référence cible VCTK p254 male 22. L'étiquette Fast-VGAN ne présume pas du checkpoint.

### Comparaison Reg / NoReg — à remplir

```
assets/audio/zero_shot/example_01/
    source.wav
    target.wav
    fvg_noreg.wav
    fvg_reg.wav
```

Même structure pour les exemples 02, 03, 04.

### Interpolation classique — à remplir

```
assets/audio/interpolation/example_01/
    source.wav
    speaker_a.wav
    speaker_b.wav
    noreg/
        t0p00.wav
        t0p20.wav
        t0p50.wav
        t0p80.wav
        t1p00.wav
    reg/
        t0p00.wav
        t0p20.wav
        t0p50.wav
        t0p80.wav
        t1p00.wav
```

Même structure pour example_02.

### One-shot — à remplir

Même organisation dans assets/audio/one_shot/example_01/ et example_02/, avec les coefficients réellement générés par le script one-shot (0, 0.25, 0.50, 0.75, 1) :

```
noreg/ et reg/
    t0p00.wav
    t0p25.wav
    t0p50.wav
    t0p75.wav
    t1p00.wav
```

Les références speaker_a.wav et speaker_b.wav sont les audios utilisés pour l'enrôlement one-shot. Les autres lecteurs ne sont pas encore associés à des fichiers présents : ils fonctionneront après dépôt des bons audios.

### Changer un chemin

Si tu veux garder un autre nom, change simplement l'attribut src dans index.html. Aucun autre fichier à modifier.

```html
<audio controls preload="none" src="assets/audio/baselines/example_01/ezvc.wav"></audio>
```

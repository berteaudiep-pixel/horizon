// Contenu des fiches. Une entrée de "p" = une carte = une demi-page paysage.
const SHEETS=[
{id:'metallurgie',n:1,t:'Métallurgie aéro',g:'Matériaux et aéro',p:[
['Les traitements thermiques',`
<p class="key">En aéro, on choisit un alliage pour son rapport résistance / masse <i>(strength-to-weight ratio)</i>, sa tenue en fatigue et à la corrosion. Le traitement thermique <i>(heat treatment)</i> fait une grande partie du résultat.</p>
<table><tr><th>Français</th><th>English</th><th>Effet</th></tr>
<tr><td>Recuit</td><td>Annealing</td><td>Adoucit, homogénéise</td></tr>
<tr><td>Trempe</td><td>Quenching</td><td>Refroidit vite ; acier → martensite dure et fragile</td></tr>
<tr><td>Revenu</td><td>Tempering</td><td>Après trempe : moins fragile, plus tenace</td></tr>
<tr><td>Mise en solution</td><td>Solution treatment</td><td>Dissout les éléments d’alliage</td></tr>
<tr><td>Vieillissement</td><td>Ageing</td><td>Précipités fins → résistance ↑</td></tr>
<tr><td>Détensionnement</td><td>Stress relieving</td><td>Enlève les contraintes résiduelles</td></tr>
<tr><td>Dégazage</td><td>Baking</td><td>Chasse l’hydrogène après un dépôt</td></tr></table>
<p><b>Durcissement structural</b> <i>(precipitation hardening)</i> = mise en solution → trempe → vieillissement. Base des Al 2xxx/7xxx, des inox PH et de l’Inconel 718.</p>`],
['Aluminium et titane',`
<table><tr><th>Alliage</th><th>À retenir</th></tr>
<tr><td>2024-T3 (Al-Cu)</td><td>Bonne tenue en fatigue → fuselage. Corrosion moyenne, souvent plaqué</td></tr>
<tr><td>7075 (Al-Zn)</td><td>Très résistant → longerons, ferrures. Sensible à la corrosion sous contrainte <i>(SCC)</i></td></tr>
<tr><td>Ti-6Al-4V (α+β)</td><td>Densité 4,43. Rm ≈ 900–1 000 MPa recuit. Transus β ≈ 995 °C</td></tr>
<tr><td>Ti-10-2-3, Ti-5553</td><td>Quasi-β, très résistants → trains d’atterrissage</td></tr></table>
<p><b>Lire l’état</b> <i>(temper)</i> : T3 = vieilli naturellement · T6 = pic de dureté · T73 = survieilli, un peu moins résistant mais bien moins sensible à la SCC · Tx51 = détensionné par traction.</p>
<p class="trap"><b>Pièges titane.</b> Couche α <i>(alpha case)</i> : couche dure et fragile créée par l’oxygène à chaud. On l’enlève par usinage ou décapage chimique. Attention aussi à l’hydrogène.</p>`],
['Aciers, superalliages, essais',`
<table><tr><th>Famille</th><th>Exemples</th><th>Usage</th></tr>
<tr><td>Aciers très haute résistance</td><td>300M, 4340</td><td>Trains, axes, vérins ; sensibles à l’hydrogène</td></tr>
<tr><td>Inox PH</td><td>15-5PH, 17-4PH</td><td>Pièces d’actionneurs. H1025 = vieilli à 1 025 °F (≈ 552 °C)</td></tr>
<tr><td>Base nickel</td><td>Inconel 718</td><td>Moteur, fixations chaudes ; durci par γ″</td></tr>
<tr><td>Base fer</td><td>A286</td><td>Fixations jusqu’à ≈ 650 °C, amagnétique</td></tr></table>
<p class="trap"><b>Fragilisation par l’hydrogène</b> <i>(hydrogen embrittlement)</i> : après décapage ou cadmiage, la pièce peut casser plus tard sous charge. Parade : étuvage rapide, typiquement ≈ 190 °C pendant plusieurs heures.</p>
<p><b>Essais.</b> Traction : Rm <i>(UTS)</i>, Rp0,2 <i>(yield)</i>, A %. Dureté HRC, HB, HV. Charpy = énergie absorbée. Certificat 3.1 : composition, propriétés, n° de coulée <i>(heat number)</i>.</p>`]],
q:[['Les 3 étapes du durcissement structural ?','Mise en solution → trempe → vieillissement.'],['Pourquoi 7075-T73 plutôt que T6 sur une ferrure exposée ?','Survieilli : bien moins sensible à la corrosion sous contrainte, pour un peu moins de résistance.'],['Que veut dire « 15-5PH H1025 » ?','Inox à durcissement structural, vieilli à 1 025 °F, soit ≈ 552 °C.'],['La couche α, c’est quoi ?','Une couche riche en oxygène, dure et fragile, sur le titane chauffé. On l’enlève par usinage ou décapage.'],['Pourquoi étuver un 300M après cadmiage ?','Pour chasser l’hydrogène et éviter une rupture différée.']]},
{id:'fatigue',n:2,t:'Fatigue et rupture',g:'Matériaux et aéro',p:[
['Cycles et courbe S-N',`
<p class="key">Une fissure s’amorce <i>(initiation)</i>, se propage à chaque cycle <i>(crack growth)</i>, puis la pièce casse d’un coup à la taille critique.</p>
<p class="f">σa = (σmax − σmin) / 2 &nbsp; σm = (σmax + σmin) / 2 &nbsp; R = σmin / σmax</p>
<p>R = −1 : alterné symétrique. R = 0 : répété. R = 0,1 : courant en essai.</p>
<p><b>HCF</b> (grand nombre de cycles) : contraintes élastiques, vibrations. <b>LCF</b> (peu de cycles, &lt; 10⁴) : plasticité locale, décollage-atterrissage.</p>
<p><b>Courbe S-N</b> (Wöhler) : contrainte en fonction du nombre de cycles à rupture. Les aciers ont souvent un plateau, la limite d’endurance <i>(fatigue limit)</i>. L’aluminium n’en a pas : on donne une résistance à N cycles.</p>
<p><b>Goodman</b> : une contrainte moyenne de traction réduit la durée de vie. <b>Miner</b> : D = Σ nᵢ/Nᵢ, rupture prévue à D = 1.</p>`],
['Ce qui fait chuter la fatigue',`
<table><tr><th>Facteur</th><th>Parade</th></tr>
<tr><td>Trous, congés, filets <i>(stress concentration, Kt)</i></td><td>Grands rayons, filets roulés, expansion à froid</td></tr>
<tr><td>Rugosité <i>(surface finish)</i></td><td>Polissage, pas de trace d’outil</td></tr>
<tr><td>Contraintes résiduelles de traction</td><td>Grenaillage <i>(shot peening)</i> → compression</td></tr>
<tr><td>Piqûres de corrosion <i>(pitting)</i></td><td>Protection de surface</td></tr>
<tr><td>Fretting (micro-glissements)</td><td>Revêtement, ajustement, lubrifiant sec</td></tr>
<tr><td>Inclusions, couche α</td><td>Matière contrôlée, CND</td></tr></table>
<p><b>Lire une cassure.</b> Lignes d’arrêt <i>(beach marks)</i> à l’œil et stries <i>(striations)</i> au microscope = fatigue. Cupules <i>(dimples)</i> = ductile. Facettes brillantes = fragile. Intergranulaire = souvent hydrogène ou SCC.</p>`],
['Ténacité, Paris, conception',`
<p class="f">K = Y · σ · √(π·a) &nbsp;&nbsp; rupture si K ≥ K_IC</p>
<p><b>K_IC</b> <i>(fracture toughness)</i> = résistance à la propagation brutale. Ordres de grandeur en MPa·√m : Al 7075-T6 ≈ 25–30, Ti-6Al-4V ≈ 55–75.</p>
<p class="f">da/dN = C · (ΔK)^m &nbsp;&nbsp; loi de Paris, m ≈ 2–4</p>
<p>Elle donne la vitesse de fissuration. En l’intégrant du plus petit défaut détectable à la taille critique, on obtient l’intervalle d’inspection. Sous le seuil ΔKth, la fissure n’avance pas.</p>
<table><tr><th>Approche</th><th>Principe</th></tr>
<tr><td>Safe-life</td><td>Remplacée avant une durée calculée (ex. trains)</td></tr>
<tr><td>Fail-safe</td><td>Un autre chemin d’effort prend le relais</td></tr>
<tr><td>Damage tolerance</td><td>On suppose une fissure et on prouve qu’on la verra à temps</td></tr></table>`]],
q:[['R pour un chargement alterné symétrique ?','R = −1.'],['L’aluminium a-t-il une vraie limite d’endurance ?','Non. Sa courbe S-N continue de descendre, donc on donne une résistance à N cycles.'],['Écris la loi de Paris. À quoi sert-elle ?','da/dN = C·(ΔK)^m. À calculer la durée de propagation, donc l’intervalle d’inspection.'],['Safe-life ou damage tolerance : la différence ?','Safe-life : on remplace avant une durée fixée. Damage tolerance : fissure supposée, détectée avant d’être critique.'],['Deux indices de fatigue sur une cassure ?','Lignes d’arrêt à l’œil, stries au microscope électronique.']]},
{id:'procedes',n:3,t:'Procédés et contrôles',g:'Matériaux et aéro',p:[
['Procédés spéciaux et mise en forme',`
<p class="key"><b>Procédé spécial</b> <i>(special process)</i> : son résultat ne peut pas être vérifié entièrement sur la pièce finie. Exemples : traitement thermique, traitement de surface, soudage, CND, grenaillage. Il doit donc être qualifié et maîtrisé.</p>
<p><b>Forgeage</b> <i>(forging)</i> : le fibrage <i>(grain flow)</i> suit la forme → meilleure fatigue.</p>
<p><b>Usinage</b> <i>(machining)</i> : surveiller bavures et brûlures de rectification <i>(grinding burns)</i>, vues par attaque Nital.</p>
<p><b>Roulage des filets</b> <i>(thread rolling)</i> après traitement thermique : fibres continues et compression en fond de filet → fatigue ↑.</p>
<p><b>Fabrication additive</b> : porosités et anisotropie à maîtriser, souvent avec compression à chaud <i>(HIP)</i>.</p>
<p><b>Chez un fournisseur, vérifie :</b> qualification, procédure figée <i>(frozen process)</i>, accréditation NADCAP, fours étalonnés (AMS 2750), traçabilité des lots.</p>`],
['Traitements de surface',`
<table><tr><th>Procédé</th><th>Sur</th><th>But</th></tr>
<tr><td>Anodisation <i>(anodizing)</i></td><td>Al</td><td>Anticorrosion, accroche peinture. Le TSA remplace le chrome VI</td></tr>
<tr><td>Conversion chimique</td><td>Al</td><td>Couche fine, reste conductrice</td></tr>
<tr><td>Passivation</td><td>Inox</td><td>Enlève le fer libre (AMS 2700)</td></tr>
<tr><td>Cadmium, zinc-nickel</td><td>Acier</td><td>Protection sacrificielle → étuvage après</td></tr>
<tr><td>Chrome dur, HVOF</td><td>Tiges de vérins</td><td>Résistance à l’usure</td></tr>
<tr><td>Grenaillage</td><td>Tous</td><td>Compression en surface → fatigue ↑</td></tr></table>
<p><b>Intensité Almen</b> : énergie du grenaillage, mesurée sur une plaquette témoin qui se cintre. <b>Taux de recouvrement</b> <i>(coverage)</i> : 100 à 200 %.</p>
<p class="key"><b>Pour ton poste, actionneurs :</b> le revêtement et la rugosité de la tige conditionnent la durée de vie des joints.</p>`],
['Contrôles non destructifs (CND / NDT)',`
<table><tr><th>Méthode</th><th>Détecte</th><th>Limite</th></tr>
<tr><td>Ressuage (PT)</td><td>Fissures débouchantes</td><td>Rien en interne</td></tr>
<tr><td>Magnétoscopie (MT)</td><td>Surface et juste dessous</td><td>Ferromagnétique : ni Al, ni Ti</td></tr>
<tr><td>Ultrasons (UT)</td><td>Défauts internes</td><td>Orientation, couplant</td></tr>
<tr><td>Radio, tomo (RT, CT)</td><td>Porosités, soudures</td><td>Fissures fines mal orientées</td></tr>
<tr><td>Courants de Foucault (ET)</td><td>Fissures de surface, conductivité</td><td>Conducteurs, faible profondeur</td></tr></table>
<p><b>Indication ≠ défaut.</b> Une indication est interprétée, puis acceptée ou rejetée selon des critères.</p>
<p><b>EN 4179 / NAS 410</b> : niveaux 1, 2, 3. Le niveau 3 valide les procédures et qualifie les autres.</p>
<p class="key"><b>Lien Safran.AI :</b> une radio ou une photo de pièce est une image. L’IA signale les zones suspectes et aide le contrôleur.</p>`]],
q:[['Pourquoi le traitement thermique est-il un procédé spécial ?','On ne peut pas vérifier ses effets à cœur sans détruire la pièce.'],['Fissure de surface sur Ti-6Al-4V : quelle méthode ?','Ressuage ou courants de Foucault. Pas la magnétoscopie : le titane n’est pas ferromagnétique.'],['À quoi sert l’intensité Almen ?','À mesurer l’énergie du grenaillage avec une plaquette témoin.'],['Que révèle une attaque Nital après rectification ?','Les brûlures de rectification.'],['Indication et défaut : la différence ?','L’indication est un signal à interpréter. Le défaut dépasse les critères d’acceptation.']]},
{id:'normes',n:4,t:'Normes qualité aéro',g:'Matériaux et aéro',p:[
['Le système qualité : IA9100',`
<p class="key"><b>Nouveau :</b> l’IA9100:2026, publiée le 18 décembre 2026, remplace les versions EN 9100, AS9100 et JISQ 9100 par un texte mondial unique. Les certificats actuels restent valables. Le plan de transition est attendu en 2027.</p>
<p>Tu entendras donc encore « EN 9100 » chez les fournisseurs. Principe : ISO 9001 + exigences aéro (risques, configuration, pièces contrefaites, facteurs humains…).</p>
<table><tr><th>Norme</th><th>Sujet</th></tr>
<tr><td>9102</td><td>Premier article <i>(First Article Inspection, FAI)</i></td></tr>
<tr><td>9103</td><td>Caractéristiques clés <i>(key characteristics)</i></td></tr>
<tr><td>9145</td><td>APQP / PPAP</td></tr>
<tr><td>9146</td><td>Corps étrangers <i>(FOD)</i></td></tr>
<tr><td>AS13100</td><td>Exigences communes des motoristes</td></tr></table>
<p><b>NADCAP</b> accrédite les procédés spéciaux : traitement thermique, CND, soudage, chimie…</p>`],
['FAI, APQP et PPAP',`
<p><b>FAI</b> : prouver, sur une pièce issue du procédé de série, que tout le plan est respecté.</p>
<table><tr><th>Form</th><th>Contenu</th></tr>
<tr><td>1</td><td>Identification de la pièce</td></tr>
<tr><td>2</td><td>Matière, procédés spéciaux, essais</td></tr>
<tr><td>3</td><td>Chaque cote numérotée <i>(ballooned drawing)</i>, avec la valeur mesurée</td></tr></table>
<p><b>À refaire</b> si changement de plan, de procédé, d’outillage, de site ou de sous-traitant, ou après 2 ans sans production. Partiel <i>(delta FAI)</i> si le changement est limité.</p>
<p><b>APQP</b> = planifier la qualité en 5 phases. <b>PPAP</b> = le dossier qui prouve que le procédé est prêt : synoptique, PFMEA (AMDEC), plan de surveillance <i>(control plan)</i>, MSA, capabilité, FAI.</p>
<p class="f">Cpk = min(USL − μ ; μ − LSL) / 3σ &nbsp; cible ≥ 1,33</p>
<p><b>MSA</b> (le moyen de mesure est-il fiable ?) : R&amp;R &lt; 10 % bon, &gt; 30 % refusé.</p>`],
['Non-conformités et 8D',`
<p><b>Non-conformité</b> <i>(NCR)</i> : isoler, puis décider : rebut, retouche, réparation ou dérogation <i>(concession)</i> acceptée par le client.</p>
<table><tr><th>8D</th><th>Étape</th></tr>
<tr><td>D1–D2</td><td>Équipe, description du problème</td></tr>
<tr><td>D3</td><td>Confinement immédiat <i>(containment)</i></td></tr>
<tr><td>D4</td><td>Cause racine <i>(root cause)</i> : 5 pourquoi, Ishikawa</td></tr>
<tr><td>D5–D6</td><td>Actions correctives : choisir, appliquer, vérifier</td></tr>
<tr><td>D7</td><td>Empêcher le retour : mettre à jour PFMEA et plan de surveillance</td></tr>
<tr><td>D8</td><td>Clôture</td></tr></table>
<p><b>Indicateurs fournisseurs</b> : ppm (pièces mauvaises par million), OTD <i>(on-time delivery)</i>, 8D en retard, résultats d’audit.</p>
<p><b>Audits</b> : système, procédé ou produit. Écarts majeurs ou mineurs → plan d’actions.</p>`]],
q:[['Que contient le Form 3 d’un FAI ?','Toutes les caractéristiques du plan, numérotées, avec l’exigence et la valeur mesurée.'],['Le fournisseur change de sous-traitant d’anodisation. FAI ?','Oui, au moins partiel : la source d’un procédé spécial change.'],['Cpk : μ = 10,02 ; σ = 0,01 ; tolérance 10,00 ± 0,05 ?','min(0,03 ; 0,07) / 0,03 = 1,0. Insuffisant, le procédé est décentré.'],['D3 et D5 : la différence ?','D3 protège le client tout de suite. D5 choisit l’action qui traite la cause racine.'],['Quelle norme remplace l’EN 9100 ?','L’IA9100:2026, publiée le 18 décembre 2026. Transition attendue à partir de 2027.']]},
{id:'ia-bases',n:5,t:'IA : les bases et la vision',g:'IA',p:[
['Comment une machine apprend',`
<p class="key"><b>Machine learning</b> : au lieu d’écrire les règles, on montre des exemples et le programme ajuste ses réglages <i>(weights)</i> pour se tromper de moins en moins.</p>
<table><tr><th>Terme</th><th>En clair</th></tr>
<tr><td>Label (étiquette)</td><td>La bonne réponse associée à un exemple</td></tr>
<tr><td>Loss (perte)</td><td>Le score d’erreur à réduire</td></tr>
<tr><td>Gradient descent</td><td>Corriger les réglages petit pas par petit pas, dans le sens qui réduit l’erreur</td></tr>
<tr><td>Learning rate</td><td>La taille du pas</td></tr>
<tr><td>Epoch</td><td>Un passage complet sur les exemples</td></tr></table>
<p><b>3 paquets de données.</b> Train : apprendre. Validation : régler. Test : juger une seule fois, à la fin.</p>
<p class="trap"><b>Surapprentissage</b> <i>(overfitting)</i> : très bon sur le train, mauvais ailleurs. Le modèle a appris par cœur. Parades : plus de données, augmentation, modèle plus simple, arrêt plus tôt.</p>`],
['Réseaux de neurones et images',`
<p><b>Réseau de neurones</b> : des couches de calculs simples. Chaque couche repère des motifs plus complexes que la précédente.</p>
<p><b>CNN</b> <i>(convolutional neural network)</i> : de petits filtres glissent sur l’image. Bords → textures → formes.</p>
<table><tr><th>Tâche</th><th>Réponse du modèle</th></tr>
<tr><td>Classification</td><td>« Cette pièce a un défaut »</td></tr>
<tr><td>Détection</td><td>Un cadre autour du défaut</td></tr>
<tr><td>Segmentation</td><td>Le contour, pixel par pixel</td></tr>
<tr><td>Détection d’anomalie</td><td>« C’est différent des pièces bonnes »</td></tr></table>
<p><b>Transfer learning</b> : partir d’un modèle déjà entraîné et l’adapter avec peu d’images. Très utile quand les défauts sont rares.</p>
<p><b>Augmentation</b> : tourner, éclaircir, recadrer les images pour en créer des variantes.</p>`],
['Juger un modèle de contrôle',`
<table><tr><th></th><th>Modèle : défaut</th><th>Modèle : bon</th></tr>
<tr><td>Vrai défaut</td><td>Vrai positif</td><td><b>Faux négatif</b> : défaut raté</td></tr>
<tr><td>Pièce bonne</td><td>Faux positif : fausse alerte</td><td>Vrai négatif</td></tr></table>
<p class="f">Rappel (recall) = VP / (VP + FN) &nbsp; Précision = VP / (VP + FP)</p>
<p><b>Exemple.</b> 1 000 pièces, 20 défauts. Le modèle en trouve 18 et lance 30 fausses alertes. Rappel = 18/20 = 90 %. Précision = 18/48 = 37,5 %.</p>
<p class="trap"><b>Piège.</b> Un modèle qui répond toujours « bon » a 98 % de bonnes réponses ici, et rate les 20 défauts. En aéro, regarde d’abord le rappel.</p>
<p><b>Lien métier.</b> C’est le même raisonnement qu’en CND : probabilité de détection <i>(POD)</i>, critères d’acceptation, qualification de la méthode.</p>`]],
q:[['À quoi sert le jeu de test ?','À juger le modèle une seule fois, sur des données jamais vues.'],['Comment repérer un surapprentissage ?','Très bon sur le train, nettement moins bon en validation.'],['20 défauts, 18 trouvés, 30 fausses alertes : rappel et précision ?','Rappel 18/20 = 90 %. Précision 18/48 = 37,5 %.'],['Détection ou segmentation ?','Détection : un cadre. Segmentation : le contour au pixel près.'],['Pourquoi le transfer learning en contrôle industriel ?','Les images de défauts sont rares : on part d’un modèle déjà entraîné.']]},
{id:'ia-llm',n:6,t:'IA générative et LLM',g:'IA',p:[
['Comment marche un LLM',`
<p class="key"><b>LLM</b> <i>(large language model)</i> : un modèle entraîné à prédire la suite d’un texte, morceau par morceau.</p>
<table><tr><th>Terme</th><th>En clair</th></tr>
<tr><td>Token</td><td>Morceau de mot, l’unité lue et écrite</td></tr>
<tr><td>Embedding</td><td>Liste de nombres qui représente le sens. Sens proches → nombres proches</td></tr>
<tr><td>Transformer</td><td>L’architecture de presque tous les LLM</td></tr>
<tr><td>Attention</td><td>Le mécanisme qui pèse quels mots comptent pour comprendre celui-ci</td></tr>
<tr><td>Context window</td><td>Tout ce que le modèle peut lire à la fois</td></tr>
<tr><td>Température</td><td>Basse = réponses stables. Haute = plus variées</td></tr></table>
<p><b>Entraînement.</b> 1) Pré-entraînement sur énormément de textes. 2) Fine-tuning : spécialisation sur des exemples. 3) RLHF : ajustement avec des préférences humaines.</p>`],
['Prompt, RAG ou fine-tuning ?',`
<table><tr><th>Besoin</th><th>Solution</th></tr>
<tr><td>Mieux cadrer la réponse</td><td><b>Prompt</b> : contexte, tâche, format, exemples</td></tr>
<tr><td>Répondre à partir de tes documents</td><td><b>RAG</b></td></tr>
<tr><td>Un style ou un format très régulier</td><td><b>Fine-tuning</b></td></tr>
<tr><td>Agir : chercher, calculer, écrire un fichier</td><td><b>Agent</b> avec des outils</td></tr></table>
<p><b>RAG</b> <i>(retrieval-augmented generation)</i>, 4 étapes : découper les documents → les transformer en embeddings → retrouver les passages proches de la question → répondre avec ces passages.</p>
<p><b>Zero-shot</b> : aucun exemple donné. <b>Few-shot</b> : quelques exemples dans le prompt.</p>
<p class="key"><b>Exemple qualité fournisseurs.</b> Un RAG sur tes procédures répond « quand refaire un FAI ? » et cite le paragraphe. Toi, tu vérifies le paragraphe.</p>`],
['Fiabilité, éthique, examen NVIDIA',`
<p class="trap"><b>Hallucination</b> : réponse fausse dite avec assurance. Parades : demander les sources, fournir les documents, vérifier.</p>
<p><b>À surveiller.</b> Biais des données, données personnelles, confidentialité. Jamais de document Safran dans un outil non autorisé par l’entreprise.</p>
<p><b>NCA-GENL</b> <i>(Generative AI LLMs, Associate)</i> : 1 h, 50 à 60 questions à choix multiples, en anglais, 125 $, valable 2 ans.</p>
<table><tr><th>Thème</th><th>Poids</th></tr>
<tr><td>Bases du machine learning et de l’IA</td><td>30 %</td></tr>
<tr><td>Développement logiciel</td><td>24 %</td></tr>
<tr><td>Expérimentation</td><td>22 %</td></tr>
<tr><td>Analyse de données</td><td>14 %</td></tr>
<tr><td>IA de confiance</td><td>10 %</td></tr></table>
<p>Les fiches 5 et 6 couvrent le vocabulaire. Il restera Python et la pratique.</p>`]],
q:[['RAG en une phrase ?','L’IA cherche d’abord dans tes documents, puis répond en s’appuyant dessus.'],['Embedding, c’est quoi ?','Une liste de nombres qui représente le sens d’un texte.'],['RAG ou fine-tuning pour répondre sur des procédures qui changent ?','RAG : on met à jour les documents, sans réentraîner.'],['Que fait l’attention ?','Elle pèse quels mots du contexte comptent pour comprendre chaque mot.'],['Le plus gros thème de l’examen NCA-GENL ?','Les bases du machine learning et de l’IA, 30 %.']]}
];

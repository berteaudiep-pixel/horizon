// English version of the sheets. Same ids and structure as sheets.js; French terms in brackets.
const SHEETS_EN=[
{id:'metallurgie',n:1,t:'Aerospace metallurgy',g:'Materials and aerospace',p:[
['Heat treatments',`
<p class="key">In aerospace, an alloy is chosen for its strength-to-weight ratio <i>(rapport résistance / masse)</i>, its fatigue and corrosion resistance. Heat treatment <i>(traitement thermique)</i> does a large part of the job.</p>
<table><tr><th>English</th><th>Français</th><th>Effect</th></tr>
<tr><td>Annealing</td><td>Recuit</td><td>Softens, homogenises</td></tr>
<tr><td>Quenching</td><td>Trempe</td><td>Fast cooling; steel → hard, brittle martensite</td></tr>
<tr><td>Tempering</td><td>Revenu</td><td>After quenching: less brittle, tougher</td></tr>
<tr><td>Solution treatment</td><td>Mise en solution</td><td>Dissolves the alloying elements</td></tr>
<tr><td>Ageing</td><td>Vieillissement</td><td>Fine precipitates → strength ↑</td></tr>
<tr><td>Stress relieving</td><td>Détensionnement</td><td>Removes residual stresses</td></tr>
<tr><td>Baking</td><td>Dégazage</td><td>Drives out hydrogen after plating</td></tr></table>
<p><b>Precipitation hardening</b> <i>(durcissement structural)</i> = solution treatment → quench → ageing. The basis of 2xxx/7xxx aluminium, PH stainless steels and Inconel 718.</p>`],
['Aluminium and titanium',`
<table><tr><th>Alloy</th><th>Key points</th></tr>
<tr><td>2024-T3 (Al-Cu)</td><td>Good fatigue resistance → fuselage. Average corrosion, often clad</td></tr>
<tr><td>7075 (Al-Zn)</td><td>Very strong → spars, fittings. Sensitive to stress corrosion cracking <i>(SCC)</i></td></tr>
<tr><td>Ti-6Al-4V (α+β)</td><td>Density 4.43. UTS ≈ 900–1,000 MPa annealed. β transus ≈ 995 °C</td></tr>
<tr><td>Ti-10-2-3, Ti-5553</td><td>Near-β, very strong → landing gear</td></tr></table>
<p><b>Reading the temper</b> <i>(état)</i>: T3 = naturally aged · T6 = peak hardness · T73 = over-aged, slightly less strong but much less sensitive to SCC · Tx51 = stress-relieved by stretching.</p>
<p class="trap"><b>Titanium traps.</b> Alpha case <i>(couche α)</i>: a hard, brittle layer created by oxygen at high temperature. It is removed by machining or chemical milling. Watch out for hydrogen too.</p>`],
['Steels, superalloys, tests',`
<table><tr><th>Family</th><th>Examples</th><th>Use</th></tr>
<tr><td>Ultra-high-strength steels</td><td>300M, 4340</td><td>Landing gear, shafts, actuators; sensitive to hydrogen</td></tr>
<tr><td>PH stainless</td><td>15-5PH, 17-4PH</td><td>Actuator parts. H1025 = aged at 1,025 °F (≈ 552 °C)</td></tr>
<tr><td>Nickel-based</td><td>Inconel 718</td><td>Engine, hot fasteners; hardened by γ″</td></tr>
<tr><td>Iron-based</td><td>A286</td><td>Fasteners up to ≈ 650 °C, non-magnetic</td></tr></table>
<p class="trap"><b>Hydrogen embrittlement</b> <i>(fragilisation par l’hydrogène)</i>: after pickling or cadmium plating, the part can break later under load. Fix: bake quickly, typically ≈ 190 °C for several hours.</p>
<p><b>Tests.</b> Tensile: UTS <i>(Rm)</i>, yield <i>(Rp0.2)</i>, elongation A %. Hardness HRC, HB, HV. Charpy = absorbed energy. 3.1 certificate: composition, properties, heat number <i>(n° de coulée)</i>.</p>`]],
q:[['The 3 steps of precipitation hardening?','Solution treatment → quench → ageing.'],['Why 7075-T73 rather than T6 on an exposed fitting?','Over-aged: much less sensitive to stress corrosion cracking, for slightly lower strength.'],['What does “15-5PH H1025” mean?','Precipitation-hardening stainless steel, aged at 1,025 °F, i.e. ≈ 552 °C.'],['What is alpha case?','An oxygen-rich, hard and brittle layer on heated titanium. It is removed by machining or chemical milling.'],['Why bake 300M after cadmium plating?','To drive out hydrogen and avoid delayed fracture.']]},
{id:'fatigue',n:2,t:'Fatigue and fracture',g:'Materials and aerospace',p:[
['Cycles and the S-N curve',`
<p class="key">A crack starts <i>(amorçage, initiation)</i>, grows with every cycle <i>(propagation, crack growth)</i>, then the part breaks at once when it reaches the critical size.</p>
<p class="f">σa = (σmax − σmin) / 2 &nbsp; σm = (σmax + σmin) / 2 &nbsp; R = σmin / σmax</p>
<p>R = −1: fully reversed. R = 0: repeated (zero to max). R = 0.1: common in testing.</p>
<p><b>HCF</b> (high-cycle fatigue): elastic stresses, vibration. <b>LCF</b> (low-cycle, &lt; 10⁴): local plasticity, take-off and landing.</p>
<p><b>S-N curve</b> (Wöhler): stress versus number of cycles to failure. Steels often show a plateau, the fatigue limit <i>(limite d’endurance)</i>. Aluminium has none: you quote a strength at N cycles.</p>
<p><b>Goodman</b>: a tensile mean stress shortens life. <b>Miner</b>: D = Σ nᵢ/Nᵢ, failure predicted at D = 1.</p>`],
['What lowers fatigue life',`
<table><tr><th>Factor</th><th>Fix</th></tr>
<tr><td>Holes, fillets, threads <i>(stress concentration, Kt)</i></td><td>Large radii, rolled threads, cold expansion</td></tr>
<tr><td>Roughness <i>(surface finish)</i></td><td>Polishing, no tool marks</td></tr>
<tr><td>Tensile residual stresses</td><td>Shot peening <i>(grenaillage)</i> → compression</td></tr>
<tr><td>Corrosion pits <i>(pitting)</i></td><td>Surface protection</td></tr>
<tr><td>Fretting (micro-slip)</td><td>Coating, fit, dry lubricant</td></tr>
<tr><td>Inclusions, alpha case</td><td>Controlled material, NDT</td></tr></table>
<p><b>Reading a fracture.</b> Beach marks <i>(lignes d’arrêt)</i> with the naked eye and striations <i>(stries)</i> under the microscope = fatigue. Dimples <i>(cupules)</i> = ductile. Shiny facets = brittle. Intergranular = often hydrogen or SCC.</p>`],
['Toughness, Paris law, design',`
<p class="f">K = Y · σ · √(π·a) &nbsp;&nbsp; fracture if K ≥ K_IC</p>
<p><b>K_IC</b> <i>(ténacité, fracture toughness)</i> = resistance to sudden crack growth. Typical values in MPa·√m: Al 7075-T6 ≈ 25–30, Ti-6Al-4V ≈ 55–75.</p>
<p class="f">da/dN = C · (ΔK)^m &nbsp;&nbsp; Paris law, m ≈ 2–4</p>
<p>It gives the crack growth rate. Integrating it from the smallest detectable flaw to the critical size gives the inspection interval. Below the threshold ΔKth, the crack does not grow.</p>
<table><tr><th>Approach</th><th>Principle</th></tr>
<tr><td>Safe-life</td><td>Replaced before a calculated life (e.g. landing gear)</td></tr>
<tr><td>Fail-safe</td><td>Another load path takes over</td></tr>
<tr><td>Damage tolerance</td><td>Assume a crack and prove it will be found in time</td></tr></table>`]],
q:[['R for a fully reversed load?','R = −1.'],['Does aluminium have a true fatigue limit?','No. Its S-N curve keeps going down, so you quote a strength at N cycles.'],['Write the Paris law. What is it for?','da/dN = C·(ΔK)^m. To calculate the crack growth life, and so the inspection interval.'],['Safe-life or damage tolerance: the difference?','Safe-life: replace before a fixed life. Damage tolerance: a crack is assumed and found before it becomes critical.'],['Two signs of fatigue on a fracture surface?','Beach marks with the naked eye, striations under the electron microscope.']]},
{id:'procedes',n:3,t:'Processes and inspection',g:'Materials and aerospace',p:[
['Special processes and forming',`
<p class="key"><b>Special process</b> <i>(procédé spécial)</i>: its result cannot be fully checked on the finished part. Examples: heat treatment, surface treatment, welding, NDT, shot peening. So it must be qualified and controlled.</p>
<p><b>Forging</b> <i>(forgeage)</i>: the grain flow <i>(fibrage)</i> follows the shape → better fatigue.</p>
<p><b>Machining</b> <i>(usinage)</i>: watch for burrs and grinding burns <i>(brûlures de rectification)</i>, revealed by Nital etch.</p>
<p><b>Thread rolling</b> <i>(roulage des filets)</i> after heat treatment: continuous grain flow and compression at the thread root → fatigue ↑.</p>
<p><b>Additive manufacturing</b>: porosity and anisotropy to control, often with hot isostatic pressing <i>(HIP)</i>.</p>
<p><b>At a supplier, check:</b> qualification, frozen process <i>(procédure figée)</i>, NADCAP accreditation, calibrated furnaces (AMS 2750), batch traceability.</p>`],
['Surface treatments',`
<table><tr><th>Process</th><th>On</th><th>Purpose</th></tr>
<tr><td>Anodizing <i>(anodisation)</i></td><td>Al</td><td>Corrosion protection, paint adhesion. TSA replaces chromium VI</td></tr>
<tr><td>Chemical conversion</td><td>Al</td><td>Thin layer, stays conductive</td></tr>
<tr><td>Passivation</td><td>Stainless</td><td>Removes free iron (AMS 2700)</td></tr>
<tr><td>Cadmium, zinc-nickel</td><td>Steel</td><td>Sacrificial protection → bake afterwards</td></tr>
<tr><td>Hard chrome, HVOF</td><td>Actuator rods</td><td>Wear resistance</td></tr>
<tr><td>Shot peening</td><td>All</td><td>Surface compression → fatigue ↑</td></tr></table>
<p><b>Almen intensity</b>: shot peening energy, measured on a test strip that bends. <b>Coverage</b> <i>(taux de recouvrement)</i>: 100 to 200%.</p>
<p class="key"><b>For your job, actuators:</b> the rod coating and roughness drive seal life.</p>`],
['Non-destructive testing (NDT / CND)',`
<table><tr><th>Method</th><th>Finds</th><th>Limit</th></tr>
<tr><td>Penetrant (PT, ressuage)</td><td>Surface-breaking cracks</td><td>Nothing internal</td></tr>
<tr><td>Magnetic particle (MT, magnétoscopie)</td><td>Surface and just below</td><td>Ferromagnetic only: no Al, no Ti</td></tr>
<tr><td>Ultrasonic (UT)</td><td>Internal defects</td><td>Orientation, couplant</td></tr>
<tr><td>Radiography, CT (RT, CT)</td><td>Porosity, welds</td><td>Thin, badly oriented cracks</td></tr>
<tr><td>Eddy current (ET, courants de Foucault)</td><td>Surface cracks, conductivity</td><td>Conductors, shallow depth</td></tr></table>
<p><b>Indication ≠ defect.</b> An indication is interpreted, then accepted or rejected against criteria.</p>
<p><b>EN 4179 / NAS 410</b>: levels 1, 2, 3. Level 3 approves procedures and qualifies the others.</p>
<p class="key"><b>Safran.AI link:</b> an X-ray or a photo of a part is an image. AI flags suspicious areas and helps the inspector.</p>`]],
q:[['Why is heat treatment a special process?','You cannot check its effect through the part without destroying it.'],['Surface crack on Ti-6Al-4V: which method?','Penetrant or eddy current. Not magnetic particle: titanium is not ferromagnetic.'],['What is Almen intensity for?','Measuring shot peening energy with a test strip.'],['What does a Nital etch reveal after grinding?','Grinding burns.'],['Indication and defect: the difference?','An indication is a signal to interpret. A defect exceeds the acceptance criteria.']]},
{id:'normes',n:4,t:'Aerospace quality standards',g:'Materials and aerospace',p:[
['The quality system: IA9100',`
<p class="key"><b>New:</b> IA9100:2026, published on 18 December 2026, replaces the EN 9100, AS9100 and JISQ 9100 versions with a single worldwide text. Current certificates stay valid. The transition plan is expected in 2027.</p>
<p>So you will still hear “EN 9100” at suppliers. Principle: ISO 9001 + aerospace requirements (risk, configuration, counterfeit parts, human factors…).</p>
<table><tr><th>Standard</th><th>Topic</th></tr>
<tr><td>9102</td><td>First Article Inspection <i>(FAI, premier article)</i></td></tr>
<tr><td>9103</td><td>Key characteristics <i>(caractéristiques clés)</i></td></tr>
<tr><td>9145</td><td>APQP / PPAP</td></tr>
<tr><td>9146</td><td>Foreign object damage <i>(FOD, corps étrangers)</i></td></tr>
<tr><td>AS13100</td><td>Common requirements of engine makers</td></tr></table>
<p><b>NADCAP</b> accredits special processes: heat treatment, NDT, welding, chemical processing…</p>`],
['FAI, APQP and PPAP',`
<p><b>FAI</b>: prove, on a part made with the series process, that the whole drawing is met.</p>
<table><tr><th>Form</th><th>Content</th></tr>
<tr><td>1</td><td>Part identification</td></tr>
<tr><td>2</td><td>Material, special processes, tests</td></tr>
<tr><td>3</td><td>Every numbered characteristic <i>(ballooned drawing)</i>, with the measured value</td></tr></table>
<p><b>Redo it</b> after a change of drawing, process, tooling, site or subcontractor, or after 2 years without production. Partial <i>(delta FAI)</i> if the change is limited.</p>
<p><b>APQP</b> = plan quality in 5 phases. <b>PPAP</b> = the file proving the process is ready: process flow, PFMEA (AMDEC), control plan <i>(plan de surveillance)</i>, MSA, capability, FAI.</p>
<p class="f">Cpk = min(USL − μ ; μ − LSL) / 3σ &nbsp; target ≥ 1.33</p>
<p><b>MSA</b> (is the gauge reliable?): R&amp;R &lt; 10% good, &gt; 30% rejected.</p>`],
['Non-conformities and 8D',`
<p><b>Non-conformity</b> <i>(NCR)</i>: quarantine, then decide: scrap, rework, repair or concession <i>(dérogation)</i> accepted by the customer.</p>
<table><tr><th>8D</th><th>Step</th></tr>
<tr><td>D1–D2</td><td>Team, problem description</td></tr>
<tr><td>D3</td><td>Immediate containment <i>(confinement)</i></td></tr>
<tr><td>D4</td><td>Root cause <i>(cause racine)</i>: 5 whys, Ishikawa</td></tr>
<tr><td>D5–D6</td><td>Corrective actions: choose, implement, verify</td></tr>
<tr><td>D7</td><td>Prevent recurrence: update PFMEA and control plan</td></tr>
<tr><td>D8</td><td>Closure</td></tr></table>
<p><b>Supplier KPIs</b>: ppm (bad parts per million), OTD <i>(on-time delivery)</i>, overdue 8Ds, audit results.</p>
<p><b>Audits</b>: system, process or product. Major or minor findings → action plan.</p>`]],
q:[['What does FAI Form 3 contain?','Every characteristic of the drawing, numbered, with the requirement and the measured value.'],['The supplier changes its anodizing subcontractor. FAI?','Yes, at least partial: the source of a special process changes.'],['Cpk: μ = 10.02; σ = 0.01; tolerance 10.00 ± 0.05?','min(0.03 ; 0.07) / 0.03 = 1.0. Not enough, the process is off-centre.'],['D3 and D5: the difference?','D3 protects the customer right away. D5 chooses the action that treats the root cause.'],['Which standard replaces EN 9100?','IA9100:2026, published on 18 December 2026. Transition expected from 2027.']]},
{id:'ia-bases',n:5,t:'AI: the basics and vision',g:'AI',p:[
['How a machine learns',`
<p class="key"><b>Machine learning</b>: instead of writing the rules, you show examples and the program adjusts its settings <i>(weights)</i> to make fewer and fewer mistakes.</p>
<table><tr><th>Term</th><th>In plain words</th></tr>
<tr><td>Label</td><td>The right answer attached to an example</td></tr>
<tr><td>Loss</td><td>The error score to reduce</td></tr>
<tr><td>Gradient descent</td><td>Correcting the settings in small steps, in the direction that lowers the error</td></tr>
<tr><td>Learning rate</td><td>The size of each step</td></tr>
<tr><td>Epoch</td><td>One full pass over the examples</td></tr></table>
<p><b>3 sets of data.</b> Train: learn. Validation: tune. Test: judge once, at the end.</p>
<p class="trap"><b>Overfitting</b> <i>(surapprentissage)</i>: very good on the training set, bad elsewhere. The model learned by heart. Fixes: more data, augmentation, a simpler model, stopping earlier.</p>`],
['Neural networks and images',`
<p><b>Neural network</b>: layers of simple calculations. Each layer spots more complex patterns than the one before.</p>
<p><b>CNN</b> <i>(convolutional neural network)</i>: small filters slide over the image. Edges → textures → shapes.</p>
<table><tr><th>Task</th><th>Model output</th></tr>
<tr><td>Classification</td><td>“This part has a defect”</td></tr>
<tr><td>Detection</td><td>A box around the defect</td></tr>
<tr><td>Segmentation</td><td>The outline, pixel by pixel</td></tr>
<tr><td>Anomaly detection</td><td>“This is different from good parts”</td></tr></table>
<p><b>Transfer learning</b>: start from a model already trained and adapt it with few images. Very useful when defects are rare.</p>
<p><b>Augmentation</b>: rotate, brighten, crop images to create variants.</p>`],
['Judging an inspection model',`
<table><tr><th></th><th>Model: defect</th><th>Model: good</th></tr>
<tr><td>Real defect</td><td>True positive</td><td><b>False negative</b>: missed defect</td></tr>
<tr><td>Good part</td><td>False positive: false alarm</td><td>True negative</td></tr></table>
<p class="f">Recall = TP / (TP + FN) &nbsp; Precision = TP / (TP + FP)</p>
<p><b>Example.</b> 1,000 parts, 20 defects. The model finds 18 and raises 30 false alarms. Recall = 18/20 = 90%. Precision = 18/48 = 37.5%.</p>
<p class="trap"><b>Trap.</b> A model that always says “good” is right 98% of the time here, and misses all 20 defects. In aerospace, look at recall first.</p>
<p><b>Link to the job.</b> It is the same reasoning as in NDT: probability of detection <i>(POD)</i>, acceptance criteria, method qualification.</p>`]],
q:[['What is the test set for?','Judging the model once, on data it has never seen.'],['How do you spot overfitting?','Very good on the training set, clearly worse on validation.'],['20 defects, 18 found, 30 false alarms: recall and precision?','Recall 18/20 = 90%. Precision 18/48 = 37.5%.'],['Detection or segmentation?','Detection: a box. Segmentation: the outline to the pixel.'],['Why transfer learning in industrial inspection?','Defect images are rare: you start from a model already trained.']]},
{id:'ia-llm',n:6,t:'Generative AI and LLMs',g:'AI',p:[
['How an LLM works',`
<p class="key"><b>LLM</b> <i>(large language model)</i>: a model trained to predict the next part of a text, piece by piece.</p>
<table><tr><th>Term</th><th>In plain words</th></tr>
<tr><td>Token</td><td>A piece of a word, the unit read and written</td></tr>
<tr><td>Embedding</td><td>A list of numbers that represents meaning. Close meanings → close numbers</td></tr>
<tr><td>Transformer</td><td>The architecture of almost every LLM</td></tr>
<tr><td>Attention</td><td>The mechanism that weighs which words matter to understand this one</td></tr>
<tr><td>Context window</td><td>Everything the model can read at once</td></tr>
<tr><td>Temperature</td><td>Low = stable answers. High = more varied</td></tr></table>
<p><b>Training.</b> 1) Pre-training on huge amounts of text. 2) Fine-tuning: specialising on examples. 3) RLHF: adjusting with human preferences.</p>`],
['Prompt, RAG or fine-tuning?',`
<table><tr><th>Need</th><th>Solution</th></tr>
<tr><td>Frame the answer better</td><td><b>Prompt</b>: context, task, format, examples</td></tr>
<tr><td>Answer from your documents</td><td><b>RAG</b></td></tr>
<tr><td>A very consistent style or format</td><td><b>Fine-tuning</b></td></tr>
<tr><td>Act: search, calculate, write a file</td><td><b>Agent</b> with tools</td></tr></table>
<p><b>RAG</b> <i>(retrieval-augmented generation)</i>, 4 steps: split the documents → turn them into embeddings → find the passages closest to the question → answer with those passages.</p>
<p><b>Zero-shot</b>: no example given. <b>Few-shot</b>: a few examples in the prompt.</p>
<p class="key"><b>Supplier quality example.</b> A RAG over your procedures answers “when must an FAI be redone?” and quotes the paragraph. You check the paragraph.</p>`],
['Reliability, ethics, NVIDIA exam',`
<p class="trap"><b>Hallucination</b>: a wrong answer stated with confidence. Fixes: ask for sources, provide the documents, check.</p>
<p><b>Watch for.</b> Data bias, personal data, confidentiality. Never put a Safran document into a tool the company has not approved.</p>
<p><b>NCA-GENL</b> <i>(Generative AI LLMs, Associate)</i>: 1 h, 50 to 60 multiple-choice questions, in English, $125, valid 2 years.</p>
<table><tr><th>Topic</th><th>Weight</th></tr>
<tr><td>Machine learning and AI basics</td><td>30%</td></tr>
<tr><td>Software development</td><td>24%</td></tr>
<tr><td>Experimentation</td><td>22%</td></tr>
<tr><td>Data analysis</td><td>14%</td></tr>
<tr><td>Trustworthy AI</td><td>10%</td></tr></table>
<p>Sheets 5 and 6 cover the vocabulary. Python and practice remain.</p>`]],
q:[['RAG in one sentence?','The AI first searches your documents, then answers based on them.'],['What is an embedding?','A list of numbers that represents the meaning of a text.'],['RAG or fine-tuning to answer on procedures that change?','RAG: you update the documents, no retraining.'],['What does attention do?','It weighs which words of the context matter to understand each word.'],['The biggest topic of the NCA-GENL exam?','Machine learning and AI basics, 30%.']]}
];

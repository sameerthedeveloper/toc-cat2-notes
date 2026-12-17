// Extra notes appended to each topic body (see content.js).
const table = (rows) => '<table>' + rows.map((r, i) => '<tr>' + r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('') + '</tr>').join('') + '</table>';
const ul = (items) => '<ul>' + items.map((x) => `<li>${x}</li>`).join('') + '</ul>';
const h = (t) => `<h2>${t}</h2>`;
const p = (t) => `<p>${t}</p>`;
const pre = (t) => `<pre>${t}</pre>`;
const exam = (...points) => h('Writing it in the exam') + '<ol>' + points.map((x) => `<li>${x}</li>`).join('') + '</ol>';

export const MORE = {
  'm1-2': h('The four properties')
    + table([['Property', 'Meaning', 'Example'], ['Subject-oriented', 'Organised around major subjects, not applications', 'Customer, product, sales'], ['Integrated', 'Sources made consistent in names, codes and units', 'One code for gender across systems'], ['Time-variant', 'Keeps history; every record is tied to a time', '5 to 10 years of monthly sales'], ['Non-volatile', 'Loaded and read, not updated in place', 'Only load and access operations']])
    + h('ETL and back-end utilities')
    + ul(['<b>Extraction:</b> gather data from many sources.', '<b>Cleaning:</b> detect and correct errors.', '<b>Transformation:</b> convert source formats to the warehouse format.', '<b>Load:</b> sort, summarise, check integrity and build indexes.', '<b>Refresh:</b> push source updates into the warehouse.'])
    + h('Metadata repository')
    + p('Data about the data: the schema and dimension definitions, data lineage (where each item came from), summarisation algorithms, the mapping from sources, performance statistics and business terms.')
    + h('OLAP server types')
    + table([['Server', 'Storage', 'Strength', 'Weakness'], ['ROLAP', 'Relational tables', 'Scales to large data', 'Slower queries'], ['MOLAP', 'Multidimensional arrays', 'Very fast on pre-computed cubes', 'Poor with sparse or huge data'], ['HOLAP', 'Detail in relational, summaries in arrays', 'Both', 'More complex']])
    + exam('Inmon definition and the four properties.', 'Three-tier diagram.', 'ETL, metadata and data marts.', 'ROLAP, MOLAP, HOLAP in one line each.'),

  'm1-3': h('Words to define first')
    + table([['Term', 'Meaning'], ['Dimension', 'A view of the data (time, item); described by a dimension table'], ['Measure', 'The number being analysed (units sold); stored in the fact table'], ['Cuboid', 'One level of summary in the cube'], ['Base cuboid', 'The most detailed, all n dimensions'], ['Apex cuboid', 'The single grand total, zero dimensions'], ['Concept hierarchy', 'Levels of a dimension: day → month → quarter → year']])
    + h('Lattice of cuboids for (time, item, location)')
    + pre('0-D (apex)              all\n1-D              time     item     location\n2-D        time,item  time,location  item,location\n3-D (base)          time,item,location          total 2^3 = 8 cuboids')
    + p('With hierarchies the number of cuboids is the product of (L<sub>i</sub> + 1), where L<sub>i</sub> is the number of levels of dimension i. Ten dimensions with 4 levels each give 5<sup>10</sup> ≈ 9.8 million, so only some cuboids are materialised.')
    + h('Kinds of measure')
    + table([['Kind', 'How to compute from parts', 'Examples'], ['Distributive', 'Apply the same function to partial results', 'count, sum, min, max'], ['Algebraic', 'From a fixed number of distributive values', 'average = sum / count'], ['Holistic', 'Needs all the data', 'median, mode, rank']]),

  'm1-4': h('One cube, worked through')
    + table([['Sales (units)', 'Phone', 'Laptop'], ['Q1, Chennai', '40', '10'], ['Q1, Delhi', '30', '20'], ['Q2, Chennai', '50', '15'], ['Q2, Delhi', '35', '25']])
    + ul(['<b>Roll-up</b> location to India: Q1 → phone 70, laptop 30; Q2 → phone 85, laptop 40.', '<b>Slice</b> time = Q1: Chennai (40, 10), Delhi (30, 20).', '<b>Dice</b> city = Chennai and item = Phone, for Q1 and Q2: 40 and 50.', '<b>Drill-down</b> Q1 to January, February and March: needs the monthly detail to be stored.', '<b>Pivot:</b> put cities across and items down; the numbers do not change.'])
    + h('How they are answered')
    + p('A query is answered from the smallest materialised cuboid that still contains the needed level. Bitmap indexes (one bit vector per dimension value) and join indexes (fact rows matching a dimension value) make this fast.')
    + exam('Draw a small cube with three dimensions.', 'Roll-up, drill-down, slice, dice and pivot, each with a before and after.', 'Mention the concept hierarchy used by roll-up.'),

  'm1-5': h('Full comparison')
    + table([['Point', 'OLTP', 'OLAP'], ['Orientation', 'Transaction', 'Analysis'], ['Database design', 'Application-oriented', 'Subject-oriented'], ['Access', 'Read and write, indexed', 'Long scans, mostly read'], ['Number of users', 'Thousands', 'Tens to hundreds'], ['Priority', 'High availability, concurrency', 'Flexibility, query performance'], ['Recovery', 'Essential', 'Reload from sources']])
    + h('Example queries')
    + pre('OLTP:  UPDATE account SET balance = balance - 500 WHERE acc_no = 1023;\nOLAP:  SELECT region, quarter, SUM(amount) FROM sales\n       GROUP BY ROLLUP (region, quarter);')
    + h('Why keep them apart')
    + p('Long analytical queries would lock tables and slow daily transactions. Operational systems also lack history and integrated data. So the warehouse is a separate store with its own design and indexes.'),

  'm1-6': h('How each works')
    + ul(['<b>Supervised:</b> split labelled data, train a model, test its accuracy, then predict new tuples. Classification predicts a class; regression predicts a number.', '<b>Unsupervised:</b> no target column. The algorithm uses similarity (clustering), co-occurrence (association) or variance (dimensionality reduction) to find structure.', '<b>Semi-supervised:</b> a few labelled tuples plus many unlabelled ones.', '<b>Reinforcement:</b> learns from rewards while acting.'])
    + h('One data set, both ways')
    + p('A shop has age, income and past purchases. If a column says who bought a computer, train a decision tree to predict it (supervised). Without that column, run k-means to find customer groups such as young low spenders and older high spenders (unsupervised).'),

  'm2-1': h('Worked support example')
    + table([['TID', 'Items'], ['T1', 'bread, butter, milk'], ['T2', 'bread, butter'], ['T3', 'bread, jam'], ['T4', 'butter, milk'], ['T5', 'bread, butter, jam']])
    + p('count(bread) = 4, count(butter) = 4, count(bread, butter) = 3. support(bread ∧ butter) = 3/5 = 60%. confidence(bread ⇒ butter) = 3/4 = 75%.')
    + h('Closed and maximal, by example')
    + p('With transactions {a, b, c} and {a, b} and min_sup = 1: {a, b} has support 2 and no superset with support 2, so it is closed. {a, b, c} is closed and maximal. {a} is not closed because {a, b} has the same support. Closed itemsets keep all support counts; maximal itemsets are smaller but lose them.')
    + h('Kinds of association rules')
    + table([['By', 'Kinds'], ['Value type', 'Boolean (bought or not), quantitative (age 30 to 39)'], ['Dimensions', 'Single (buys only), multidimensional (age and income and buys)'], ['Abstraction level', 'Single level, multilevel (milk → dairy)'], ['Pattern type', 'Itemsets, sequences, structures']])
    + h('Remedies for the challenges')
    + ul(['Prune candidates with the Apriori property.', 'Use FP-growth to avoid candidate generation.', 'Mine closed or maximal itemsets to cut redundancy.', 'Add lift or a null-invariant measure to filter weak rules.', 'Use multiple minimum supports for rare items.']),

  'm2-2': h('Join and prune, in detail')
    + p('Join two (k−1)-itemsets only when their first k−2 items match. From L2, {I1,I2} and {I1,I3} give {I1,I2,I3}. Its subsets {I1,I2}, {I1,I3}, {I2,I3} are all in L2, so it stays. {I1,I3} with {I1,I5} gives {I1,I3,I5}, pruned because {I3,I5} is not in L2.')
    + h('Scans and cost')
    + p('The example needs one scan per level: 3 scans for L1 to L3. The cost comes from the number of candidates (10⁴ frequent items give about 5 × 10⁷ candidate pairs) and from rescanning the database for long patterns.')
    + table([['Advantage', 'Limit'], ['Simple and complete', 'Many candidates'], ['Easy to parallelise', 'Many database scans'], ['Pruning cuts the search', 'Slow with low min_sup or long patterns']])
    + exam('State the Apriori property.', 'Write the algorithm with join and prune steps.', 'Show every C and L table with counts.', 'Generate rules from the largest itemsets.'),

  'm2-3': h('Algorithm')
    + pre('for each frequent itemset l:\n  for each non-empty proper subset s of l:\n    conf = support_count(l) / support_count(s)\n    if conf ≥ min_conf:  output  s ⇒ (l − s)')
    + p('No database scan is needed: every subset of a frequent itemset is frequent, so its count is already stored. A k-itemset gives 2<sup>k</sup> − 2 candidate rules; {I1, I2, I5} gives 6.')
    + h('Pruning rules early')
    + p('If s ⇒ (l − s) fails min_conf, every rule with a smaller antecedent s′ ⊂ s from the same l also fails, because support(s′) ≥ support(s). So {I1,I2} ⇒ I5 failing means I1 ⇒ {I2,I5} and I2 ⇒ {I1,I5} need not be checked.')
    + h('Strong rules in the example')
    + p('With min_conf = 70%: I1 ∧ I5 ⇒ I2, I2 ∧ I5 ⇒ I1 and I5 ⇒ I1 ∧ I2, each with support 2/9 = 22% and confidence 100%.'),

  'm2-4': h('All measures on the games and videos data')
    + table([['Measure', 'Value', 'Range', 'Reading'], ['Lift', '0.89', '0 to ∞', 'Below 1: negative correlation'], ['χ²', '555.6', '0 to ∞', 'Large: not independent'], ['All confidence', '0.53', '0 to 1', 'Weak association'], ['Max confidence', '0.67', '0 to 1', 'Stronger direction'], ['Cosine', '0.60', '0 to 1', 'About neutral'], ['Kulczynski', '0.60', '0 to 1', 'About neutral']])
    + h('Objective and subjective interestingness')
    + p('<b>Objective</b> measures come from the data (support, confidence, lift). <b>Subjective</b> interestingness depends on the user: a rule is interesting if it is unexpected or actionable.')
    + h('Imbalance ratio')
    + pre('IR(A, B) = |sup(A) − sup(B)| / (sup(A) + sup(B) − sup(A ∪ B))     0 = balanced')
    + p('Use Kulczynski together with the imbalance ratio when the two items have very different frequencies.'),

  'm2-5': h('FP-growth on the same nine transactions')
    + p('Order frequent items by count: I2:7, I1:6, I3:6, I4:2, I5:2. Insert every transaction in that order into a prefix tree.')
    + pre('root\n├─ I2:7\n│   ├─ I1:4\n│   │   ├─ I5:1\n│   │   ├─ I4:1\n│   │   └─ I3:2 ── I5:1\n│   ├─ I4:1\n│   └─ I3:2\n└─ I1:2 ── I3:2')
    + table([['Item', 'Conditional pattern base', 'Frequent patterns (min count 2)'], ['I5', '{I2,I1:1}, {I2,I1,I3:1}', '{I2,I5}:2, {I1,I5}:2, {I2,I1,I5}:2'], ['I4', '{I2,I1:1}, {I2:1}', '{I2,I4}:2'], ['I3', '{I2,I1:2}, {I2:2}, {I1:2}', '{I2,I3}:4, {I1,I3}:4, {I2,I1,I3}:2'], ['I1', '{I2:4}', '{I2,I1}:4']])
    + p('Same answers as Apriori, with two scans and no candidates.'),

  'm2-6': h('Why confidence misleads')
    + p('games ⇒ videos has confidence 66%, which looks strong. But 75% of all transactions contain videos, so buying games lowers the chance of buying videos.')
    + h('The chi-square test, step by step')
    + ul(['Null hypothesis: the two items are independent.', 'Expected count = row total × column total / N.', 'χ² = Σ (observed − expected)² / expected over the four cells.', 'With 1 degree of freedom the 0.001 critical value is 10.828. 555.6 is far above it, so reject independence.', 'Observed (4000) is below expected (4500), so the correlation is negative.'])
    + h('Correlation is not causation')
    + p('A high lift shows that items occur together, not that one causes the other. A third factor, such as season, may drive both.'),

  'm3-2': h('Overfitting and underfitting')
    + table([['', 'Overfitting', 'Underfitting'], ['Model', 'Too complex, learns noise', 'Too simple, misses the pattern'], ['Training accuracy', 'Very high', 'Low'], ['Test accuracy', 'Low', 'Low'], ['Fix', 'Pruning, more data, cross-validation, regularisation', 'Richer model, more attributes']]),

  'm4-1': h('Measuring cluster quality')
    + ul(['<b>Intra-cluster distance</b> (cohesion): should be small.', '<b>Inter-cluster distance</b> (separation): should be large.', '<b>Silhouette:</b> s = (b − a) / max(a, b), where a is the mean distance to its own cluster and b to the nearest other cluster. Range −1 to 1.']),

  'm4-3': h('Choosing a method')
    + table([['If the data has', 'Use'], ['Compact round groups, k known', 'k-means'], ['Outliers, k known', 'k-medoids'], ['A need for a taxonomy', 'Hierarchical'], ['Odd shapes and noise', 'DBSCAN or OPTICS'], ['Millions of low-dimensional points', 'STING or CLIQUE'], ['Soft membership', 'EM']]),

  'm5-1': h('Spatial data warehouse')
    + table([['Dimension type', 'Example'], ['Non-spatial', 'Temperature band: hot'], ['Spatial to non-spatial', 'A district generalises to "southern region"'], ['Spatial to spatial', 'Districts merge into a larger map region']])
    + p('Measures can be numeric (total rainfall) or spatial (a set of pointers to the merged polygons).')
    + h('Primitives and pruning')
    + p('Relations such as close_to are expensive to compute on exact shapes. <b>Progressive refinement</b> first tests minimum bounding rectangles with an R-tree, then checks exact geometry only for the pairs that survive.')
    + h('Worked scenario: disease mapping')
    + pre('case addresses → geocode to coordinates → DBSCAN (ε = 500 m, MinPts = 10)\n → dense clusters → overlay water-supply layer → rule close_to(x, drain) ⇒ cholera(x)\n → map for health officers')
    + h('Challenges')
    + ul(['Large and complex data.', 'Autocorrelation breaks the independence assumption.', 'Results depend on scale and boundary choice.', 'Costly spatial joins.']),

  'm5-2': h('Process')
    + pre('media → preprocessing (resize, denoise, segment) → feature extraction\n     → feature database + index → mining → evaluation → visualisation')
    + h('Similarity search')
    + p('Each object becomes a feature vector. A query returns the nearest vectors by Euclidean distance or cosine similarity. A multimedia data cube adds dimensions such as colour, texture, size and date for OLAP-style roll-up.')
    + h('Mining tasks')
    + table([['Task', 'Example'], ['Classification', 'Label an X-ray as normal or abnormal'], ['Clustering', 'Group similar songs'], ['Association', 'blue sky at the top ∧ green below ⇒ outdoor scene'], ['Anomaly detection', 'Unusual movement in CCTV']])
    + h('Compare and contrast')
    + p('All three turn raw signal into vectors and then use the same mining methods. Images have space only, audio has time only, video has both, so video needs shot segmentation and tracking and costs the most.'),

  'm5-3': h('Preprocessing words')
    + table([['Step', 'Example'], ['Tokenisation', '"Data mining rocks" → data, mining, rocks'], ['Stop word removal', 'drop the, is, of'], ['Stemming', 'mining, mined → mine'], ['Lemmatisation', 'better → good (dictionary form)'], ['n-grams', '"not good" kept as one feature']])
    + h('TF-IDF and cosine, worked')
    + p('A term appears 5 times in a document and in 10 of 1000 documents: weight = 5 × log₁₀(1000/10) = <b>10</b>.')
    + pre('d1 = (2, 1, 0, 1)   d2 = (1, 1, 1, 0)\nd1 · d2 = 3      ‖d1‖ = √6      ‖d2‖ = √3\ncos = 3 / √18 = 0.707')
    + h('Levels of sentiment analysis')
    + table([['Level', 'Question'], ['Document', 'Is the whole review positive?'], ['Sentence', 'Which sentences are opinions, and which way?'], ['Aspect', 'Good camera, poor battery']])
    + p('Difficulties: sarcasm, negation, words whose meaning changes with the domain, mixed opinions.')
    + h('Precision and recall example')
    + p('20 documents retrieved, 30 relevant in the collection, 12 in both: precision 0.60, recall 0.40, F = 0.48.'),

  'm5-4': h('Web content mining')
    + p('Extracts information from text, images and tables on pages: wrappers and crawlers collect pages, then classification, clustering and opinion mining are applied.')
    + h('Web structure mining')
    + p('The web is a graph: pages are nodes and hyperlinks are edges. PageRank scores a page high when high-scoring pages link to it. HITS gives each page an <b>authority</b> score (linked to by good hubs) and a <b>hub</b> score (links to good authorities).')
    + h('PageRank, one iteration')
    + pre('links: A → B, C    B → C    C → A        d = 0.85, start 1/3 each\nPR(A) = 0.05 + 0.85 × PR(C)              = 0.333\nPR(B) = 0.05 + 0.85 × PR(A)/2            = 0.192\nPR(C) = 0.05 + 0.85 × (PR(A)/2 + PR(B))  = 0.475')
    + h('Web usage mining')
    + ul(['<b>Preprocess:</b> remove image and bot requests, identify users by cookie or IP, split into sessions (30 minute timeout).', '<b>Discover:</b> association rules (/laptop ⇒ /bag), sequential paths, user clusters.', '<b>Apply:</b> recommendation, better navigation, caching, fraud detection.'])
    + h('Challenges')
    + p('Huge and changing data, duplicate and unreliable pages, mixed formats and user privacy.')
    + exam('Three types with a diagram.', 'PageRank formula and HITS.', 'Usage mining pipeline and applications.'),

  'm5-5': h('Time series')
    + p('A time series has four components: <b>trend</b>, <b>cyclic</b>, <b>seasonal</b> and <b>irregular</b>. A moving average smooths it: for 3, 7, 2, 0, 4, 5 with window 3 the result is 4, 3, 2, 3. Similarity search uses Euclidean distance or dynamic time warping, after reducing dimensions with DFT or wavelets.')
    + h('Sequential patterns')
    + p('Find ordered subsequences above min_sup, such as ⟨phone, then cover, then earphones⟩. GSP works like Apriori; PrefixSpan grows patterns from projected databases without candidates; SPADE uses a vertical format.')
    + h('Graphs and networks')
    + p('Frequent subgraph mining (gSpan, AGM) finds shared structures in chemical compounds. Network mining finds communities, influential nodes and likely future links.')
    + h('Data streams')
    + p('Data arrives continuously and can be read once. Keep a synopsis: reservoir sample, sliding window, histogram or count-min sketch. Answers are approximate, and models must adapt to concept drift.'),

  'm5-6': h('Case study 1: market basket in a supermarket')
    + pre('billing data → clean and group by bill → Apriori (min_sup 2%, min_conf 60%)\n → keep rules with lift > 1 → shelf placement, combo offers → measure sales change')
    + h('Case study 2: loan approval in a bank')
    + pre('applications with known outcome → handle missing income → select attributes\n → decision tree → test by 10-fold cross-validation → score new applicants')
    + h('Case study 3: telecom churn')
    + p('Features: call drops, complaints, recharge gap, plan. Train a classifier, rank customers by churn probability and offer retention plans to the top group. Judge it by recall and precision, not accuracy alone, because churners are few.')
    + h('Issues in applications')
    + ul(['Privacy and consent.', 'Biased training data gives biased decisions.', 'Data quality.', 'Results must be explainable to the user.'])
    + exam('Name the domain and the problem.', 'Data used and preprocessing.', 'Technique and why.', 'Evaluation and business benefit, with a flow diagram.'),

  'cmp-1': h('More pairs')
    + table([['Pair', 'First', 'Second'], ['Database vs warehouse', 'Current, normalised, transactions', 'Historical, dimensional, analysis'], ['Star vs snowflake', 'Denormalised, fewer joins', 'Normalised, less redundancy'], ['Apriori vs FP-growth', 'Candidates, many scans', 'FP-tree, two scans'], ['Classification vs regression', 'Predicts a class', 'Predicts a number'], ['Bagging vs boosting', 'Parallel, equal votes', 'Sequential, weighted votes'], ['Precision vs recall', 'TP / (TP + FP)', 'TP / (TP + FN)'], ['Noise vs outlier', 'Random error, remove it', 'Real but unusual, study it'], ['PageRank vs HITS', 'One score, query-independent', 'Hub and authority, query-dependent']]),
};

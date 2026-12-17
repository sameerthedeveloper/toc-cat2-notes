const Q = (m, q, a) => ({ m, q, a });
const table = (rows) => '<table>' + rows.map((r, i) => '<tr>' + r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('') + '</tr>').join('') + '</table>';

export const T5 = [
  {
    id: 'm5-1', mod: 'm5', title: 'Spatial data mining', pr: 'Very High',
    tags: 'spatial data mining gis raster vector topological spatial association clustering colocation',
    body: `
<div class="def"><b>Spatial data mining</b> discovers patterns from data with location and shape: maps, satellite images, GPS traces. Nearby objects tend to influence each other (spatial autocorrelation).</div>
<h2>Data and relations</h2><p>Vector (points, lines, polygons) and raster (pixel grid). Relations: topological (inside, overlaps, touches), distance (close to) and direction (north of).</p>
<h2>Process</h2>
<pre>Spatial data sources → preprocessing (cleaning, coordinate alignment)
 → spatial database / spatial data warehouse (spatial and non-spatial dimensions)
 → spatial indexing (R-tree) and relationship computation
 → mining → evaluation → map visualisation</pre>
<h2>Techniques</h2>
${table([['Technique', 'Example'], ['Spatial association and co-location', 'close_to(x, school) ∧ close_to(x, park) ⇒ high_price(x)'], ['Spatial clustering', 'Disease hot spots with DBSCAN'], ['Spatial classification', 'Land use from satellite images'], ['Spatial trend analysis', 'House price falls with distance from the city centre'], ['Spatial outlier detection', 'A sensor that differs from its neighbours'], ['Spatial OLAP', 'Roll up rainfall from district to state on a map']])}
<p><b>Applications:</b> urban planning, epidemiology, crime mapping, logistics, environment monitoring.</p>`,
    qa: [Q(8, 'Illustrate spatial data mining and the process of discovering patterns from spatial data.', 'Definition and data types (2), process pipeline (3), three techniques with examples (3).')],
  },
  {
    id: 'm5-2', mod: 'm5', title: 'Multimedia data mining', pr: 'Very High',
    tags: 'multimedia image audio video mining feature extraction similarity search',
    body: `
<p>Mines images, audio, video and graphics. First turn the media into <b>features</b>, then apply classification, clustering or association.</p>
${table([['Media', 'Features', 'Techniques', 'Uses'], ['Image', 'Colour histogram, texture, shape, edges', 'Similarity search, CNN classification, clustering', 'Medical scans, face search'], ['Audio', 'Pitch, loudness, MFCC, rhythm', 'Speech recognition, classification', 'Music recommendation, call analysis'], ['Video', 'Key frames, shots, motion vectors', 'Shot detection, object tracking, event detection', 'Surveillance, sports highlights'], ['Text with media', 'Captions, tags', 'Description-based retrieval', 'Web image search']])}
<p><b>Retrieval:</b> description-based (keywords, tags) versus content-based (the features themselves). <b>Challenges:</b> very large size, high dimensionality, semantic gap between pixels and meaning.</p>`,
    qa: [Q(8, 'Compare and contrast techniques for analysing multimedia data.', 'Table for image, audio and video (features, methods, use) (5), common points and differences (3).')],
  },
  {
    id: 'm5-3', mod: 'm5', title: 'Text mining and sentiment analysis', pr: 'Very High',
    tags: 'text mining bag of words tf idf cosine similarity sentiment analysis stemming stop words information retrieval',
    body: `
<div class="def"><b>Text mining</b> extracts useful information from unstructured text.</div>
<h2>Pipeline</h2>
<pre>Documents → tokenise → lowercase → remove stop words → stem / lemmatise
 → vector (bag of words or TF-IDF) → classify / cluster / find similarity</pre>
<pre>TF-IDF(t, d) = tf(t, d) × log(N / df(t))
cos(d1, d2)  = (d1 · d2) / (‖d1‖ ‖d2‖)          1 = same direction, 0 = nothing shared</pre>
<p><b>Sentiment analysis:</b> text mining finds opinion words (excellent, poor), handles negation (not good) and classifies each review as positive, negative or neutral using a lexicon or a trained classifier (naive Bayes, SVM).</p>
<p>Measures for retrieval: precision = relevant ∩ retrieved / retrieved; recall = relevant ∩ retrieved / relevant; F = 2PR/(P + R).</p>`,
    qa: [
      Q(2, 'How is text mining used in sentiment analysis?', 'Reviews are tokenised and turned into features; a lexicon or classifier then labels each as positive, negative or neutral.'),
      Q(16, 'Represent documents with bag of words and find the most similar pair by cosine similarity.', 'See the solved semester paper, question 14 b.'),
    ],
  },
  {
    id: 'm5-4', mod: 'm5', title: 'Web data mining', pr: 'High',
    tags: 'web mining content structure usage pagerank hits log',
    body: `
${table([['Type', 'Mines', 'Method', 'Use'], ['Web content mining', 'Page text and media', 'Text mining', 'Search, review analysis'], ['Web structure mining', 'Hyperlink graph', 'PageRank, HITS (hubs and authorities)', 'Ranking pages'], ['Web usage mining', 'Server logs, clickstreams', 'Sessions, association rules, sequences', 'Recommendation, site design, fraud']])}
<pre>PageRank:  PR(p) = (1 − d)/N + d × Σ PR(q) / outdegree(q)      (d ≈ 0.85)
Usage mining: log → clean → identify users and sessions → mine patterns → analyse</pre>`,
    qa: [Q(8, 'Explain the types of web mining.', 'Content, structure and usage with input, technique and application for each.')],
  },
  {
    id: 'm5-5', mod: 'm5', title: 'Mining complex data types', pr: 'Important',
    tags: 'complex data types sequence time series graph stream object',
    body: table([['Data type', 'What is mined', 'Technique'], ['Time series', 'Trends, seasonality, similar shapes', 'Moving average, regression, DTW'], ['Sequences (clicks, DNA)', 'Frequent ordered patterns', 'GSP, PrefixSpan, alignment'], ['Graphs and networks', 'Frequent subgraphs, communities', 'gSpan, link analysis'], ['Data streams', 'Patterns in one pass', 'Sliding windows, sketches'], ['Object and relational', 'Patterns across linked tables', 'Multirelational mining'], ['Spatial, multimedia, text, web', 'See the other Module V topics', '']]),
    qa: [Q(8, 'Explain mining of complex data types.', 'Time series, sequences, graphs and streams, each with one example and technique.')],
  },
  {
    id: 'm5-6', mod: 'm5', title: 'Applications and case studies', pr: 'Important',
    tags: 'applications retail banking fraud healthcare telecom education case study',
    body: `
${table([['Domain', 'Task', 'Method'], ['Retail', 'Basket analysis, segmentation', 'Apriori, k-means'], ['Banking', 'Credit scoring, fraud', 'Decision tree, outlier detection'], ['Healthcare', 'Diagnosis, patient groups', 'Classification, hierarchical clustering'], ['Telecom', 'Churn prediction', 'Logistic regression, trees'], ['E-commerce', 'Recommendation', 'Association rules, usage mining'], ['Education', 'At-risk students', 'Classification']])}
<p><b>Case study, fraud detection:</b> collect transactions → clean → features (amount, place, time gap) → cluster normal behaviour → flag outliers → review → retrain.</p>`,
    qa: [Q(8, 'Discuss applications of data mining with a case study.', 'Five domains in a table, then one case study step by step.')],
  },
];

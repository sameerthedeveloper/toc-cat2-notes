const Q = (m, q, a) => ({ m, q, a });
const table = (rows) => '<table>' + rows.map((r, i) => '<tr>' + r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('') + '</tr>').join('') + '</table>';

export const T1 = [
  {
    id: 'm1-1', mod: 'm1', title: 'Data mining basics and data preprocessing', pr: 'Very High',
    tags: 'data mining kdd history evolution structured semi-structured unstructured preprocessing cleaning integration reduction transformation normalization missing noisy inconsistent',
    body: `
<div class="def"><b>Data mining</b> is the extraction of interesting, previously unknown and useful patterns from large amounts of data. It is one step of <b>KDD</b> (knowledge discovery in databases): cleaning → integration → selection → transformation → mining → pattern evaluation → presentation.</div>
<h2>Evolution of data mining technology</h2>
${table([['Period', 'Stage', 'What became possible'], ['1960s', 'Data collection, file systems', 'Storing and totalling records'], ['1970s–80s', 'Relational DBMS, SQL, OLTP', 'Querying and transaction processing'], ['1990s', 'Data warehouses, OLAP, data mining', 'Multidimensional analysis and pattern discovery'], ['2000s', 'Web, stream and text mining', 'Mining semi-structured and unstructured data'], ['2010s on', 'Big data, cloud, machine learning', 'Distributed and real-time mining']])}
<h2>Kinds of data</h2>
${table([['Kind', 'Shape', 'Examples'], ['Structured', 'Fixed schema, rows and columns', 'Bank tables, spreadsheets'], ['Semi-structured', 'Tags or keys, flexible schema', 'XML, JSON, e-mail headers, log files'], ['Unstructured', 'No predefined model', 'Text documents, images, audio, video']])}
<h2>Why preprocess</h2>
<p>Real data is <b>incomplete</b> (missing values: a blank salary), <b>noisy</b> (errors and outliers: age = −10) and <b>inconsistent</b> (age 42 but birth date 2010; "M" in one source, "Male" in another). Poor data gives poor patterns.</p>
<h2>The four tasks</h2>
<h3>1. Cleaning</h3>
<ul><li><b>Missing values:</b> ignore the tuple, fill by hand, use a constant, the mean or median, the class mean, or the most probable value (regression, Bayes, tree).</li><li><b>Noise:</b> binning (smooth by bin means, medians or boundaries), regression, clustering to find outliers.</li><li><b>Inconsistency:</b> data dictionary rules, correction from external sources.</li></ul>
<h3>2. Integration</h3><p>Combine several sources. Problems: entity identification (cust_id = customer_no), redundancy (check with correlation or χ²), tuple duplication, value conflicts (₹ and $).</p>
<h3>3. Reduction</h3><p>A smaller representation giving nearly the same results: data cube aggregation, attribute subset selection, dimensionality reduction (PCA, wavelets), numerosity reduction (histograms, clustering, sampling), compression, discretization.</p>
<h3>4. Transformation</h3><p>Smoothing, aggregation, generalisation, attribute construction and <b>normalisation</b>:</p>
<pre>Min-max:          v' = (v − min) / (max − min) × (new_max − new_min) + new_min
Z-score:          v' = (v − mean) / std_dev
Decimal scaling:  v' = v / 10^j   (smallest j with max |v'| &lt; 1)</pre>
<p><b>Example.</b> Income 73,600 with min 12,000, max 98,000 → min-max to [0,1] = 61,600 / 86,000 = <b>0.716</b>. With mean 54,000, std 16,000 → z = <b>1.225</b>.</p>`,
    qa: [
      Q(2, 'Distinguish between data reduction and data integration.', 'Integration <b>combines</b> data from several sources into one consistent store. Reduction produces a <b>smaller representation</b> of the data that gives (almost) the same analytical results.'),
      Q(2, 'State any two normalisation techniques.', 'Min-max: v′ = (v − min)/(max − min). Z-score: v′ = (v − mean)/σ. (Also decimal scaling: v′ = v/10<sup>j</sup>.)'),
      Q(8, 'Explain the problems of missing, incomplete and inconsistent data.', 'Define each with an example, give the causes (entry errors, faulty sensors, merged sources), their effect on mining, and the cleaning methods listed above.'),
      Q(16, 'Explain data preprocessing techniques.', 'Why preprocess (3), cleaning (4), integration (3), reduction (3), transformation with normalisation formulas and one worked example (3).'),
    ],
  },
  {
    id: 'm1-2', mod: 'm1', title: 'Data warehouse architecture and design', pr: 'High',
    tags: 'data warehouse subject oriented integrated time variant non volatile three tier architecture etl metadata data mart design top down bottom up',
    body: `
<div class="def">A <b>data warehouse</b> is a <b>subject-oriented, integrated, time-variant and non-volatile</b> collection of data that supports management decisions (W. H. Inmon).</div>
<h2>Three-tier architecture</h2>
<pre>Sources (operational DBs, flat files, external)
        │  extract, clean, transform, load (ETL), refresh
        ▼
Bottom tier:  warehouse database server + data marts + metadata
        ▼
Middle tier:  OLAP server (ROLAP / MOLAP / HOLAP)
        ▼
Top tier:     front-end tools: query, reporting, analysis, mining</pre>
<h2>Models</h2>
${table([['Model', 'Meaning'], ['Enterprise warehouse', 'All subjects for the whole organisation'], ['Data mart', 'Subset for one department, such as sales'], ['Virtual warehouse', 'Views over operational databases']])}
<h2>Design</h2>
<p>Views to consider: top-down view, data source view, warehouse view, business query view. Approaches: <b>top-down</b> (enterprise first), <b>bottom-up</b> (marts first), combined. Steps:</p>
<ol><li>Choose the business process (orders, sales).</li><li>Choose the grain (one row per transaction, per day).</li><li>Choose the dimensions (time, item, location).</li><li>Choose the measures (units sold, revenue).</li></ol>`,
    qa: [
      Q(2, 'Define data warehouse.', 'A subject-oriented, integrated, time-variant, non-volatile collection of data supporting decision making.'),
      Q(8, 'Explain the three-tier data warehouse architecture.', 'Draw the three tiers, explain ETL, metadata, data marts, OLAP server types and front-end tools.'),
    ],
  },
  {
    id: 'm1-3', mod: 'm1', title: 'Data cube schemas: star, snowflake, fact constellation', pr: 'High',
    tags: 'data cube multidimensional star snowflake fact constellation galaxy schema dimension table fact table measure cuboid',
    body: `
<div class="def">A <b>data cube</b> views data along several <b>dimensions</b> (time, item, location) with numeric <b>measures</b> (sales) in the cells. With n dimensions there are 2ⁿ cuboids without hierarchies.</div>
<h2>Star schema</h2>
<pre>          time            item
             \\            /
              SALES fact (time_key, item_key, branch_key, loc_key, units, amount)
             /            \\
          branch          location</pre>
<p>One fact table, one <b>denormalised</b> table per dimension. Few joins, fast queries, some redundancy.</p>
<h2>Snowflake schema</h2>
<p>Dimension tables are <b>normalised</b> into more tables (location → city → state; item → supplier). Less redundancy, more joins.</p>
<h2>Fact constellation (galaxy)</h2>
<p><b>Several fact tables</b> (sales, shipping) share dimension tables. Used for enterprise warehouses.</p>
${table([['', 'Star', 'Snowflake', 'Constellation'], ['Fact tables', 'One', 'One', 'Many'], ['Dimensions', 'Denormalised', 'Normalised', 'Shared'], ['Joins', 'Few', 'More', 'Most'], ['Redundancy', 'High', 'Low', 'Depends']])}`,
    qa: [
      Q(2, 'Why is a data cube used in multidimensional analysis?', 'It organises measures by dimensions and pre-computes aggregates, so users can view data from many angles (roll-up, drill-down, slice, dice) quickly.'),
      Q(8, 'Compare star, snowflake and fact constellation schemas.', 'One diagram each and the comparison table.'),
    ],
  },
  {
    id: 'm1-4', mod: 'm1', title: 'OLAP operations', pr: 'Very High',
    tags: 'olap roll-up drill-down slice dice pivot rotate drill across',
    body: `
<p>Take a sales cube with dimensions <b>time</b> (quarter), <b>location</b> (city) and <b>item</b>.</p>
${table([['Operation', 'What it does', 'Example'], ['Roll-up', 'Summarise by climbing a hierarchy or dropping a dimension', 'city → country'], ['Drill-down', 'Go to more detail or add a dimension', 'quarter → month'], ['Slice', 'Fix one dimension to one value', 'time = Q1'], ['Dice', 'Select values on two or more dimensions', '(city = Chennai or Delhi) and (time = Q1 or Q2)'], ['Pivot (rotate)', 'Swap the axes of the view', 'items across, cities down'], ['Drill-across', 'Query two or more fact tables', 'sales against shipping'], ['Drill-through', 'Go from a cube cell to the source rows', 'see the invoices']])}
<pre>Cube (quarter × city × item)
  roll-up on location  → quarter × country × item
  drill-down on time   → month × city × item
  slice time=Q1        → city × item          (2-D)
  dice                 → smaller 3-D sub-cube
  pivot                → item × city</pre>`,
    qa: [Q(8, 'Describe the OLAP operations on a multidimensional data cube.', 'Name the cube and its dimensions, then roll-up, drill-down, slice, dice and pivot, each with a small before/after example.')],
  },
  {
    id: 'm1-5', mod: 'm1', title: 'OLAP versus OLTP', pr: 'Important',
    tags: 'olap oltp transaction analytical difference',
    body: table([['Feature', 'OLTP', 'OLAP'], ['Purpose', 'Daily transactions', 'Decision support, analysis'], ['Users', 'Clerks, customers, DBAs', 'Managers, analysts'], ['Data', 'Current, detailed', 'Historical, summarised'], ['Design', 'ER model, normalised', 'Star or snowflake'], ['Operations', 'Short read and write', 'Complex, mostly read'], ['Records per query', 'Tens', 'Millions'], ['Size', 'GB', 'TB and more'], ['Metric', 'Transaction throughput', 'Query response time']]),
    qa: [Q(2, 'Give two differences between OLTP and OLAP.', 'OLTP runs current day-to-day transactions on normalised data; OLAP analyses historical summarised data on multidimensional schemas.')],
  },
  {
    id: 'm1-6', mod: 'm1', title: 'Supervised and unsupervised learning', pr: 'High',
    tags: 'supervised unsupervised learning classification clustering',
    body: `
${table([['', 'Supervised', 'Unsupervised'], ['Training data', 'Has class labels', 'No labels'], ['Goal', 'Predict a label or value', 'Find structure or groups'], ['Methods', 'Decision tree, Bayes, SVM, kNN, regression', 'k-means, hierarchical, DBSCAN, association rules'], ['Evaluation', 'Accuracy on a test set', 'Cohesion, separation, usefulness'], ['Example', 'Spam or not spam', 'Customer segments']])}`,
    qa: [Q(2, 'Differentiate supervised and unsupervised learning.', 'Supervised learning trains on labelled data to predict labels; unsupervised learning finds groups or patterns in unlabelled data.')],
  },
];

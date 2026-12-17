const Q = (m, q, a) => ({ m, q, a });
const table = (rows) => '<table>' + rows.map((r, i) => '<tr>' + r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('') + '</tr>').join('') + '</table>';

export const T2 = [
  {
    id: 'm2-1', mod: 'm2', title: 'Frequent itemset mining and its challenges', pr: 'Very High',
    tags: 'association rule mining frequent itemset market basket support count closed maximal challenges issues',
    body: `
<div class="def"><b>Association rule mining</b> finds items that occur together, such as {bread} ⇒ {butter}. An itemset is <b>frequent</b> if its support is at least <b>min_sup</b>.</div>
<p><b>Support count</b> of X = number of transactions that contain X. It is found by scanning the database and adding 1 for every transaction containing X. <b>Support</b> = count / total transactions.</p>
<p><b>Closed</b> itemset: no superset has the same support. <b>Maximal</b> frequent itemset: no superset is frequent.</p>
<h2>Two steps</h2><ol><li>Find all frequent itemsets (the expensive step).</li><li>Generate strong rules from them.</li></ol>
<h2>Issues and challenges</h2>
<ul><li>Huge number of candidate itemsets: d items give 2<sup>d</sup> − 1 itemsets.</li><li>Repeated database scans cost I/O.</li><li>Choosing min_sup: too high misses rare but valuable items, too low floods you with rules.</li><li>Too many redundant or uninteresting rules.</li><li>Misleading strong rules (negative correlation).</li><li>Sparse, high-dimensional data; multilevel, quantitative and incremental data.</li><li>Memory limits for candidate counting.</li></ul>`,
    qa: [
      Q(2, 'How is support count estimated in a transactional database?', 'Scan the database and count the transactions that contain every item of the itemset. Support = that count / total number of transactions.'),
      Q(8, 'Discuss the issues and challenges in association rule mining.', 'Define the task (2), then six challenges with one line of remedy each (6): candidates → pruning, FP-growth; scans → hashing, partitioning; min_sup → multiple supports; rule flood → constraints, closed itemsets; misleading rules → lift, χ².'),
    ],
  },
  {
    id: 'm2-2', mod: 'm2', title: 'Apriori algorithm with numerical example', pr: 'Very High',
    tags: 'apriori candidate generation join prune level wise numerical',
    body: `
<div class="def"><b>Apriori property:</b> every non-empty subset of a frequent itemset is also frequent. So a candidate with an infrequent subset can be pruned.</div>
<h2>Algorithm</h2>
<pre>L1 = frequent 1-itemsets
for k = 2; L(k−1) not empty; k++
    Ck = join L(k−1) with itself          (join step)
    remove c in Ck with an infrequent (k−1)-subset   (prune step: candidate reduction)
    scan D and count each c
    Lk = candidates with count ≥ min_sup
return union of Lk</pre>
<h2>Worked example (min support count = 2)</h2>
${table([['TID', 'Items'], ['T100', 'I1, I2, I5'], ['T200', 'I2, I4'], ['T300', 'I2, I3'], ['T400', 'I1, I2, I4'], ['T500', 'I1, I3'], ['T600', 'I2, I3'], ['T700', 'I1, I3'], ['T800', 'I1, I2, I3, I5'], ['T900', 'I1, I2, I3']])}
<pre>L1: I1:6  I2:7  I3:6  I4:2  I5:2
C2 counts: I1I2:4  I1I3:4  I1I4:1  I1I5:2  I2I3:4  I2I4:2  I2I5:2  I3I4:0  I3I5:1  I4I5:0
L2: I1I2, I1I3, I1I5, I2I3, I2I4, I2I5
C3 after join and prune: {I1,I2,I3}, {I1,I2,I5}
L3: {I1,I2,I3}:2   {I1,I2,I5}:2
C4: {I1,I2,I3,I5} pruned because {I2,I3,I5} is not frequent → stop</pre>`,
    qa: [
      Q(2, 'Where is candidate reduction applied?', 'In the <b>prune step</b> of Apriori: any candidate k-itemset having an infrequent (k−1)-subset is removed before counting.'),
      Q(16, 'Explain the Apriori algorithm with an example.', 'Apriori property (2), pseudocode (4), worked table with C1, L1, C2, L2, C3, L3 (7), rules from one L3 itemset (3).'),
    ],
  },
  {
    id: 'm2-3', mod: 'm2', title: 'Generating association rules', pr: 'High',
    tags: 'generate rules confidence subsets strong rules',
    body: `
<p>For every frequent itemset l and every non-empty proper subset s, output <b>s ⇒ (l − s)</b> if confidence = sup(l)/sup(s) ≥ min_conf.</p>
<p>For l = {I1, I2, I5} (count 2), min_conf = 70%:</p>
${table([['Rule', 'Confidence', 'Strong?'], ['I1∧I2 ⇒ I5', '2/4 = 50%', 'No'], ['I1∧I5 ⇒ I2', '2/2 = 100%', 'Yes'], ['I2∧I5 ⇒ I1', '2/2 = 100%', 'Yes'], ['I1 ⇒ I2∧I5', '2/6 = 33%', 'No'], ['I2 ⇒ I1∧I5', '2/7 = 29%', 'No'], ['I5 ⇒ I1∧I2', '2/2 = 100%', 'Yes']])}`,
    qa: [Q(8, 'How are association rules generated from frequent itemsets?', 'State the confidence condition, then list all rules of one 3-itemset with their confidences and pick the strong ones.')],
  },
  {
    id: 'm2-4', mod: 'm2', title: 'Support, confidence and interestingness measures', pr: 'Very High',
    tags: 'support confidence lift chi square all confidence cosine kulczynski pattern evaluation interestingness',
    body: `
<pre>support(A ⇒ B)    = P(A ∪ B)
confidence(A ⇒ B) = P(B | A) = sup(A ∪ B) / sup(A)
lift(A, B)        = P(A ∪ B) / (P(A) P(B))      1 independent, &gt;1 positive, &lt;1 negative
χ²                = Σ (observed − expected)² / expected
all_confidence    = sup(A ∪ B) / max(sup(A), sup(B))
max_confidence    = max(P(A|B), P(B|A))
cosine            = P(A ∪ B) / √(P(A) P(B))
Kulczynski        = ½ (P(A|B) + P(B|A))</pre>
<h2>Why support and confidence are not enough</h2>
<p>10,000 transactions: games 6000, videos 7500, both 4000. Rule games ⇒ videos has support 40% and confidence 66%, yet overall P(videos) = 75%. <b>lift</b> = 0.40 / (0.60 × 0.75) = <b>0.89</b> &lt; 1, so the two are negatively correlated.</p>
<p>Lift and χ² are affected by null transactions; all_confidence, cosine and Kulczynski are <b>null-invariant</b>.</p>`,
    qa: [Q(16, 'Discuss any four pattern evaluation methods to assess the interestingness of patterns.', 'Why needed with the games/videos example (4), then lift, χ², all_confidence, cosine (or Kulczynski) with formula, meaning and calculation (12).')],
  },
  {
    id: 'm2-5', mod: 'm2', title: 'Improving the efficiency of Apriori', pr: 'Very High',
    tags: 'hash based transaction reduction partitioning sampling dynamic itemset counting fp growth',
    body: `
${table([['Technique', 'Idea', 'Gain'], ['Hash-based counting', 'While counting 1-itemsets, hash every 2-itemset into buckets; a bucket below min_sup removes its pairs', 'Much smaller C2'], ['Transaction reduction', 'A transaction with no frequent k-itemset is dropped from later scans', 'Smaller database each pass'], ['Partitioning', 'Split D into parts that fit memory; a global frequent itemset is frequent in at least one part', 'Only 2 scans'], ['Sampling', 'Mine a random sample with a lower min_sup', 'Speed, small risk of misses'], ['Dynamic itemset counting', 'Add new candidates at checkpoints during a scan', 'Fewer scans'], ['FP-growth', 'Compress D into an FP-tree and mine it without candidate generation', 'No candidates, 2 scans']])}`,
    qa: [Q(8, 'Explain any two techniques to improve the efficiency of Apriori.', 'Choose hash-based counting and partitioning: idea, steps, small example and benefit for each (4 + 4).')],
  },
  {
    id: 'm2-6', mod: 'm2', title: 'Association and correlation', pr: 'High',
    tags: 'correlation analysis lift chi square misleading rules',
    body: `
<p>Extend rules with a correlation measure: <b>A ⇒ B [support, confidence, correlation]</b>.</p>
<pre>Contingency (10,000):    game    no game
   video                 4000    3500     7500
   no video              2000     500     2500
                         6000    4000
expected(game, video) = 6000 × 7500 / 10000 = 4500
χ² = 500²/4500 + 500²/3000 + 500²/1500 + 500²/1000 = 555.6
lift = 0.89  → negatively correlated</pre>`,
    qa: [Q(2, 'What does a lift value below 1 mean?', 'The two itemsets are negatively correlated: buying one makes the other less likely.')],
  },
];

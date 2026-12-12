/* Revision appendix: one-line definitions, formulas and comparisons across all five modules. */
const Q = (m, q, a) => ({ m, q, a });

export const TAPX = [
{ id: 'apx', mod: 'apx', title: 'Revision: definitions, formulas, comparisons', pr: 'Very High', tags: 'revision appendix formulas definitions two mark checklist exam day',
body: `
<p>Read this the evening before and again on the morning of the exam. Every line is a 2-mark answer.</p>
<h2>Two-mark definitions</h2>
<table><tr><th>Term</th><th>Answer</th></tr>
<tr><td>Artificial Intelligence</td><td>Machines and programs that perform tasks needing human intelligence: learning, reasoning, problem solving, perception, language.</td></tr>
<tr><td>Intelligent agent</td><td>Perceives its environment through sensors and acts on it through actuators to achieve goals.</td></tr>
<tr><td>Rational agent</td><td>Chooses the action expected to maximise its performance measure.</td></tr>
<tr><td>PEAS</td><td>Performance measure, Environment, Actuators, Sensors.</td></tr>
<tr><td>Problem space</td><td>All states reachable from the initial state, with the actions between them.</td></tr>
<tr><td>Problem formulation</td><td>Initial state, actions, transition model, goal test, path cost.</td></tr>
<tr><td>AND-OR graph</td><td>AND: all children must be solved. OR: any one child is enough.</td></tr>
<tr><td>Supervised / unsupervised learning</td><td>Learn from labelled data to predict / find structure in unlabelled data.</td></tr>
<tr><td>Reinforcement learning</td><td>Learn actions from rewards and penalties.</td></tr>
<tr><td>Heuristic</td><td>h(n), an estimate of the cost from n to the goal; guides search.</td></tr>
<tr><td>Admissible heuristic</td><td>Never overestimates: h(n) ≤ h*(n).</td></tr>
<tr><td>Generate and test</td><td>Generate a candidate, test it against the goal, repeat.</td></tr>
<tr><td>Local maximum / plateau</td><td>Better than neighbours but not globally best / flat area with no direction of improvement.</td></tr>
<tr><td>Simulated annealing</td><td>Local search that accepts worse moves with probability e^(−ΔE/T) while T falls.</td></tr>
<tr><td>Knowledge base</td><td>Stored facts and rules the agent reasons with.</td></tr>
<tr><td>Inference engine</td><td>Applies rules to the knowledge base to derive new facts.</td></tr>
<tr><td>Four components of a KB system</td><td>Knowledge base, inference engine, user interface, knowledge acquisition (with working memory and explanation facility in an expert system).</td></tr>
<tr><td>Unification</td><td>Finding a substitution that makes two logical expressions identical; used to apply rules to specific facts in predicate logic.</td></tr>
<tr><td>Forward / backward chaining</td><td>Data-driven from facts to conclusions / goal-driven from a goal back to facts.</td></tr>
<tr><td>Hierarchical planning</td><td>Break a high-level task into subtasks repeatedly until primitive actions remain (HTN).</td></tr>
<tr><td>Temporal logic in planning</td><td>States properties over time (eventually, always, next, until), needed to specify ordering, deadlines and safety.</td></tr>
<tr><td>Mutex</td><td>Two actions or propositions in a planning graph level that cannot hold together.</td></tr>
<tr><td>Game tree</td><td>Tree of positions with alternating MAX and MIN levels and utilities at the leaves.</td></tr>
<tr><td>Zero-sum game</td><td>One player’s gain equals the other’s loss.</td></tr>
<tr><td>Alpha-beta pruning</td><td>Minimax with bounds that skips branches once α ≥ β.</td></tr>
<tr><td>Expert system</td><td>Program with an expert’s knowledge of a narrow domain plus inference and explanation.</td></tr>
<tr><td>Fuzzy logic</td><td>Truth values between 0 and 1.</td></tr></table>
<h2>Formulas</h2>
<table><tr><th>Item</th><th>Formula</th></tr>
<tr><td>UCS</td><td>f(n) = g(n)</td></tr>
<tr><td>Greedy best-first</td><td>f(n) = h(n)</td></tr>
<tr><td>A*</td><td>f(n) = g(n) + h(n)</td></tr>
<tr><td>Admissible / consistent</td><td>h(n) ≤ h*(n) / h(n) ≤ c(n,a,n′) + h(n′)</td></tr>
<tr><td>Simulated annealing</td><td>P = e^(−ΔE/T), accept if ΔE ≤ 0</td></tr>
<tr><td>Alpha-beta cut</td><td>prune when α ≥ β</td></tr>
<tr><td>TSP dynamic programming</td><td>g(i,S) = min over j in S of c(i,j) + g(j, S − {j})</td></tr>
<tr><td>Fuzzy AND, OR, NOT</td><td>min, max, 1 − μ</td></tr>
<tr><td>Makespan</td><td>max of the completion times of all jobs</td></tr></table>
<h2>Complexity table</h2>
<table><tr><th></th><th>BFS</th><th>UCS</th><th>DFS</th><th>DLS</th><th>IDS</th><th>A*</th><th>Minimax</th><th>Alpha-beta (best)</th></tr>
<tr><td>Time</td><td>bᵈ</td><td>b^(1+C*/ε)</td><td>bᵐ</td><td>bˡ</td><td>bᵈ</td><td>exp.</td><td>bᵐ</td><td>b^(m/2)</td></tr>
<tr><td>Space</td><td>bᵈ</td><td>same</td><td>bm</td><td>bl</td><td>bd</td><td>exp.</td><td>bm</td><td>bm</td></tr>
<tr><td>Complete</td><td>Yes</td><td>Yes</td><td>No</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Optimal</td><td>Equal cost</td><td>Yes</td><td>No</td><td>No</td><td>Equal cost</td><td>Yes*</td><td>Yes</td><td>Yes</td></tr></table>
<p class="mini">* with an admissible (tree) or consistent (graph) heuristic.</p>
<h2>Frequent comparisons to be able to draw</h2>
<ul><li>BFS vs DFS; greedy vs A*; hill climbing vs simulated annealing; minimax vs alpha-beta.</li><li>Supervised vs unsupervised learning.</li><li>Propositional vs predicate logic; forward vs backward chaining; semantic network vs frame.</li><li>Deductive, inductive, abductive reasoning.</li><li>Forward vs backward planning; linear vs non-linear planning; conditional vs reactive planning.</li><li>Rule-based, frame-based and fuzzy expert systems.</li></ul>
<h2>Answer pattern by marks</h2>
<table><tr><th>Marks</th><th>Write</th></tr>
<tr><td>2</td><td>Definition in one or two lines, an example if it fits.</td></tr>
<tr><td>8</td><td>Definition, diagram or table, steps, one example, one advantage and limitation.</td></tr>
<tr><td>16</td><td>All of the above, with a complete worked problem: every row of the trace or table shown.</td></tr></table>
<h2>Exam-day checklist (14 Dec, 9:15 to 12:30)</h2>
<ol><li>Read the whole paper once, 5 minutes. Pick the OR choices you can do fully.</li><li>Part A: 20 marks, about 25 minutes, two lines each.</li><li>Part B: 64 marks, about 2 hours, 30 minutes per 16-mark question. Do worked problems (search, TSP, game tree) carefully; write theory crisply.</li><li>Part C: 16 marks, 30 minutes.</li><li>Keep 10 minutes to check that every diagram is labelled and every trace table has its final answer written.</li></ol>`,
qa: [
Q(2, 'Name the formula that A* uses to choose the node to expand.', 'f(n) = g(n) + h(n).'),
] },
];

/* Semester end examination, December 2025 (04/12/2025 FN). CSD 3102 Artificial Intelligence Techniques, 100 marks, 3 hours. Solved. */
const pre = (s) => `<pre>${s}</pre>`;

export const SEM = [
{ part: 'Part A · 10 × 2 = 20 marks', qs: [
{ n: '1', m: 2, kl: 'CO1 KL1', q: 'What is meant by “problem space” in AI?', a: `<p>The problem space is the set of all states that can be reached from the initial state by applying legal actions, together with the transitions between them. Solving a problem means searching this space for a path from the initial state to a goal state. Example: the 9!/2 = 181,440 reachable boards of the 8-puzzle.</p>` },
{ n: '2', m: 2, kl: 'CO1 KL1', q: 'Define intelligent agent.', a: `<p>An intelligent agent perceives its environment through <b>sensors</b> and acts on it through <b>actuators</b>, choosing actions that achieve its goals. A rational agent picks the action expected to maximise its performance measure. Example: a robot vacuum cleaner.</p>` },
{ n: '3', m: 2, kl: 'CO2 KL2', q: 'Distinguish between breadth-first search and depth-first search.', a: `<table><tr><th></th><th>BFS</th><th>DFS</th></tr><tr><td>Frontier</td><td>Queue (FIFO)</td><td>Stack (LIFO)</td></tr><tr><td>Expands</td><td>Shallowest node first</td><td>Deepest node first</td></tr><tr><td>Complete / optimal</td><td>Yes / yes for equal costs</td><td>No / no</td></tr><tr><td>Time / space</td><td>O(bᵈ) / O(bᵈ)</td><td>O(bᵐ) / O(bm)</td></tr></table>` },
{ n: '4', m: 2, kl: 'CO2 KL2', q: 'Why are heuristics useful when solving problems using search algorithms?', a: `<p>A heuristic h(n) estimates the cost from n to the goal, so the search expands the most promising nodes first. This cuts the number of nodes generated, saves time and memory, and makes large state spaces solvable, usually at little or no loss in solution quality.</p>` },
{ n: '5', m: 2, kl: 'CO3 KL1', q: 'What is the purpose of unification in predicate logic?', a: `<p>Unification finds a substitution that makes two logical expressions identical, so that general rules can be applied to specific facts. Example: Knows(John, x) and Knows(John, Mary) unify with θ = {x/Mary}. It is the core of lifted inference, resolution and backward chaining.</p>` },
{ n: '6', m: 2, kl: 'CO3 KL1', q: 'Mention the four components of a knowledge-based system.', a: `<p><b>1. Knowledge base</b> (facts and rules), <b>2. inference engine</b> (derives new facts), <b>3. user interface</b> (input and output), <b>4. knowledge acquisition module</b> (adds and updates knowledge). A working memory and an explanation facility are added in expert systems.</p>` },
{ n: '7', m: 2, kl: 'CO4 KL2', q: 'How hierarchical planning is described?', a: `<p>A high-level task is described as an abstract action and is repeatedly <b>decomposed</b>, by methods, into subtasks until only primitive executable actions remain (a Hierarchical Task Network, HTN). Example: Build house → get permit, build structure, finish interior; Build structure → foundation, walls, roof.</p>` },
{ n: '8', m: 2, kl: 'CO4 KL1', q: 'State the necessity of temporal logic in planning.', a: `<p>Temporal logic states properties over time (next X, eventually F, always G, until U). Planning needs it to specify <b>ordering, deadlines and safety conditions</b> (“always keep the arm safe”, “eventually deliver the parcel”) and to check that a plan satisfies them.</p>` },
{ n: '9', m: 2, kl: 'CO5 KL1', q: 'Which mechanism is used to apply rules in a rule-based expert system?', a: `<p>The <b>inference engine</b>, which matches the rules against the facts in working memory and fires them by <b>forward chaining</b> (data-driven) or <b>backward chaining</b> (goal-driven), using conflict resolution to choose among the applicable rules.</p>` },
{ n: '10', m: 2, kl: 'CO5 KL1', q: 'List any two types of games in AI.', a: `<p>(1) Deterministic, perfect-information games such as chess and tic-tac-toe. (2) Games of chance such as backgammon (also poker for imperfect information; zero-sum and non-zero-sum games).</p>` },
] },

{ part: 'Part B · 4 × 16 = 64 marks', qs: [
{ n: '11a (i)', m: 8, kl: 'CO1 KL2', q: 'Discuss any two types of agent programs with a suitable diagram.', a: `<p><b>Agent program</b> = the code that maps a percept to an action. Two types are described below.</p>
<h3>1. Simple reflex agent (4 marks)</h3>
<p>Selects the action from the <b>current percept only</b>, through condition–action rules: IF the car in front is braking THEN brake.</p>
<div data-w="diag:reflex"></div>
<p><b>Working:</b> sensors give the percept, the agent forms “what the world is like now”, a matching rule gives the action, actuators carry it out. <b>Example:</b> thermostat, automatic door, vacuum agent “if dirty then suck”. <b>Limit:</b> no memory, so it fails and can loop in a partially observable environment.</p>
<h3>2. Goal-based agent (4 marks)</h3>
<p>Keeps a <b>model</b> of the world and a <b>goal</b>, and chooses the action whose predicted result moves it towards the goal, by search or planning.</p>
<div data-w="diag:goalagent"></div>
<p><b>Working:</b> update the state from the percept, predict “what happens if I do action A”, test against the goals, choose the action. <b>Example:</b> route planner, delivery robot. <b>Advantage:</b> flexible; change the goal and the behaviour changes. <b>Limit:</b> needs search, which can be slow; a goal only separates “achieved” from “not achieved”.</p>
<p>The other types are the model-based reflex agent, the utility-based agent (maximises expected utility) and the learning agent (critic, learning element, performance element, problem generator).</p>` },
{ n: '11a (ii)', m: 8, kl: 'CO1 KL2', q: 'Compare and contrast supervised and unsupervised learning techniques.', a: `<table><tr><th></th><th>Supervised learning</th><th>Unsupervised learning</th></tr>
<tr><td>Training data</td><td>Labelled: input and the correct output</td><td>Unlabelled: input only</td></tr>
<tr><td>Goal</td><td>Learn a mapping to predict outputs for new inputs</td><td>Discover hidden structure or groups</td></tr>
<tr><td>Feedback</td><td>Direct, from labels</td><td>None</td></tr>
<tr><td>Main tasks</td><td>Classification, regression</td><td>Clustering, association, dimensionality reduction</td></tr>
<tr><td>Algorithms</td><td>Decision tree, k-NN, SVM, linear and logistic regression, neural network</td><td>k-means, hierarchical clustering, PCA, Apriori</td></tr>
<tr><td>Evaluation</td><td>Accuracy, precision, recall against known labels</td><td>Cluster quality, no ground truth</td></tr>
<tr><td>Cost</td><td>Labels are expensive to obtain</td><td>Data is cheap, results harder to interpret</td></tr>
<tr><td>Example</td><td>Spam detection, house price prediction</td><td>Customer segmentation</td></tr></table>
<p><b>Similarities:</b> both learn from data, both need cleaning and feature selection, and both can overfit. <b>Third type:</b> reinforcement learning learns from rewards and penalties.</p>` },
{ n: '11b', m: 16, kl: 'CO1 KL3', or: true, q: 'Consider the given graph where A is the starting node. Find the shortest path and the total cost using the Travelling Salesman Problem by dynamic approach. (Edges: A–B 12, A–C 10, A–D 19, A–E 8, B–C 3, B–D 7, B–E 6, C–D 2, C–E 20, D–E 4.)', a: `<p><b>Reading the figure.</b> Complete graph on A, B, C, D, E; every edge is two-way with the cost printed on it. Say this in the exam.</p>
<table><tr><th>cost</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr><tr><td>A</td><td>0</td><td>12</td><td>10</td><td>19</td><td>8</td></tr><tr><td>B</td><td>12</td><td>0</td><td>3</td><td>7</td><td>6</td></tr><tr><td>C</td><td>10</td><td>3</td><td>0</td><td>2</td><td>20</td></tr><tr><td>D</td><td>19</td><td>7</td><td>2</td><td>0</td><td>4</td></tr><tr><td>E</td><td>8</td><td>6</td><td>20</td><td>4</td><td>0</td></tr></table>
<p><b>Recurrence (Held–Karp).</b> g(i, S) = cost of the cheapest path that starts at i, visits every city of S once and ends at A.</p>${pre(`g(i, ∅) = c(i, A)
g(i, S) = min over j ∈ S of [ c(i, j) + g(j, S − {j}) ]
answer  = g(A, {B, C, D, E})`)}
<p><b>Step 1: S = ∅.</b> g(B,∅) = 12, g(C,∅) = 10, g(D,∅) = 19, g(E,∅) = 8.</p>
<p><b>Step 2: |S| = 1.</b></p>${pre(`g(B,{C}) = 3 + 10 = 13      g(B,{D}) = 7 + 19 = 26      g(B,{E}) = 6 + 8  = 14
g(C,{B}) = 3 + 12 = 15      g(C,{D}) = 2 + 19 = 21      g(C,{E}) = 20 + 8 = 28
g(D,{B}) = 7 + 12 = 19      g(D,{C}) = 2 + 10 = 12      g(D,{E}) = 4 + 8  = 12
g(E,{B}) = 6 + 12 = 18      g(E,{C}) = 20 + 10 = 30     g(E,{D}) = 4 + 19 = 23`)}
<p><b>Step 3: |S| = 2</b> (minimum shown, then the city chosen).</p>${pre(`g(B,{C,D}) = min(3+g(C,{D})=24, 7+g(D,{C})=19) = 19  via D
g(B,{C,E}) = min(3+g(C,{E})=31, 6+g(E,{C})=36) = 31  via C
g(B,{D,E}) = min(7+g(D,{E})=19, 6+g(E,{D})=29) = 19  via D
g(C,{B,D}) = min(3+g(B,{D})=29, 2+g(D,{B})=21) = 21  via D
g(C,{B,E}) = min(3+g(B,{E})=17, 20+g(E,{B})=38) = 17 via B
g(C,{D,E}) = min(2+g(D,{E})=14, 20+g(E,{D})=43) = 14 via D
g(D,{B,C}) = min(7+g(B,{C})=20, 2+g(C,{B})=17) = 17  via C
g(D,{B,E}) = min(7+g(B,{E})=21, 4+g(E,{B})=22) = 21  via B
g(D,{C,E}) = min(2+g(C,{E})=30, 4+g(E,{C})=34) = 30  via C
g(E,{B,C}) = min(6+g(B,{C})=19, 20+g(C,{B})=35) = 19  via B
g(E,{B,D}) = min(6+g(B,{D})=32, 4+g(D,{B})=23) = 23  via D
g(E,{C,D}) = min(20+g(C,{D})=41, 4+g(D,{C})=16) = 16  via D`)}
<p><b>Step 4: |S| = 3.</b></p>${pre(`g(B,{C,D,E}) = min(3+g(C,{D,E})=17, 7+g(D,{C,E})=37, 6+g(E,{C,D})=22) = 17  via C
g(C,{B,D,E}) = min(3+g(B,{D,E})=22, 2+g(D,{B,E})=23, 20+g(E,{B,D})=43) = 22 via B
g(D,{B,C,E}) = min(7+g(B,{C,E})=38, 2+g(C,{B,E})=19, 4+g(E,{B,C})=23) = 19 via C
g(E,{B,C,D}) = min(6+g(B,{C,D})=25, 20+g(C,{B,D})=41, 4+g(D,{B,C})=21) = 21 via D`)}
<p><b>Step 5: answer.</b></p>${pre(`g(A,{B,C,D,E}) = min( c(A,B)+g(B,{C,D,E}) = 12 + 17 = 29,
                     c(A,C)+g(C,{B,D,E}) = 10 + 22 = 32,
                     c(A,D)+g(D,{B,C,E}) = 19 + 19 = 38,
                     c(A,E)+g(E,{B,C,D}) =  8 + 21 = 29 ) = 29`)}
<p><b>Trace the tour.</b> A → B (g(B,{C,D,E}) via C) → C (g(C,{D,E}) via D) → D (g(D,{E}) via E) → E → A.</p>
<p><b>Shortest tour: A → B → C → D → E → A, total cost 12 + 3 + 2 + 4 + 8 = 29.</b> (The reverse tour A → E → D → C → B → A also costs 29. I checked this against all 24 possible tours.)</p>
<p class="mini">Marks: recurrence 2, tables for sizes 0 to 3 10, final min 2, tour and cost 2.</p>` },
{ n: '12a (i)', m: 8, kl: 'CO2 KL3', q: 'Find the shortest path from the initial (starting) node N₁ to the goal node N₅ using A* Search algorithm.', a: `<p><b>Reading the figure.</b> Edges (directed): N₁→N₂ 5, N₁→N₄ 5, N₂→N₄ 2, N₂→N₃ 3, N₄→N₅ 7, N₃→N₅ 3. Heuristic h: N₁ 10, N₂ 9, N₃ 4, N₄ 8, N₅ 0.</p>
<div data-w="diag:astarpaper"></div>
<p>f(n) = g(n) + h(n). Expand the node with the lowest f in OPEN.</p>
<table><tr><th>Step</th><th>Expand (g, f)</th><th>Successors: g, f</th><th>OPEN after (f)</th></tr>
<tr><td>1</td><td>N₁ (0, 10)</td><td>N₂: 5, 14 · N₄: 5, 13</td><td>N₄ 13, N₂ 14</td></tr>
<tr><td>2</td><td>N₄ (5, 13)</td><td>N₅: 12, 12</td><td>N₅ 12, N₂ 14</td></tr>
<tr><td>3</td><td>N₅ (12, 12)</td><td>goal selected for expansion</td><td>stop</td></tr></table>
<p><b>Path found by A*: N₁ → N₄ → N₅, cost 5 + 7 = 12.</b></p>
<p><b>Important remark.</b> The given heuristic is <b>not admissible</b>: h(N₂) = 9 but the true cost from N₂ to N₅ is 6 (N₂→N₃→N₅), h(N₄) = 8 but the true cost is 7, h(N₃) = 4 but the true cost is 3. Because h overestimates, A* is not guaranteed to be optimal, and here a cheaper path exists: <b>N₁ → N₂ → N₃ → N₅ costs 5 + 3 + 3 = 11</b>. Write the A* answer (12) as the algorithm’s result, then add this note to show you understand the optimality condition h(n) ≤ h*(n). If the examiner asks for the true shortest path, it is N₁ → N₂ → N₃ → N₅ with cost 11.</p>` },
{ n: '12a (ii)', m: 8, kl: 'CO2 KL3', q: 'Perform a DFS traversal on the given 18-node graph starting from the initial node A and continue until reaching the goal node R.', a: `<p><b>Reading the figure.</b> A → B, C, D; B → E, F; C → G; D → H; E → I; F → J, K; G → L; H → M, N; K → O, P; L → Q; N → R. Children are taken left to right.</p>
<div data-w="diag:dfspaper"></div>
<p>DFS uses a stack. Push the children so that the leftmost is on top; pop, test the goal, push the children.</p>
<table><tr><th>Step</th><th>Pop (visit)</th><th>Stack after (top first)</th></tr>
<tr><td>1</td><td>A</td><td>B, C, D</td></tr>
<tr><td>2</td><td>B</td><td>E, F, C, D</td></tr>
<tr><td>3</td><td>E</td><td>I, F, C, D</td></tr>
<tr><td>4</td><td>I (leaf, backtrack)</td><td>F, C, D</td></tr>
<tr><td>5</td><td>F</td><td>J, K, C, D</td></tr>
<tr><td>6</td><td>J (leaf, backtrack)</td><td>K, C, D</td></tr>
<tr><td>7</td><td>K</td><td>O, P, C, D</td></tr>
<tr><td>8</td><td>O (leaf, backtrack)</td><td>P, C, D</td></tr>
<tr><td>9</td><td>P (leaf, backtrack)</td><td>C, D</td></tr>
<tr><td>10</td><td>C</td><td>G, D</td></tr>
<tr><td>11</td><td>G</td><td>L, D</td></tr>
<tr><td>12</td><td>L</td><td>Q, D</td></tr>
<tr><td>13</td><td>Q (leaf, backtrack)</td><td>D</td></tr>
<tr><td>14</td><td>D</td><td>H</td></tr>
<tr><td>15</td><td>H</td><td>M, N</td></tr>
<tr><td>16</td><td>M (leaf, backtrack)</td><td>N</td></tr>
<tr><td>17</td><td>N</td><td>R</td></tr>
<tr><td>18</td><td>R</td><td><b>goal reached</b></td></tr></table>
<p><b>Order of traversal:</b> A, B, E, I, F, J, K, O, P, C, G, L, Q, D, H, M, N, R.</p>
<p><b>Path from A to R:</b> A → D → H → N → R. All 18 nodes are visited because R is the last node in the left-to-right order. Time O(bᵐ), space O(bm).</p>` },
{ n: '12b', m: 16, kl: 'CO2 KL3', or: true, q: 'Apply a simulated annealing algorithm to solve an N-Queens problem with suitable example.', a: `<h3>1. Problem and idea (3 marks)</h3>
<p><b>N-Queens:</b> place N queens on an N × N board so that no two share a row, column or diagonal. <b>Simulated annealing (SA)</b> is a local search that accepts a better move always and a worse move with probability e^(−ΔE/T), where the temperature T is lowered gradually. It is named after annealing in metallurgy: heat, then cool slowly. Hill climbing gets stuck in local minima; SA escapes them early (high T) and settles later (low T).</p>
<h3>2. Formulation for 4-Queens (3 marks)</h3>
<ul><li><b>State:</b> one queen in each column; the state is the row of each queen, e.g. (1,1,2,3).</li><li><b>Cost E(s):</b> number of pairs of queens that attack each other. Goal: E = 0.</li><li><b>Neighbour:</b> pick a random column and move its queen to a different random row.</li><li><b>Schedule:</b> T₀ = 3, T ← 0.8·T each iteration.</li><li><b>Acceptance:</b> ΔE = E(new) − E(current); if ΔE ≤ 0 accept; else accept if a random u in [0,1) is below P = e^(−ΔE/T).</li></ul>
<h3>3. Algorithm (3 marks)</h3>${pre(`current ← random board;  T ← T0
repeat
   if E(current) = 0: return current
   next ← random neighbour of current
   ΔE ← E(next) − E(current)
   if ΔE ≤ 0 or random() < e^(−ΔE/T): current ← next
   T ← 0.8 × T
until T is very small`)}
<h3>4. Worked run (5 marks)</h3>
<p>Start (1,1,2,3): rows by column. Attacking pairs: columns 1–2 (same row), 2–3, 2–4 and 3–4 (diagonals), so E = 4. The random numbers are fixed here so the run can be followed.</p>
<table><tr><th>It.</th><th>Current (E)</th><th>T</th><th>Move</th><th>E new</th><th>ΔE</th><th>P = e^(−ΔE/T)</th><th>u</th><th>Result</th></tr>
<tr><td>1</td><td>(1,1,2,3) (4)</td><td>3.00</td><td>col 4 → row 2</td><td>3</td><td>−1</td><td>1</td><td>–</td><td>accept (better)</td></tr>
<tr><td>2</td><td>(1,1,2,2) (3)</td><td>2.40</td><td>col 2 → row 2</td><td>4</td><td>+1</td><td>0.66</td><td>0.19</td><td>accept (worse, u &lt; P)</td></tr>
<tr><td>3</td><td>(1,2,2,2) (4)</td><td>1.92</td><td>col 1 → row 2</td><td>6</td><td>+2</td><td>0.35</td><td>0.81</td><td><b>reject</b> (u &gt; P)</td></tr>
<tr><td>4</td><td>(1,2,2,2) (4)</td><td>1.54</td><td>col 3 → row 1</td><td>5</td><td>+1</td><td>0.52</td><td>0.44</td><td>accept (worse)</td></tr>
<tr><td>5</td><td>(1,2,1,2) (5)</td><td>1.23</td><td>col 1 → row 2</td><td>5</td><td>0</td><td>1</td><td>–</td><td>accept (equal)</td></tr>
<tr><td>6</td><td>(2,2,1,2) (5)</td><td>0.98</td><td>col 2 → row 4</td><td>3</td><td>−2</td><td>1</td><td>–</td><td>accept (better)</td></tr>
<tr><td>7</td><td>(2,4,1,2) (3)</td><td>0.79</td><td>col 4 → row 3</td><td>0</td><td>−3</td><td>1</td><td>–</td><td>accept (better)</td></tr></table>
<p>Final state <b>(2,4,1,3), E = 0</b>: a solution.</p>${pre(`. . Q .      column 1 row 2, column 2 row 4,
Q . . .      column 3 row 1, column 4 row 3
. . . Q
. Q . .`)}
<p>Iterations 2 and 4 accepted worse moves, which a hill climber would refuse; that is how SA crosses a bad region.</p>
<h3>5. Advantages and limits (2 marks)</h3>
<p>Escapes local optima; simple; needs no gradient. Depends on the cooling schedule; needs many iterations; no guarantee within a finite time.</p>` },

{ n: '13a (i)', m: 8, kl: 'CO3 KL2', q: 'Explain the reasoning process of a knowledge-based agent in the Wumpus world.', a: `<p><b>Wumpus world:</b> a 4 × 4 cave; the agent starts at [1,1] and must reach the gold and climb out. Dangers: the wumpus and bottomless pits. <b>Percepts:</b> Stench (wumpus in an adjacent room), Breeze (pit adjacent), Glitter, Bump, Scream.</p>
<p><b>Knowledge-based agent cycle.</b> On each step the agent TELLs its knowledge base (KB) the new percept, ASKs the KB which action is best, and TELLs the KB the action it took. The KB contains the rules of the world in propositional logic and the inference engine derives what is safe.</p>
<h3>Rules in the KB (Pᵢⱼ = pit at [i,j], Wᵢⱼ = wumpus, Bᵢⱼ = breeze, Sᵢⱼ = stench)</h3>${pre(`R1:  ¬P1,1,  ¬W1,1
R2:  B1,1 ⇔ (P1,2 ∨ P2,1)          a room is breezy iff a neighbour has a pit
R3:  B2,1 ⇔ (P1,1 ∨ P2,2 ∨ P3,1)
R4:  S1,2 ⇔ (W1,1 ∨ W2,2 ∨ W1,3)    a room is smelly iff a neighbour has the wumpus
R5:  exactly one wumpus exists`)}
<h3>Reasoning, step by step</h3>
<ol><li><b>[1,1]:</b> no stench, no breeze. From R2 (¬B1,1) the KB derives ¬P1,2 and ¬P2,1; similarly no wumpus in [1,2] or [2,1]. So [1,2] and [2,1] are <b>safe</b>.</li>
<li><b>Move to [2,1]:</b> breeze, no stench. By R3 a pit is in [2,2] or [3,1] (not in [1,1]). The agent cannot yet tell which.</li>
<li><b>Go back to [1,1], then to [1,2]:</b> stench, no breeze. No breeze at [1,2] means ¬P2,2 and ¬P1,3. So the pit of step 2 must be in [3,1]. Stench means the wumpus is in [1,3] or [2,2]; since [2,1] had no stench, it is not in [2,2], so the wumpus is in <b>[1,3]</b>.</li>
<li>The agent now knows [2,2] is safe (no pit, no wumpus), moves there, and continues to explore safe rooms until it perceives glitter, grabs the gold, returns to [1,1] and climbs out.</li></ol>
<p><b>Inference method:</b> model checking over truth tables (KB ⊨ α if α is true in every model of the KB) or resolution refutation: to prove ¬P1,2, add P1,2 to the KB and derive the empty clause. <b>Key point:</b> the agent only moves into a room when the KB <i>entails</i> that it is safe, so its reasoning is sound.</p>` },
{ n: '13a (ii)', m: 8, kl: 'CO3 KL2', q: 'Explicate the strengths and limitations of semantic networks for representing the complex relationships.', a: `<p><b>Semantic network:</b> a graph in which nodes are concepts or objects and labelled arcs are relations (IS-A, INSTANCE-OF, PART-OF, HAS).</p>
<div data-w="diag:semnet"></div>
<h3>Strengths</h3>
<ol><li><b>Visual and natural:</b> relationships are easy to see and explain.</li><li><b>Inheritance:</b> Tweety inherits “can fly” and “has skin” through IS-A links, so facts are stored once.</li><li><b>Efficient retrieval:</b> follow links from a node instead of searching all facts.</li><li><b>Flexible:</b> new nodes and links are added without redesign.</li><li><b>Models hierarchies and associations</b> (taxonomies, part-whole) directly.</li></ol>
<h3>Limitations</h3>
<ol><li><b>No standard semantics:</b> the meaning of a link (IS-A as subset or as instance) is not fixed, so networks can be ambiguous.</li><li><b>Weak logic:</b> cannot express negation, disjunction, quantifiers (“all”, “some”) or rules directly.</li><li><b>Exceptions:</b> a penguin IS-A bird but cannot fly; defaults need extra mechanisms (non-monotonic reasoning).</li><li><b>Complex relations:</b> n-ary relations (three or more arguments) and relations between relations need extra nodes, so large networks become cluttered.</li><li><b>No built-in inference:</b> reasoning is limited to traversal; the network is hard to verify as it grows.</li></ol>
<p><b>Conclusion:</b> good for simple hierarchical knowledge; for complex relationships use frames, first-order logic or description logics.</p>` },
{ n: '13b (i)', m: 8, kl: 'CO3 KL2', or: true, q: 'Discuss the syntactic and semantic properties of propositional logic.', a: `<h3>Syntax: what is a legal sentence</h3>
<ul><li><b>Symbols:</b> propositional variables P, Q, R, …; constants True and False.</li><li><b>Connectives:</b> ¬ (not), ∧ (and), ∨ (or), → (implies), ↔ (if and only if).</li><li><b>Well-formed formula (wff):</b> a symbol is a wff; if α and β are wffs then ¬α, (α ∧ β), (α ∨ β), (α → β), (α ↔ β) are wffs.</li><li><b>Precedence:</b> ¬ highest, then ∧, ∨, →, ↔. Normal forms: CNF (AND of ORs) and DNF.</li></ul>
<h3>Semantics: what a sentence means</h3>
<ul><li><b>Interpretation (model):</b> an assignment of True or False to every symbol. The truth of a compound sentence is computed by truth tables: ¬P is true iff P is false; P ∧ Q iff both true; P ∨ Q iff at least one true; P → Q is false only when P is true and Q is false.</li></ul>
<table><tr><th>P</th><th>Q</th><th>P∧Q</th><th>P∨Q</th><th>P→Q</th><th>P↔Q</th></tr><tr><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td></tr><tr><td>F</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr><tr><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td><td>T</td></tr></table>
<h3>Semantic properties</h3>
<table><tr><th>Property</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Valid (tautology)</td><td>True in every model</td><td>P ∨ ¬P</td></tr>
<tr><td>Satisfiable</td><td>True in at least one model</td><td>P ∧ Q</td></tr>
<tr><td>Unsatisfiable (contradiction)</td><td>True in no model</td><td>P ∧ ¬P</td></tr>
<tr><td>Entailment KB ⊨ α</td><td>α is true in every model where KB is true</td><td>{P, P → Q} ⊨ Q</td></tr>
<tr><td>Equivalence α ≡ β</td><td>Same truth value in every model</td><td>P → Q ≡ ¬P ∨ Q; De Morgan</td></tr></table>
<p><b>Inference properties:</b> <b>sound</b> (derives only entailed sentences) and <b>complete</b> (derives every entailed sentence); resolution is sound and complete for propositional logic; satisfiability (SAT) is NP-complete but entailment can always be decided. <b>Limit:</b> cannot express objects and relations (“all humans are mortal”), which needs predicate logic.</p>` },
{ n: '13b (ii)', m: 8, kl: 'CO3 KL2', or: true, q: 'Enumerate any four types of reasoning in artificial intelligence.', a: `<table><tr><th>Type</th><th>Direction</th><th>Example</th><th>Certainty</th></tr>
<tr><td><b>1. Deductive</b></td><td>General rule + fact → specific conclusion</td><td>All humans are mortal; Socrates is human; so Socrates is mortal</td><td>Certain if the premises are true</td></tr>
<tr><td><b>2. Inductive</b></td><td>Specific observations → general rule</td><td>Every swan seen is white; so all swans are white</td><td>Probable, can be wrong</td></tr>
<tr><td><b>3. Abductive</b></td><td>Observation + rule → best explanation</td><td>The grass is wet; rain makes grass wet; so it probably rained</td><td>Plausible only</td></tr>
<tr><td><b>4. Analogical</b></td><td>Transfer from a similar known case</td><td>A new disease resembles an old one, so try the same treatment</td><td>Probable</td></tr></table>
<p>Others: <b>non-monotonic</b> (conclusions retracted when new facts arrive: “birds fly”, but Tweety is a penguin), <b>common-sense</b> and <b>probabilistic</b> reasoning. Uses: deductive in theorem proving and rule-based systems, inductive in machine learning, abductive in diagnosis, analogical in case-based reasoning.</p>` },

{ n: '14a', m: 16, kl: 'CO4 KL2', q: 'Describe the use of GraphPlan algorithm to achieve the goal state.', a: `<h3>1. What GraphPlan is (2 marks)</h3>
<p>GraphPlan builds a <b>planning graph</b>, a layered structure that records which propositions and actions are <i>possible</i> at each step, then searches it backwards for a plan. It works on STRIPS-style problems and is strong because the graph is built in polynomial time and its <b>mutex</b> links prune impossible combinations early.</p>
<h3>2. Planning graph structure (3 marks)</h3>
<p>Levels alternate: state level S₀ (propositions true initially), action level A₀ (actions whose preconditions are in S₀, plus <b>persistence (no-op)</b> actions that carry a proposition forward), state level S₁ (effects of A₀), A₁, S₂, …</p>
<p><b>Mutex (mutual exclusion) links.</b> Two <b>actions</b> are mutex if: (a) <i>inconsistent effects</i> (one deletes what the other adds), (b) <i>interference</i> (one deletes a precondition of the other), or (c) <i>competing needs</i> (their preconditions are mutex). Two <b>propositions</b> are mutex if one is the negation of the other, or every pair of actions that could produce them is mutex.</p>
<h3>3. Algorithm (3 marks)</h3>${pre(`GRAPHPLAN(problem)
  graph ← initial graph with level S0 = initial state
  for level i = 0, 1, 2, …
      if all goals are in Si and no two goals are mutex:
          plan ← EXTRACT-SOLUTION(graph, goals, i)      backward search
          if plan ≠ failure: return plan
      if the graph has levelled off (Si = Si-1 and mutexes unchanged): return FAILURE
      EXPAND-GRAPH: add action level Ai and state level Si+1`)}
<p><b>EXTRACT-SOLUTION:</b> start at the last level with the goal set; for each goal pick a non-mutex action in the previous action level that achieves it; their preconditions become the goals of the previous state level; repeat down to S₀. If it fails, backtrack; if all fail, expand the graph one more level.</p>
<h3>4. Worked example: “have your cake and eat it too” (6 marks)</h3>
<p><b>Init:</b> Have(Cake). <b>Goal:</b> Have(Cake) ∧ Eaten(Cake). <b>Actions:</b> Eat(Cake): precondition Have(Cake), effect ¬Have(Cake), Eaten(Cake). Bake(Cake): precondition ¬Have(Cake), effect Have(Cake).</p>${pre(`S0:  Have
A0:  Eat,  [persist Have]
S1:  Have, ¬Have, Eaten              mutex: Have–¬Have, Have–Eaten (their only supporters, persist and Eat, are mutex)
A1:  Eat, Bake, [persist Have], [persist ¬Have], [persist Eaten]
S2:  Have, ¬Have, Eaten              Have (from Bake) and Eaten (from persist) are NOT mutex`)}
<p>At S₁ the goals Have and Eaten are mutex, so no plan of length 1 exists: the graph is expanded. At S₂ both goals are present and not mutex, so extraction starts: Eaten ← persist Eaten (from S₁ Eaten ← Eat in A₀); Have ← Bake (needs ¬Have in S₁ ← Eat in A₀). Both rely on Eat(Cake) at A₀.</p>
<p><b>Plan: Eat(Cake) in step 1, then Bake(Cake) in step 2.</b></p>
<h3>5. Properties (2 marks)</h3>
<p>Complete and sound for finite STRIPS problems; finds a plan with the <b>fewest levels</b>; allows several non-mutex actions in one step (parallel plans); the graph size is polynomial but plan extraction is NP-hard in the worst case. The planning-graph level costs also give good heuristics for other planners.</p>` },
{ n: '14b (i)', m: 8, kl: 'CO4 KL2', or: true, q: 'Write the pseudo code for building blocks world problem.', a: `<p><b>1. Predicates:</b> ON(x,y), ONTABLE(x), CLEAR(x), HOLDING(x), ARMEMPTY.</p>
<p><b>2. Operators (STRIPS: precondition, delete list, add list)</b></p>${pre(`PICKUP(x):    pre: ONTABLE(x), CLEAR(x), ARMEMPTY
              del: ONTABLE(x), CLEAR(x), ARMEMPTY      add: HOLDING(x)
PUTDOWN(x):   pre: HOLDING(x)
              del: HOLDING(x)                          add: ONTABLE(x), CLEAR(x), ARMEMPTY
STACK(x,y):   pre: HOLDING(x), CLEAR(y)
              del: HOLDING(x), CLEAR(y)                add: ON(x,y), CLEAR(x), ARMEMPTY
UNSTACK(x,y): pre: ON(x,y), CLEAR(x), ARMEMPTY
              del: ON(x,y), CLEAR(x), ARMEMPTY         add: HOLDING(x), CLEAR(y)`)}
<p><b>3. Goal-stack planner</b></p>${pre(`GOAL-STACK-PLAN(state, goal)
  stack ← [ goal ];  plan ← [ ]
  while stack not empty
     top ← pop(stack)
     if top is a conjunction of goals:
         if not all satisfied in state: push top;  push each unsatisfied subgoal (one by one)
     else if top is a single predicate:
         if top is true in state: continue
         op ← an operator whose add list contains top      (instantiate variables)
         push op;  push the conjunction of op's preconditions
     else if top is an operator:
         apply top:  state ← (state − delete list) ∪ add list
         append top to plan
  return plan`)}
<p><b>4. Example.</b> Initial: ON(B,A), ONTABLE(A), ONTABLE(C), CLEAR(B), CLEAR(C), ARMEMPTY. Goal: ON(A,B) ∧ ON(B,C).</p>${pre(`UNSTACK(B,A)   → arm holds B
STACK(B,C)     → ON(B,C)
PICKUP(A)      → arm holds A
STACK(A,B)     → ON(A,B)        goal reached: plan has 4 actions`)}` },
{ n: '14b (ii)', m: 8, kl: 'CO4 KL2', q: 'Discuss any four advantages and disadvantages of non-linear planning in AI.', a: `<p><b>Non-linear planning</b> (partial-order planning) builds a plan as a <i>set</i> of actions with only the ordering constraints that are really needed, so independent actions are left unordered. Decisions are delayed (<b>least commitment</b>); the plan keeps ordering constraints, <b>causal links</b>, and a list of open preconditions and threats.</p>
<table><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td><b>1. No wasted ordering:</b> independent actions stay unordered and can run in parallel</td><td><b>1. Complex to implement:</b> must manage causal links, open preconditions and ordering constraints</td></tr>
<tr><td><b>2. Less backtracking:</b> least commitment avoids early wrong choices</td><td><b>2. Threat resolution:</b> detecting and resolving threats (by promotion, demotion or separation) is costly</td></tr>
<tr><td><b>3. Flexible execution:</b> any total order consistent with the constraints works, so the plan survives small delays</td><td><b>3. Large search space:</b> many partial plans can be generated, and the final plan may need linearising before execution</td></tr>
<tr><td><b>4. Handles interacting subgoals well</b> (the Sussman anomaly) and gives a compact, readable plan</td><td><b>4. Hard to reason about state:</b> no complete world state exists during planning, so heuristics and checking are harder</td></tr></table>
<p><b>Example:</b> putting on shoes: LeftSock before LeftShoe and RightSock before RightShoe, but left and right are unordered.</p>` },
] },

{ part: 'Part C · 1 × 16 = 16 marks', qs: [
{ n: '15a', m: 16, kl: 'CO5 KL3', q: 'An AI agent is playing tic-tac-toe against a human. The current board state has X in the center and O in the top-left corner. Construct a game tree for the next two moves, apply minimax algorithm to determine the best move for X, and identify which nodes can be pruned using alpha-beta pruning.', a: `<h3>1. Position and set-up (2 marks)</h3>${pre(`O . .       squares     1 2 3
. X .                   4 5 6
. . .                   7 8 9      X (MAX) to move; empty squares 2, 3, 4, 6, 7, 8, 9`)}
<p>MAX = X, MIN = O. “Next two moves” means two plies: X’s move, then O’s reply.</p>
<h3>2. Game tree (3 marks)</h3>${pre(`root (X to move, 7 moves)
├─ X at 2 ── O replies at 3, 4, 6, 7, 8, 9   (6 leaves)
├─ X at 3 ── O replies at 2, 4, 6, 7, 8, 9   (6 leaves)
├─ X at 4 ── O replies at 2, 3, 6, 7, 8, 9
├─ X at 6 ── O replies at 2, 3, 4, 7, 8, 9
├─ X at 7 ── O replies at 2, 3, 4, 6, 8, 9
├─ X at 8 ── O replies at 2, 3, 4, 6, 7, 9
└─ X at 9 ── O replies at 2, 3, 4, 6, 7, 8   total 7 + 42 = 49 nodes, 42 leaves`)}
<h3>3. Evaluation function for the leaves (2 marks)</h3>
<p>No leaf is a finished game, so use a heuristic: <b>e = (rows, columns and diagonals containing no O) − (rows, columns and diagonals containing no X)</b>. Win for X +100, win for O −100 (not reachable in two plies here).</p>
<h3>4. Minimax (5 marks)</h3>
<p>Leaf values for O’s replies (in square order), and the MIN node value = the smallest:</p>
<table><tr><th>X plays</th><th>Leaf values</th><th>MIN value</th></tr>
<tr><td>2</td><td>0, 1, 0, 0, 0, 0</td><td>0</td></tr>
<tr><td>3</td><td>2, 2, 1, 1, 1, 1</td><td><b>1</b></td></tr>
<tr><td>4</td><td>1, 0, 0, 0, 0, 0</td><td>0</td></tr>
<tr><td>6</td><td>1, 0, 1, 0, 0, 0</td><td>0</td></tr>
<tr><td>7</td><td>2, 1, 2, 1, 1, 1</td><td><b>1</b></td></tr>
<tr><td>8</td><td>1, 0, 1, 0, 0, 0</td><td>0</td></tr>
<tr><td>9</td><td>2, 1, 2, 1, 1, 1</td><td><b>1</b></td></tr></table>
<p>MAX takes the largest MIN value, <b>1</b>. The best moves for X are the corners 3, 7 and 9; <b>X plays square 3</b> (it makes the diagonal 3–5–7 an immediate threat, so O must answer at 7).</p>
<h3>5. Alpha-beta pruning (4 marks)</h3>
<p>Take X’s moves in the order 2, 3, 4, 6, 7, 8, 9 and O’s replies in square order. Prune when α ≥ β.</p>
<table><tr><th>X move</th><th>Leaves examined</th><th>α, β and cut</th></tr>
<tr><td>2</td><td>all 6 (0, 1, 0, 0, 0, 0)</td><td>no cut; MIN = 0; root α = 0</td></tr>
<tr><td>3</td><td>all 6 (2, 2, 1, 1, 1, 1)</td><td>β falls only to 1; MIN = 1; root α = 1</td></tr>
<tr><td>4</td><td>1 (value 1)</td><td>β = 1 ≤ α = 1: <b>prune the other 5 leaves</b></td></tr>
<tr><td>6</td><td>1 (value 1)</td><td>cut: <b>prune 5 leaves</b></td></tr>
<tr><td>7</td><td>2 (2, 1)</td><td>β = 1 ≤ 1: <b>prune 4 leaves</b></td></tr>
<tr><td>8</td><td>1 (value 1)</td><td>cut: <b>prune 5 leaves</b></td></tr>
<tr><td>9</td><td>2 (2, 1)</td><td>cut: <b>prune 4 leaves</b></td></tr></table>
<p><b>19 of the 42 leaves are evaluated; 23 are pruned</b> (the unexplored O-replies under X at 4, 6, 7, 8 and 9). The root value and chosen move are the same as plain minimax: value 1, X plays 3. Trying the corners first would prune even more.</p>
<p><b>Remark.</b> If the search is carried to the end of the game (+1, 0, −1), every X move here leads to a draw with perfect play, so the true minimax value is 0. The value 1 above is the heuristic judgement after two plies.</p>` },
{ n: '15b', m: 16, kl: 'CO5 KL3', or: true, q: 'Analyze the knowledge structure that represents machines, tasks, priorities, and constraints in a factory environment and explain how continuous planning adjusts the schedule when machine breakdown occurs.', a: `<h3>1. Knowledge structure (6 marks)</h3>
<p>Use <b>frames</b> for the objects and a <b>semantic network</b> for the relations between them.</p>${pre(`FRAME Machine                         FRAME Task (operation)
  id: M1                                job: J1
  type: lathe                           needs-machine-type: lathe
  status: working | broken | idle       duration: 3 h
  capacity: 1 task at a time            priority: high | medium | low
  speed, availability, repair-time      precedes: [T2]    (precedence)
                                        deadline: 17:00

FRAME Job                             FRAME Constraint
  tasks: [T1, T2, T3]                   precedence: T1 before T2
  due-date, priority, customer          resource: one task per machine at a time
                                        time: due dates, shifts
                                        skill / tool / material availability`)}
<div data-w="diag:factory"></div>
<ul><li><b>Machines</b> (resources), <b>tasks</b> (operations with duration and the machine type they need), <b>jobs</b> (ordered sets of tasks), <b>priorities</b> (urgency, customer), <b>constraints</b> (precedence, one task per machine, deadlines, material and worker availability).</li><li><b>Relations:</b> task PART-OF job; task REQUIRES machine type; machine IS-A lathe; task PRECEDES task; job HAS priority. A rule base adds IF–THEN knowledge such as “IF a machine is broken THEN its queued tasks become unassigned”.</li><li><b>Objective:</b> minimise the <b>makespan</b> (finish time of the last job) and late high-priority jobs.</li></ul>
<h3>2. Continuous planning (3 marks)</h3>
<p>Continuous planning interleaves planning, execution and monitoring in an endless loop instead of making one fixed plan: <b>sense → update the world model → plan or repair → execute → monitor</b>. Goals and the world can change, so the plan is revised when needed rather than rebuilt from nothing.</p>
<h3>3. Adjusting the schedule when a machine breaks down (5 marks)</h3>
<ol><li><b>Monitor:</b> sensors report M2 is down; <b>execution monitoring</b> sees the actual state differ from the expected one (M2 should be working) and flags the plan as invalid.</li>
<li><b>Update knowledge:</b> set status(M2) = broken, estimated repair 2 h; the tasks running or queued on M2 become unassigned; finished work is kept.</li>
<li><b>Re-plan locally:</b> keep tasks that are still valid; for each affected task look for an alternative machine of the same type, otherwise wait for repair; check precedence and resource constraints.</li>
<li><b>Use priorities:</b> allocate free capacity to high-priority and near-deadline jobs first; delay low-priority work; reorder with a dispatch rule (earliest due date, shortest processing time) and compute the new makespan.</li>
<li><b>Execute and keep monitoring:</b> release the new schedule; if the repair finishes early or another machine fails, repeat the loop.</li></ol>${pre(`Example: tasks T1 (M1, 3 h), T2 (M2, 4 h, high priority), T3 (M2, 2 h).
M2 breaks at hour 1 for 2 h.   T2 is high priority and has a spare machine M3 of the same type,
so T2 moves to M3 (finish hour 5); T3 waits for M2 to be repaired (restart at hour 3, finish hour 5).
Makespan stays 5 h instead of rising to 7 h.`)}
<p><b>Benefits:</b> responds to disruption, keeps the schedule near-optimal, avoids a full re-plan. <b>Limits:</b> no global optimality guarantee, frequent changes make the shop floor unstable, needs accurate sensing.</p>` },
] },
];

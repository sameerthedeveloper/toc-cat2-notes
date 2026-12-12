/* Module II: uninformed, heuristic and local search. */
const Q = (m, q, a) => ({ m, q, a });

export const T2 = [
{ id: 'm2-1', mod: 'm2', title: 'Search basics and performance measures', pr: 'High', tags: 'search frontier open closed explored general search algorithm completeness optimality time space branching factor',
body: `
<div class="def"><b>Search</b> is the process of exploring possible states to find a path from the initial state to a goal state. Every search algorithm keeps a <b>frontier (OPEN)</b> of states waiting to be expanded and an <b>explored set (CLOSED)</b> of states already expanded.</div>
<pre>GENERAL-SEARCH(problem)
  frontier ← { initial state };  explored ← { }
  loop
    if frontier is empty: return FAILURE
    node ← choose a node from frontier        ← the only line that differs between algorithms
    if goal-test(node): return solution(node)
    add node to explored
    for each child of node:
        if child not in explored or frontier: add child to frontier</pre>
<p>BFS takes the oldest node (queue), DFS the newest (stack), UCS the lowest g(n), greedy the lowest h(n), A* the lowest g(n) + h(n).</p>
<h2>Performance criteria</h2>
<table><tr><th>Criterion</th><th>Question</th></tr>
<tr><td>Completeness</td><td>If a solution exists, is it always found?</td></tr>
<tr><td>Optimality</td><td>Is the cheapest solution found first?</td></tr>
<tr><td>Time complexity</td><td>How many nodes are generated?</td></tr>
<tr><td>Space complexity</td><td>How many nodes are held in memory?</td></tr></table>
<p>Symbols: <b>b</b> branching factor (successors per node), <b>d</b> depth of the shallowest goal, <b>m</b> maximum depth of the tree, <b>l</b> depth limit, <b>C*</b> cost of the optimal solution, <b>ε</b> minimum step cost.</p>
<h2>Uninformed and informed search</h2>
<table><tr><th>Uninformed (blind)</th><th>Informed (heuristic)</th></tr>
<tr><td>Uses only the problem definition</td><td>Uses a heuristic h(n) estimate of cost to goal</td></tr>
<tr><td>BFS, DFS, UCS, DLS, IDS</td><td>Greedy best-first, A*, IDA*, RBFS, SMA*</td></tr>
<tr><td>Explores many irrelevant nodes</td><td>Is guided towards the goal</td></tr></table>`,
qa: [
Q(2, 'Define uninformed search.', 'Search that has no information about how close a state is to the goal; it uses only the initial state, the actions, the goal test and path cost. Also called blind search.'),
Q(2, 'List the four criteria for evaluating a search algorithm.', 'Completeness, optimality, time complexity, space complexity.'),
Q(5, 'Explain the general search algorithm and what differentiates the strategies.', 'Write the pseudocode above, then state that the strategy is defined by the rule for choosing the next node from the frontier: queue, stack, priority by g, by h, or by g + h.'),
] },

{ id: 'm2-2', mod: 'm2', title: 'Breadth-first search (BFS)', pr: 'Very High', tags: 'bfs breadth first search queue fifo shallowest',
body: `
<div class="def"><b>Breadth-first search</b> expands the shallowest unexpanded node first, level by level. The frontier is a <b>FIFO queue</b>.</div>
<div data-w="diag:srchtree"></div>
<h2>Trace on the tree above (goal G)</h2>
<table><tr><th>Step</th><th>Expand</th><th>Queue after (front → rear)</th></tr>
<tr><td>1</td><td>A</td><td>B, C, D</td></tr>
<tr><td>2</td><td>B</td><td>C, D, E, F</td></tr>
<tr><td>3</td><td>C</td><td>D, E, F</td></tr>
<tr><td>4</td><td>D</td><td>E, F, G</td></tr>
<tr><td>5</td><td>E</td><td>F, G</td></tr>
<tr><td>6</td><td>F</td><td>G</td></tr>
<tr><td>7</td><td>G</td><td>goal found</td></tr></table>
<p>Order visited: <b>A, B, C, D, E, F, G</b>. Path: A → D → G.</p>
<pre>BFS(start, goal)
  queue ← [start];  visited ← {start}
  while queue not empty
     n ← dequeue(queue)
     if n = goal: return SUCCESS
     for each neighbour m of n not in visited
         visited ← visited ∪ {m};  enqueue(queue, m)
  return FAILURE</pre>
<h2>Properties</h2>
<table><tr><th>Complete</th><th>Optimal</th><th>Time</th><th>Space</th></tr>
<tr><td>Yes (finite b)</td><td>Yes if every step costs the same</td><td>O(bᵈ)</td><td>O(bᵈ)</td></tr></table>
<p>Memory is the real problem: with b = 10 and d = 10 it must hold about 10¹⁰ nodes. Advantage: finds the shallowest goal. Disadvantage: exponential memory.</p>`,
qa: [
Q(2, 'What is BFS?', 'A search strategy that expands all nodes at one depth before any node at the next depth, using a FIFO queue.'),
Q(5, 'Explain BFS with an example and state its complexity.', '<p>Definition, queue, the tree and the table above, pseudocode, time and space O(bᵈ), complete, optimal for equal costs. Always show the queue contents at each step.</p>'),
Q(5, 'Distinguish between breadth-first search and depth-first search.', '<table><tr><th></th><th>BFS</th><th>DFS</th></tr><tr><td>Data structure</td><td>Queue (FIFO)</td><td>Stack (LIFO) or recursion</td></tr><tr><td>Expands</td><td>Shallowest node</td><td>Deepest node</td></tr><tr><td>Complete</td><td>Yes</td><td>No (infinite depth or loops)</td></tr><tr><td>Optimal</td><td>Yes, equal costs</td><td>No</td></tr><tr><td>Time</td><td>O(bᵈ)</td><td>O(bᵐ)</td></tr><tr><td>Space</td><td>O(bᵈ)</td><td>O(bm)</td></tr><tr><td>Best for</td><td>Shallow goals, shortest path</td><td>Deep goals, memory-limited problems</td></tr></table>'),
] },

{ id: 'm2-3', mod: 'm2', title: 'Depth-first search (DFS)', pr: 'Very High', tags: 'dfs depth first search stack lifo backtracking traversal',
body: `
<div class="def"><b>Depth-first search</b> expands the deepest unexpanded node first, going down one branch to a leaf before backtracking. The frontier is a <b>LIFO stack</b> (or the recursion stack).</div>
<h2>Trace on the same tree (children taken left to right, goal G)</h2>
<table><tr><th>Step</th><th>Pop and expand</th><th>Stack after (top on the left)</th></tr>
<tr><td>1</td><td>A</td><td>B, C, D</td></tr>
<tr><td>2</td><td>B</td><td>E, F, C, D</td></tr>
<tr><td>3</td><td>E (leaf, backtrack)</td><td>F, C, D</td></tr>
<tr><td>4</td><td>F (leaf, backtrack)</td><td>C, D</td></tr>
<tr><td>5</td><td>C (leaf, backtrack)</td><td>D</td></tr>
<tr><td>6</td><td>D</td><td>G</td></tr>
<tr><td>7</td><td>G</td><td>goal found</td></tr></table>
<p>Order visited: <b>A, B, E, F, C, D, G</b>. With the children pushed so that the leftmost is popped first.</p>
<pre>DFS(start, goal)
  stack ← [start];  visited ← { }
  while stack not empty
     n ← pop(stack)
     if n = goal: return SUCCESS
     if n not in visited
         visited ← visited ∪ {n}
         push all successors of n (rightmost first, so leftmost pops first)
  return FAILURE</pre>
<h2>Properties</h2>
<table><tr><th>Complete</th><th>Optimal</th><th>Time</th><th>Space</th></tr>
<tr><td>No in infinite or looping spaces; yes in finite graphs with an explored set</td><td>No</td><td>O(bᵐ)</td><td>O(bm)</td></tr></table>
<p>Advantage: linear memory. Disadvantage: may follow an infinite branch, may find a long path first.</p>
<h2>DFS traversal on a tree with a goal node (exam pattern)</h2>
<p>Write the visit order until the goal is reached; list backtracking points. For a tree A→(B,C,D), B→(E,F), E→I, F→(J,K), K→(O,P), C→G, G→L, L→Q, D→H, H→(M,N), N→R with goal R the order is A, B, E, I, F, J, K, O, P, C, G, L, Q, D, H, M, N, R. See the solved paper question.</p>`,
qa: [
Q(2, 'What is DFS?', 'A search that always expands the deepest node in the frontier, using a stack, and backtracks when it reaches a dead end.'),
Q(5, 'Explain DFS with an example and compare it with BFS.', 'Definition, stack trace table, pseudocode, properties (O(bᵐ) time, O(bm) space, not complete, not optimal), then the BFS–DFS comparison table from the BFS topic.'),
Q(8, 'Perform a DFS traversal on a given graph from the start node until the goal is reached.', '<p>Draw the stack or visit list step by step: push the start, pop, test goal, push children so the leftmost is popped next, mark visited, backtrack at leaves. State the final order and the path found. Do not skip dead ends: every visited node is listed.</p>'),
] },

{ id: 'm2-4', mod: 'm2', title: 'UCS, depth-limited and iterative deepening', pr: 'High', tags: 'uniform cost search dls depth limited iterative deepening ids bidirectional comparison',
body: `
<h2>Uniform-cost search (UCS)</h2>
<div class="def"><b>UCS</b> expands the node with the lowest path cost g(n), using a priority queue. It is BFS generalised to unequal step costs.</div>
<p>Example: A→B 2, A→C 5, B→D 4, C→D 1. Frontier: A(0) → B(2), C(5) → expand B: D(6) → expand C(5): D via C = 6, same → expand D(6). Cost 6.</p>
<p>Complete if every step cost ≥ ε &gt; 0; optimal; time and space O(b^(1+⌊C*/ε⌋)). BFS is UCS with equal costs.</p>
<h2>Depth-limited search (DLS)</h2>
<p>DFS that stops at a fixed depth limit l, returning <i>cutoff</i> if it hits the limit. Avoids infinite paths. Time O(bˡ), space O(bl). Incomplete if the goal is deeper than l; not optimal.</p>
<h2>Iterative deepening search (IDS)</h2>
<div class="def"><b>IDS</b> runs DLS with limit 0, then 1, then 2, … until the goal is found. It joins the small memory of DFS with the completeness and optimality (equal costs) of BFS.</div>
<pre>IDS(start, goal)
  for depth = 0, 1, 2, …
      result ← DLS(start, goal, depth)
      if result ≠ cutoff: return result</pre>
<p>Upper levels are regenerated, but since most nodes are at the bottom the waste is small: nodes generated ≈ (d+1)·1 + d·b + … + 1·bᵈ = O(bᵈ). Time O(bᵈ), space O(bd). <b>The preferred uninformed method when the space is large and the depth is unknown.</b></p>
<h2>Bidirectional search</h2>
<p>Run two searches, one forward from the start and one backward from the goal, and stop when they meet: O(b^(d/2)) each instead of O(bᵈ).</p>
<h2>Comparison</h2>
<table><tr><th>Algorithm</th><th>Frontier</th><th>Complete</th><th>Optimal</th><th>Time</th><th>Space</th></tr>
<tr><td>BFS</td><td>Queue</td><td>Yes</td><td>Equal costs</td><td>O(bᵈ)</td><td>O(bᵈ)</td></tr>
<tr><td>UCS</td><td>Priority queue (g)</td><td>Yes (ε &gt; 0)</td><td>Yes</td><td>O(b^(1+⌊C*/ε⌋))</td><td>same</td></tr>
<tr><td>DFS</td><td>Stack</td><td>No</td><td>No</td><td>O(bᵐ)</td><td>O(bm)</td></tr>
<tr><td>DLS</td><td>Stack</td><td>If l ≥ d</td><td>No</td><td>O(bˡ)</td><td>O(bl)</td></tr>
<tr><td>IDS</td><td>Repeated DLS</td><td>Yes</td><td>Equal costs</td><td>O(bᵈ)</td><td>O(bd)</td></tr>
<tr><td>Bidirectional</td><td>Two queues</td><td>Yes</td><td>Equal costs</td><td>O(b^(d/2))</td><td>O(b^(d/2))</td></tr></table>`,
qa: [
Q(2, 'Define uniform cost search.', 'A search that always expands the frontier node with the lowest path cost g(n); it is optimal when step costs are positive.'),
Q(2, 'What is depth-limited search?', 'A depth-first search with a fixed maximum depth, so it cannot follow an infinite branch; it fails with "cutoff" if the goal is deeper than the limit.'),
Q(2, 'Define iterative deepening search.', 'Repeated depth-limited search with limits 0, 1, 2, … until a goal is found; it combines BFS completeness with DFS memory.'),
Q(5, 'Explain depth-limited search and iterative deepening.', 'Definition and cutoff of DLS, the IDS loop and pseudocode, why repeated work is cheap, the complexities (O(bᵈ) time, O(bd) space) and the comparison with BFS and DFS.'),
Q(13, 'Explain the uninformed search algorithms with algorithms and compare them.', '<p>For each of BFS, UCS, DFS, DLS, IDS: definition, data structure, pseudocode in two or three lines, one property line (4 marks each for the first three, 3 for the rest is typical). End with the comparison table.</p>'),
] },

{ id: 'm2-5', mod: 'm2', title: 'Heuristics and generate-and-test', pr: 'Very High', tags: 'heuristic function informed search generate and test admissible consistent 8 puzzle manhattan misplaced tiles',
body: `
<div class="def"><b>Heuristic.</b> A rule of thumb or function <b>h(n)</b> that <b>estimates</b> the cost of the cheapest path from node n to a goal. <b>Informed (heuristic) search</b> uses it to explore the most promising nodes first.</div>
<h2>Why heuristics are useful</h2>
<ul><li>They guide the search towards the goal, so far fewer nodes are expanded.</li><li>They turn exponential blind search into something practical for large state spaces.</li><li>They let the program trade a little solution quality for a lot of speed.</li><li>They are cheap to compute compared with the search they save.</li></ul>
<h2>Examples of heuristics</h2>
<table><tr><th>Problem</th><th>h(n)</th></tr>
<tr><td>Route finding</td><td>Straight-line distance to the destination</td></tr>
<tr><td>8-puzzle</td><td>h₁ = number of misplaced tiles; h₂ = sum of Manhattan distances of tiles from their goal squares</td></tr>
<tr><td>N-Queens (local search)</td><td>Number of pairs of queens attacking each other</td></tr></table>
<p>For the 8-puzzle board <code>1 2 3 / 4 _ 6 / 7 5 8</code> against the goal <code>1 2 3 / 4 5 6 / 7 8 _</code>: h₁ = 2 (tiles 5 and 8 are misplaced), h₂ = 1 + 1 = 2. h₂ ≥ h₁ and both are admissible, so h₂ <b>dominates</b> and expands fewer nodes.</p>
<h2>Admissible and consistent heuristics</h2>
<div class="def"><b>Admissible:</b> h(n) ≤ h*(n), never overestimates the true cost h*(n) to the goal. <b>Consistent (monotone):</b> h(n) ≤ c(n, a, n′) + h(n′) for every successor n′, a triangle inequality. Every consistent heuristic is admissible.</div>
<h2>Generate and test</h2>
<p>The simplest problem-solving method: generate a possible solution, test whether it satisfies the goal, and repeat.</p>
<pre>GENERATE-AND-TEST
  repeat
     candidate ← generate-possible-solution()
     if test(candidate) is true: return candidate
  until no candidates remain
  return FAILURE</pre>
<table><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Easy to understand and implement; works for small search spaces</td><td>Blind and exhaustive for large spaces; no guidance; can be very slow</td></tr></table>
<p>Variants: exhaustive (British Museum) search; <b>plan–generate–test</b> uses constraints to prune candidates before testing, which is how DENDRAL worked.</p>`,
qa: [
Q(2, 'Define a heuristic function.', 'A function h(n) that estimates the cost of the cheapest path from node n to the nearest goal, used to guide a search.'),
Q(2, 'Why are heuristics useful when solving problems using search algorithms?', 'They steer the search towards the goal, so fewer nodes are expanded; this saves time and memory and makes large problems solvable, at little cost in solution quality.'),
Q(2, 'Define admissible heuristic.', 'A heuristic that never overestimates the true cheapest cost to reach the goal: h(n) ≤ h*(n).'),
Q(5, 'Explain generate and test with its advantages and disadvantages.', 'Definition, the three-line algorithm, a small example (guess the combination of a lock), the advantages and disadvantages from the table, and the plan–generate–test improvement.'),
Q(5, 'Compare the heuristics for the 8-puzzle.', 'Misplaced tiles h₁ and Manhattan distance h₂, a worked value for a given board, both admissible, h₂ dominates h₁ so A* with h₂ expands fewer nodes.'),
] },

{ id: 'm2-6', mod: 'm2', title: 'Greedy best-first search', pr: 'High', tags: 'greedy best first search heuristic f(n)=h(n) priority queue',
body: `
<div class="def"><b>Greedy best-first search</b> expands the node that appears closest to the goal: it orders the frontier by <b>f(n) = h(n)</b> only, ignoring the cost already paid.</div>
<pre>GREEDY-BEST-FIRST(start, goal)
  frontier ← priority queue ordered by h(n);  insert start
  while frontier not empty
     n ← node with lowest h(n)
     if n = goal: return path to n
     expand n; insert children not yet visited</pre>
<h2>Worked example (used again for A*)</h2>
<p>Edges (directed, cost): S→A 1, S→B 4, A→B 2, A→C 5, A→G 12, B→C 2, C→G 3. Heuristic h: S 7, A 6, B 4, C 2, G 0.</p>
<table><tr><th>Step</th><th>Expand</th><th>Frontier (h values)</th></tr>
<tr><td>1</td><td>S</td><td>A(6), B(4)</td></tr>
<tr><td>2</td><td>B (lowest h)</td><td>A(6), C(2)</td></tr>
<tr><td>3</td><td>C</td><td>A(6), G(0)</td></tr>
<tr><td>4</td><td>G</td><td>goal</td></tr></table>
<p>Path S → B → C → G, cost 4 + 2 + 3 = <b>9</b>. The optimal cost is 8 (S → A → B → C → G), so greedy is <b>not optimal</b>.</p>
<h2>Properties</h2>
<table><tr><th>Complete</th><th>Optimal</th><th>Time</th><th>Space</th></tr>
<tr><td>No (tree search can loop; yes in finite graphs with a visited set)</td><td>No</td><td>O(bᵐ) worst, often much better</td><td>O(bᵐ)</td></tr></table>
<p>Advantages: fast, small search. Disadvantages: the heuristic can mislead it, not optimal, it ignores g(n).</p>`,
qa: [
Q(2, 'Write the evaluation function of greedy best-first search.', 'f(n) = h(n), the estimated cost from n to the goal.'),
Q(5, 'Describe greedy best-first search.', 'Definition, f(n) = h(n), the pseudocode, the example above showing the cost 9 versus the optimal 8, properties and limitations.'),
Q(5, 'Compare greedy best-first search and A*.', '<table><tr><th>Greedy</th><th>A*</th></tr><tr><td>f(n) = h(n)</td><td>f(n) = g(n) + h(n)</td></tr><tr><td>Ignores cost already travelled</td><td>Uses actual plus estimated cost</td></tr><tr><td>Not optimal, not complete</td><td>Optimal with an admissible (tree) or consistent (graph) heuristic</td></tr><tr><td>Fast, little memory</td><td>Slower, stores all generated nodes</td></tr></table>'),
] },

{ id: 'm2-7', mod: 'm2', title: 'A* search', pr: 'Very High', tags: 'a star a* search f(n)=g(n)+h(n) admissible consistent optimal open closed',
body: `
<div class="def"><b>A* search</b> expands the node with the lowest <b>f(n) = g(n) + h(n)</b>, where g(n) is the actual cost from the start to n and h(n) is the estimated cost from n to the goal, so f(n) estimates the cheapest solution through n.</div>
<pre>A*(start, goal)
  OPEN ← { start };  g(start) ← 0;  f(start) ← h(start);  CLOSED ← { }
  while OPEN not empty
     n ← node in OPEN with lowest f
     if n = goal: return path by following parent links
     move n from OPEN to CLOSED
     for each successor m of n
         g′ ← g(n) + cost(n, m)
         if m is new, or g′ < g(m):
             g(m) ← g′;  f(m) ← g′ + h(m);  parent(m) ← n;  put m in OPEN
  return FAILURE</pre>
<h2>Worked example</h2>
<p>Same graph as greedy: S→A 1, S→B 4, A→B 2, A→C 5, A→G 12, B→C 2, C→G 3; h: S 7, A 6, B 4, C 2, G 0.</p>
<table><tr><th>Step</th><th>Expand n (f)</th><th>Successors: g, f</th><th>OPEN (f)</th></tr>
<tr><td>1</td><td>S (7)</td><td>A: 1, 7 · B: 4, 8</td><td>A 7, B 8</td></tr>
<tr><td>2</td><td>A (7)</td><td>B: 3, 7 (better than 4) · C: 6, 8 · G: 13, 13</td><td>B 7, C 8, G 13</td></tr>
<tr><td>3</td><td>B (7)</td><td>C: 5, 7 (better than 6)</td><td>C 7, G 13</td></tr>
<tr><td>4</td><td>C (7)</td><td>G: 8, 8 (better than 13)</td><td>G 8</td></tr>
<tr><td>5</td><td>G (8)</td><td>goal reached</td><td></td></tr></table>
<p>Path <b>S → A → B → C → G, cost 8</b>, optimal. Greedy gave 9.</p>
<h2>Properties</h2>
<ul><li><b>Complete</b> when branching is finite and step costs ≥ ε &gt; 0.</li><li><b>Optimal</b> if h is <b>admissible</b> (tree search) or <b>consistent</b> (graph search).</li><li>With a consistent h, f never decreases along a path, and A* expands nodes in order of increasing f.</li><li><b>Optimally efficient</b>: no other optimal algorithm using the same h expands fewer nodes.</li><li>Time and space are exponential in the worst case; memory is the practical limit.</li></ul>
<h2>Special cases</h2>
<p>h = 0 gives UCS. g = 0 gives greedy best-first. h = 0 and unit costs gives BFS.</p>
<h2>Applications</h2>
<p>GPS navigation, game-character path-finding, robot motion planning, puzzle solving, network routing.</p>`,
qa: [
Q(2, 'Write the evaluation function of A*.', 'f(n) = g(n) + h(n), actual cost so far plus estimated cost to the goal.'),
Q(5, 'Explain the A* algorithm and the condition for its optimality.', 'Definition, f(n), the pseudocode, why the heuristic must be admissible (h(n) ≤ h*(n)), plus consistency for graph search, one small trace.'),
Q(8, 'Find the shortest path from the initial node to the goal node using A* search.', '<p>Method for any given graph (each step carries marks): (1) list h(n); (2) start OPEN = {start} with f = h; (3) in every row expand the lowest f, list each successor with g and f; (4) update a node only when the new g is smaller; (5) stop when the goal is chosen for expansion, not when it is first generated; (6) read the path through the parent links and give the cost. The paper’s N₁→N₅ question is solved this way in the semester paper answers.</p>'),
Q(13, 'Explain informed search techniques: greedy best-first and A*, with algorithms, properties and comparison.', 'Heuristic definition and admissibility (2), greedy algorithm and example (4), A* algorithm and example (5), comparison table and conclusion (2).'),
] },

{ id: 'm2-8', mod: 'm2', title: 'Memory-bounded heuristic search', pr: 'Medium', tags: 'ida star rbfs sma star memory bounded heuristic search',
body: `
<p>A* keeps every generated node, so it runs out of memory before it runs out of time. Memory-bounded algorithms keep the benefit of the heuristic in limited memory.</p>
<h2>IDA* (iterative deepening A*)</h2>
<p>Depth-first search with a limit on <b>f = g + h</b> instead of depth. Start with limit = h(start). Prune nodes whose f exceeds the limit. If no goal is found, the new limit is the smallest f that exceeded the old limit. Memory O(bd); optimal with an admissible h; may regenerate many nodes.</p>
<h2>Recursive best-first search (RBFS)</h2>
<p>A recursive best-first search that uses only linear space. It tracks <b>f_limit</b>, the f-value of the best alternative path from any ancestor. If the current node’s f exceeds f_limit it <b>unwinds</b>, replacing the node’s f-value with the best f of its children so it can come back later.</p>
<ul><li>Linear memory, optimal with an admissible heuristic.</li><li>Disadvantage: regenerates the same nodes many times, so it can be slow.</li></ul>
<h2>Simplified memory-bounded A* (SMA*)</h2>
<p>Runs A* until memory is full. Then it drops the <b>worst leaf</b> (highest f) and records its f-value in its parent, so the forgotten subtree can be regenerated if the parent ever becomes the best choice.</p>
<ul><li>Uses all the memory given; complete if the solution fits in memory; optimal if it is reachable within memory.</li><li>Disadvantage: with very limited memory it keeps swapping subtrees, so time grows.</li></ul>
<table><tr><th>Algorithm</th><th>Memory</th><th>Idea</th></tr>
<tr><td>A*</td><td>Exponential</td><td>Lowest f first, keep everything</td></tr>
<tr><td>IDA*</td><td>O(bd)</td><td>Iterative f-limit</td></tr>
<tr><td>RBFS</td><td>O(bd)</td><td>f_limit of best alternative, back up f</td></tr>
<tr><td>SMA*</td><td>Fixed bound</td><td>Forget worst leaf, remember its f in the parent</td></tr></table>`,
qa: [
Q(2, 'Name two memory-bounded heuristic search algorithms.', 'Recursive best-first search (RBFS) and simplified memory-bounded A* (SMA*); IDA* is a third.'),
Q(5, 'Explain RBFS and SMA*.', 'Definition, how each uses memory, f_limit and backing up values for RBFS, dropping the worst leaf for SMA*, one advantage and one disadvantage each.'),
Q(13, 'Explain memory-bounded heuristic search.', 'Why A* fails on memory (2), IDA* (3), RBFS with a small trace (4), SMA* (3), comparison table (1).'),
] },

{ id: 'm2-9', mod: 'm2', title: 'Local search and hill climbing', pr: 'Very High', tags: 'local search hill climbing local maximum plateau ridge random restart n queens optimization',
body: `
<div class="def"><b>Local search</b> keeps a single <b>current state</b> and repeatedly moves to a neighbouring state to improve it. It does not remember the path, uses very little memory, and is used for optimisation where only the final state matters.</div>
<p><b>Objective function:</b> a score to maximise or minimise. <b>State-space landscape:</b> states along one axis, the objective along the other, with peaks and valleys.</p>
<div class="def"><b>Hill climbing</b> moves to the best neighbour that improves the objective and stops when no neighbour is better.</div>
<pre>HILL-CLIMBING(problem)
  current ← initial state
  loop
     neighbour ← highest-valued successor of current
     if value(neighbour) ≤ value(current): return current
     current ← neighbour</pre>
<h2>Variants</h2>
<table><tr><th>Variant</th><th>Move rule</th></tr>
<tr><td>Simple</td><td>First neighbour that is better</td></tr>
<tr><td>Steepest ascent</td><td>Best of all neighbours</td></tr>
<tr><td>Stochastic</td><td>Random choice among the better neighbours</td></tr>
<tr><td>Random restart</td><td>Repeat from random starts, keep the best</td></tr></table>
<h2>Problems</h2>
<table><tr><th>Problem</th><th>Meaning</th><th>Remedy</th></tr>
<tr><td>Local maximum</td><td>Higher than its neighbours but lower than the global maximum</td><td>Random restart, simulated annealing</td></tr>
<tr><td>Plateau</td><td>Flat area; no direction of improvement</td><td>Sideways moves (with a limit), bigger steps</td></tr>
<tr><td>Ridge</td><td>Narrow slope that needs two moves at once</td><td>Move in several directions, bidirectional steps</td></tr></table>
<h2>Example: 4-Queens</h2>
<p>One queen per column; state = row of each queen. Objective h = number of attacking pairs (minimise, goal h = 0). Neighbours: move one queen within its column. Compute h for all 12 neighbours of the current board (4 columns × 3 other rows) and move to the one with the lowest h; if every neighbour is worse and h &gt; 0, the search is stuck on a local minimum, so restart from a random board. Random-restart hill climbing solves even 3-million-queens boards quickly.</p>
<h2>Other local search methods</h2>
<p><b>Local beam search:</b> keep k states, pick the k best of all successors. <b>Genetic algorithm:</b> a population of strings improved by selection, crossover and mutation.</p>`,
qa: [
Q(2, 'What is a local maximum?', 'A state that is better than all its neighbours but not the best state overall; hill climbing stops there.'),
Q(2, 'What is a plateau in hill climbing?', 'A flat region of the landscape where neighbouring states have the same value, so the algorithm cannot tell which way to go.'),
Q(2, 'Define local search.', 'A search that keeps one current state and moves to neighbouring states to improve an objective, without storing the path.'),
Q(5, 'Explain hill climbing and its problems.', 'Definition, algorithm, the three variants, local maximum, plateau, ridge with remedies, one N-Queens example.'),
Q(13, 'Discuss hill climbing, its limitations and ways to overcome them.', 'Local search idea and landscape diagram (3), algorithm and variants (4), problems with a sketch (3), remedies and N-Queens application (3).'),
] },

{ id: 'm2-10', mod: 'm2', title: 'Simulated annealing', pr: 'Very High', tags: 'simulated annealing temperature cooling probability e^(-delta/T) n queens local optimum',
body: `
<div class="def"><b>Simulated annealing (SA)</b> is a local search that sometimes accepts a <b>worse</b> move, with a probability that falls as a <b>temperature</b> T falls. It is named after annealing in metallurgy: heat a metal, then cool it slowly so the atoms settle into a low-energy state.</div>
<p>Hill climbing never goes downhill and gets stuck on local maxima. SA walks downhill early (high T) to escape them, then settles as T falls.</p>
<h2>Acceptance rule</h2>
<p>For minimising cost, let ΔE = cost(new) − cost(current).</p>
<pre>ΔE ≤ 0  (better)  → always accept
ΔE &gt; 0  (worse)   → accept with probability  P = e^(−ΔE / T)</pre>
<p>High T: e^(−ΔE/T) near 1, nearly random walk. Low T: near 0, behaves like hill climbing. Example: ΔE = 2, T = 2 gives P = e⁻¹ = 0.37; at T = 0.5 it gives e⁻⁴ = 0.018.</p>
<pre>SIMULATED-ANNEALING(problem, schedule)
  current ← initial state
  for t = 1, 2, 3, …
     T ← schedule(t);  if T = 0: return current
     next ← a randomly chosen neighbour of current
     ΔE ← cost(next) − cost(current)
     if ΔE ≤ 0 or random(0,1) &lt; e^(−ΔE/T): current ← next</pre>
<p><b>Cooling schedule:</b> for example T ← 0.9·T each iteration (geometric). If T falls slowly enough, SA finds the global optimum with probability close to 1.</p>
<h2>N-Queens by simulated annealing (4-queens)</h2>
<ol><li><b>Represent</b> the board as 4 numbers, the row of the queen in each column, e.g. (1,1,2,3). <b>Cost</b> = number of attacking pairs; goal 0.</li><li>Start at T = 3 (say).</li><li>Pick a random column and a random new row: this is the neighbour. Compute ΔE.</li><li>Accept by the rule above; then lower T.</li><li>Stop when cost = 0 or T is very small. The solved example is in the semester paper answers (Q12b).</li></ol>
<table><tr><th>Hill climbing</th><th>Simulated annealing</th></tr>
<tr><td>Accepts only better moves</td><td>Accepts worse moves with probability e^(−ΔE/T)</td></tr>
<tr><td>Stuck at local optima</td><td>Can escape them</td></tr>
<tr><td>No parameters</td><td>Needs a temperature and a cooling schedule</td></tr>
<tr><td>Deterministic for a given start</td><td>Randomised</td></tr></table>
<p>Advantages: escapes local optima, simple, needs no gradient. Disadvantages: result depends on the schedule, many iterations, no guarantee in finite time.</p>`,
qa: [
Q(2, 'Define simulated annealing.', 'A probabilistic local search that accepts worse states with probability e^(−ΔE/T), where the temperature T is gradually lowered, to escape local optima.'),
Q(5, 'Differentiate hill climbing and simulated annealing.', 'Use the table: acceptance rule, local optima, parameters, randomness; add the formula.'),
Q(16, 'Apply a simulated annealing algorithm to solve an N-Queens problem with a suitable example.', '<p>Definition and analogy (2), representation, cost and neighbour (3), the acceptance rule and cooling (3), algorithm (3), a numbered worked run on 4-queens with T, the move, ΔE, P, accept or reject (4), conclusion with advantages (1). See the full solved run in the semester paper Q12b.</p>'),
] },
];

/* Module V: game playing and expert systems. */
const Q = (m, q, a) => ({ m, q, a });

export const T5 = [
{ id: 'm5-1', mod: 'm5', title: 'Game playing and game theory', pr: 'High', tags: 'game playing game theory zero sum payoff nash equilibrium prisoners dilemma types of games adversarial',
body: `
<div class="def"><b>Game playing</b> in AI means designing programs that choose moves in a competitive (adversarial) environment where another player is trying to win. It is a classic test of search, prediction and decision making.</div>
<h2>A game as a search problem</h2>
<table><tr><th>Element</th><th>Meaning (tic-tac-toe)</th></tr>
<tr><td>Initial state</td><td>Empty 3 × 3 board, X to move</td></tr>
<tr><td>Players</td><td>MAX (X) and MIN (O) move alternately</td></tr>
<tr><td>Actions</td><td>Put your mark on an empty square</td></tr>
<tr><td>Result</td><td>Board after the move</td></tr>
<tr><td>Terminal test</td><td>Three in a row, or the board is full</td></tr>
<tr><td>Utility</td><td>+1 win, 0 draw, −1 loss for MAX</td></tr></table>
<h2>Types of games</h2>
<table><tr><th></th><th>Deterministic</th><th>Chance</th></tr>
<tr><td><b>Perfect information</b></td><td>Chess, checkers, Go, tic-tac-toe</td><td>Backgammon, Monopoly</td></tr>
<tr><td><b>Imperfect information</b></td><td>Battleships, Kriegspiel</td><td>Poker, bridge, Scrabble</td></tr></table>
<p>Other classifications: <b>zero-sum</b> (one player’s gain equals the other’s loss) versus non-zero-sum; <b>two-player</b> versus multi-player; <b>cooperative</b> versus non-cooperative.</p>
<h2>Game theory</h2>
<div class="def"><b>Game theory</b> is the mathematical study of strategic decisions made by several players whose outcomes depend on one another’s choices. Terms: <b>player</b>, <b>strategy</b> (complete plan of action), <b>payoff or utility</b>, <b>zero-sum game</b>.</div>
<p><b>Nash equilibrium:</b> a combination of strategies in which no player can do better by changing only their own strategy.</p>
<p><b>Prisoner’s dilemma</b> (years in prison, smaller is better):</p>
<table><tr><th>A \\ B</th><th>Cooperate</th><th>Defect</th></tr>
<tr><td>Cooperate</td><td>(−1, −1)</td><td>(−5, 0)</td></tr>
<tr><td>Defect</td><td>(0, −5)</td><td>(−3, −3)</td></tr></table>
<p>Whatever B does, A is better off defecting (0 &gt; −1 and −3 &gt; −5), and the same for B. So (Defect, Defect) is the Nash equilibrium even though (Cooperate, Cooperate) is better for both.</p>
<p>Applications: economics, auctions, negotiation, security, competitive AI, network routing.</p>`,
qa: [
Q(2, 'Define game playing in AI.', 'Designing programs that select moves in a competitive environment by searching possible moves and replies, usually in two-player turn-taking games.'),
Q(2, 'List any two types of games in AI.', 'Deterministic games with perfect information (chess, checkers) and games of chance (backgammon); also zero-sum and non-zero-sum games, perfect and imperfect information.'),
Q(2, 'What is a zero-sum game?', 'A game in which one player’s gain is exactly the other player’s loss, so the utilities add to zero (or a constant).'),
Q(5, 'Explain game theory and its applications.', 'Definition, players, strategy, payoff, zero-sum, Nash equilibrium, the prisoner’s dilemma matrix with the equilibrium argument, and applications.'),
Q(5, 'Explain the characteristics and types of games in AI.', 'The six elements of a game problem and the 2 × 2 table of types with one example in each cell.'),
] },

{ id: 'm5-2', mod: 'm5', title: 'Game tree and minimax algorithm', pr: 'Very High', tags: 'minimax game tree max min utility evaluation function depth limited ply',
body: `
<div class="def"><b>Game tree.</b> A tree whose root is the current position, whose edges are legal moves and whose levels alternate between MAX and MIN. Leaves are terminal positions with a <b>utility</b>. One move by one player is a <b>ply</b>.</div>
<div class="def"><b>Minimax.</b> Assume both players play optimally. MAX chooses the move whose value is the largest; MIN chooses the move whose value is the smallest. The <b>minimax value</b> of a node is the utility of the best play from there.</div>
<pre>MINIMAX(n) =
   UTILITY(n)                          if n is terminal
   max over children c of MINIMAX(c)   if n is a MAX node
   min over children c of MINIMAX(c)   if n is a MIN node</pre>
<div data-w="diag:minimax"></div>
<p>Leaves left to right: 3, 12, 8 | 2, 4, 6 | 14, 5, 2. MIN nodes: min(3,12,8) = 3, min(2,4,6) = 2, min(14,5,2) = 2. MAX root: max(3,2,2) = <b>3</b>. MAX plays the left move.</p>
<pre>MINIMAX-DECISION(state)
  return the action a that maximises MIN-VALUE(RESULT(state, a))
MAX-VALUE(s): if terminal return UTILITY(s);  v ← −∞;  for each a: v ← max(v, MIN-VALUE(RESULT(s,a)));  return v
MIN-VALUE(s): if terminal return UTILITY(s);  v ← +∞;  for each a: v ← min(v, MAX-VALUE(RESULT(s,a)));  return v</pre>
<h2>Properties</h2>
<table><tr><th>Complete</th><th>Optimal</th><th>Time</th><th>Space</th></tr>
<tr><td>Yes (finite tree)</td><td>Yes against an optimal opponent</td><td>O(bᵐ)</td><td>O(bm) depth-first</td></tr></table>
<p>Chess has b ≈ 35 and m ≈ 100, about 35¹⁰⁰ nodes: impossible. So real programs <b>cut off the search at a depth limit</b> and apply an <b>evaluation function</b> to non-terminal positions: a weighted sum such as material (queen 9, rook 5, bishop and knight 3, pawn 1) plus position features.</p>
<p>Disadvantages: exponential time, relies on a good evaluation function, assumes a perfect opponent. The improvement is <a href="#m5-3">alpha-beta pruning</a>.</p>`,
qa: [
Q(2, 'Define the minimax algorithm.', 'A decision rule for two-player zero-sum games that assumes optimal play: MAX picks the child with the highest value, MIN the child with the lowest, with values backed up from the leaves.'),
Q(2, 'What are the MAX and MIN players?', 'MAX is the player (the AI) who tries to maximise the utility; MIN is the opponent who tries to minimise it.'),
Q(2, 'What is a game tree?', 'A tree of positions in which edges are legal moves and levels alternate between the two players, with utilities at the terminal nodes.'),
Q(5, 'Explain the minimax algorithm with an example.', 'Definition, formula, a small tree with the leaf values written, MIN level values, MAX root value, the recursive pseudocode and the complexity.'),
Q(13, 'Explain game playing as a search problem with minimax, evaluation functions and a worked example.', 'Game as search (3), game tree and ply (2), minimax recursion and pseudocode (4), worked tree (3), cutoff and evaluation function and limitations (1).'),
] },

{ id: 'm5-3', mod: 'm5', title: 'Alpha-beta pruning', pr: 'Very High', tags: 'alpha beta pruning cutoff move ordering minimax optimization',
body: `
<div class="def"><b>Alpha-beta pruning</b> is minimax with two bounds that lets it skip branches that cannot change the final decision. It returns exactly the same value and move as minimax but looks at fewer nodes.</div>
<ul><li><b>α (alpha):</b> the value of the best choice found so far for <b>MAX</b> along the path (a lower bound, starts at −∞).</li><li><b>β (beta):</b> the value of the best choice found so far for <b>MIN</b> along the path (an upper bound, starts at +∞).</li></ul>
<p><b>Prune (cut off) whenever α ≥ β.</b> At a MIN node this is an <i>alpha cutoff</i>; at a MAX node a <i>beta cutoff</i>.</p>
<pre>ALPHA-BETA(s, α, β, isMax)
  if terminal(s): return UTILITY(s)
  if isMax:  v ← −∞
       for each child c:  v ← max(v, ALPHA-BETA(c, α, β, false));  α ← max(α, v);  if α ≥ β: break
       return v
  else:      v ← +∞
       for each child c:  v ← min(v, ALPHA-BETA(c, α, β, true));  β ← min(β, v);  if α ≥ β: break
       return v
call: ALPHA-BETA(root, −∞, +∞, true)</pre>
<h2>Example 1 (leaves 3, 12, 8 | 2, 4, 6 | 14, 5, 2)</h2>
<table><tr><th>Node</th><th>Work</th><th>α, β</th></tr>
<tr><td>Left MIN</td><td>3, 12, 8 give 3</td><td>root α = 3</td></tr>
<tr><td>Middle MIN</td><td>first leaf 2: β = 2 ≤ α = 3, so <b>prune 4 and 6</b></td><td>returns ≤ 2</td></tr>
<tr><td>Right MIN</td><td>14, 5, 2 give 2</td><td>returns 2</td></tr>
<tr><td>Root</td><td>max(3, ≤2, 2)</td><td>value <b>3</b></td></tr></table>
<h2>Example 2 (depth 3: MAX–MIN–MAX; leaves 3, 5 | 6, 9 | 1, 2 | 0, −1)</h2>
<div data-w="diag:alphabeta"></div>
<p>Left MIN: first MAX node (3, 5) = 5, so β = 5. Second MAX node: first leaf 6 gives α = 6 ≥ β = 5, <b>prune leaf 9</b>. Left MIN = 5, root α = 5. Right MIN (α = 5): first MAX node (1, 2) = 2, so β = 2 ≤ α = 5, <b>prune the whole second MAX node (0, −1)</b>. Root = <b>5</b>. Three leaves are never examined.</p>
<h2>Efficiency</h2>
<table><tr><th>Move ordering</th><th>Time</th></tr>
<tr><td>Worst (best moves examined last)</td><td>O(bᵈ), no pruning</td></tr>
<tr><td>Ideal (best moves first)</td><td>O(b^(d/2)): can search twice as deep in the same time</td></tr>
<tr><td>Random order</td><td>about O(b^(3d/4))</td></tr></table>
<p>Good move ordering (captures first, killer moves, iterative deepening) brings it close to the ideal.</p>
<table><tr><th>Minimax</th><th>Alpha-beta</th></tr>
<tr><td>Explores the whole tree</td><td>Skips branches that cannot matter</td></tr>
<tr><td>No bounds</td><td>Carries α and β</td></tr>
<tr><td>O(bᵈ)</td><td>O(b^(d/2)) best case</td></tr>
<tr><td colspan="2">Same final value and move.</td></tr></table>`,
qa: [
Q(2, 'Define alpha-beta pruning.', 'An optimisation of minimax that carries bounds α and β and stops exploring a branch as soon as α ≥ β, because it cannot influence the result.'),
Q(2, 'What are alpha and beta?', 'α is the best (highest) value MAX can already guarantee; β is the best (lowest) value MIN can already guarantee, along the current path.'),
Q(5, 'Differentiate minimax and alpha-beta pruning.', 'Use the table: nodes explored, bounds, complexity, same result.'),
Q(8, 'Apply alpha-beta pruning to a given game tree and name the pruned nodes.', '<p>Write α and β at each node as you go, mark every cut with "α ≥ β" and the node or subtree skipped, give the backed-up value of each internal node and the root value. Examples 1 and 2 above show the format.</p>'),
Q(13, 'Explain alpha-beta pruning with a game tree, the algorithm and its complexity.', 'Definition and bounds (2), pseudocode (3), worked tree with every α, β and cut (6), best and worst case complexity and move ordering (2).'),
] },

{ id: 'm5-4', mod: 'm5', title: 'Tic-tac-toe: game tree, minimax and pruning', pr: 'Very High', tags: 'tic tac toe noughts crosses game tree minimax alpha beta evaluation function worked example',
body: `
<p>This topic shows the method used for the semester-paper question: <i>X is in the centre and O in the top-left corner; construct the game tree for the next two moves, apply minimax to find the best move for X, and identify the nodes that can be pruned.</i></p>
<pre>O . .        squares:  1 2 3
. X .                  4 5 6
. . .                  7 8 9     X to move, 7 empty squares (2, 3, 4, 6, 7, 8, 9)</pre>
<h2>Step 1: game tree, two plies</h2>
<p>Ply 1 is MAX (X): 7 possible moves. Ply 2 is MIN (O): 6 replies to each. The tree has 7 + 42 = 49 nodes, 42 leaves.</p>
<h2>Step 2: evaluation function (positions are not finished after two plies)</h2>
<pre>e(n) = (number of lines still open for X) − (number of lines still open for O)
"open for X" = a row, column or diagonal containing no O</pre>
<p>A win for X would be +100 and a win for O −100; neither can happen in two plies here.</p>
<h2>Step 3: back up the values</h2>
<p>Each X move and the 6 leaf values for O’s replies (in order of the empty squares), with the MIN value:</p>
<table><tr><th>X plays</th><th>Leaf values</th><th>MIN value</th></tr>
<tr><td>2 (top centre)</td><td>0, 1, 0, 0, 0, 0</td><td>0</td></tr>
<tr><td>3 (top right)</td><td>2, 2, 1, 1, 1, 1</td><td><b>1</b></td></tr>
<tr><td>4 (middle left)</td><td>1, 0, 0, 0, 0, 0</td><td>0</td></tr>
<tr><td>6 (middle right)</td><td>1, 0, 1, 0, 0, 0</td><td>0</td></tr>
<tr><td>7 (bottom left)</td><td>2, 1, 2, 1, 1, 1</td><td><b>1</b></td></tr>
<tr><td>8 (bottom centre)</td><td>1, 0, 1, 0, 0, 0</td><td>0</td></tr>
<tr><td>9 (bottom right)</td><td>2, 1, 2, 1, 1, 1</td><td><b>1</b></td></tr></table>
<p>MAX takes the largest: <b>1</b>. X’s best moves are the corners 3, 7 and 9; taking the first, <b>X plays square 3</b>. (X on 3 makes the diagonal 3–5–7 an immediate threat.)</p>
<h2>Step 4: alpha-beta on the same tree</h2>
<p>Take X’s moves in the order 2, 3, 4, 6, 7, 8, 9 and O’s replies in square order.</p>
<table><tr><th>X move</th><th>Leaves evaluated</th><th>Result</th></tr>
<tr><td>2</td><td>all 6</td><td>MIN = 0, root α = 0</td></tr>
<tr><td>3</td><td>all 6</td><td>MIN = 1, root α = 1</td></tr>
<tr><td>4</td><td>1 (value 1)</td><td>β = 1 ≤ α = 1: <b>prune 5 leaves</b></td></tr>
<tr><td>6</td><td>1 (value 1)</td><td><b>prune 5 leaves</b></td></tr>
<tr><td>7</td><td>2 (2, 1)</td><td>β = 1 ≤ 1: <b>prune 4 leaves</b></td></tr>
<tr><td>8</td><td>1 (value 1)</td><td><b>prune 5 leaves</b></td></tr>
<tr><td>9</td><td>2 (2, 1)</td><td><b>prune 4 leaves</b></td></tr></table>
<p>19 of the 42 leaves are evaluated and <b>23 are pruned</b>. The answer is the same: value 1, move 3. Better move ordering (try the corners first) would prune more.</p>
<h2>Remark: perfect play</h2>
<p>Searching to the end of the game instead (utility +1, 0, −1), every X move here leads to a draw, so the true minimax value is 0. The two-ply value 1 is only a heuristic judgement of who has more open lines.</p>`,
qa: [
Q(16, 'An AI agent is playing tic-tac-toe against a human. The current board has X in the centre and O in the top-left corner. Construct a game tree for the next two moves, apply minimax to determine the best move for X, and identify which nodes can be pruned using alpha-beta pruning.', '<p>Solved in full in the semester paper answers (Q15a). Marks: board and rules 1, game tree with 7 and 6 branches 4, evaluation function 2, minimax backing up the 7 MIN values and the choice of square 3 5, alpha-beta table with the 23 pruned leaves 4.</p>'),
Q(5, 'Define an evaluation function for a game with an example.', 'A function that estimates how good a non-terminal position is for MAX, used when the search is cut off at a depth limit. Tic-tac-toe: open lines for X minus open lines for O. Chess: weighted material plus position features.'),
] },

{ id: 'm5-5', mod: 'm5', title: 'Expert systems and their architecture', pr: 'Very High', tags: 'expert system architecture knowledge base inference engine working memory user interface explanation facility mycin dendral shell',
body: `
<div class="def"><b>Expert system.</b> A computer program that uses stored expert knowledge and an inference mechanism to solve problems in a narrow domain at the level of a human expert, and can explain its reasoning.</div>
<h2>Characteristics</h2>
<p>Expert-level performance in one domain; knowledge separate from the reasoning program; explains how it reached a conclusion; handles uncertain or incomplete data; can be updated by editing knowledge, not code.</p>
<h2>Architecture</h2>
<div data-w="diag:esarch"></div>
<table><tr><th>Component</th><th>Role</th></tr>
<tr><td><b>Knowledge base</b></td><td>Domain facts and rules (usually IF–THEN rules) supplied by experts</td></tr>
<tr><td><b>Inference engine</b></td><td>Applies the rules to the facts to derive conclusions, using <b>forward chaining</b> (from facts to conclusions) or <b>backward chaining</b> (from a goal to the facts that prove it); it also resolves conflicts when several rules fire</td></tr>
<tr><td><b>Working memory</b></td><td>Facts about the current case, and the conclusions derived so far</td></tr>
<tr><td><b>User interface</b></td><td>Lets the user enter facts and answer questions, and shows the result</td></tr>
<tr><td><b>Explanation facility</b></td><td>Answers "Why do you ask?" and "How did you conclude that?"</td></tr>
<tr><td><b>Knowledge acquisition module</b></td><td>Lets the knowledge engineer add and update knowledge</td></tr></table>
<p><b>People:</b> the <i>domain expert</i> supplies knowledge, the <i>knowledge engineer</i> encodes it, the <i>user</i> consults the system.</p>
<p><b>Mechanism that applies rules:</b> the inference engine, using the recognise–act cycle: match rules to working memory, choose one (conflict resolution), fire it, update memory, repeat.</p>
<h2>Famous systems</h2>
<p>DENDRAL (chemical structure), MYCIN (bacterial infections, with certainty factors), PROSPECTOR (mineral exploration), XCON (configuring computers).</p>
<h2>Advantages and limits</h2>
<table><tr><th>Advantages</th><th>Limitations</th></tr>
<tr><td>Consistent, always available, keeps scarce expertise, explains answers</td><td>Narrow domain, no common sense, knowledge acquisition is slow and costly, cannot learn by itself, brittle at the edge of its knowledge</td></tr></table>
<p>Applications: medical decision support, fault diagnosis, financial analysis, agriculture, configuration, technical troubleshooting. An expert system supports, but does not replace, a qualified professional.</p>`,
qa: [
Q(2, 'Define expert system.', 'A program that captures the knowledge of a human expert in a narrow domain and uses an inference engine to give expert-level advice and explanations.'),
Q(2, 'Which mechanism is used to apply rules in a rule-based expert system?', 'The inference engine, using forward chaining (data-driven) or backward chaining (goal-driven) with conflict resolution to select which rule fires.'),
Q(2, 'What is a knowledge base?', 'The part of an expert system that stores the domain facts and rules supplied by experts.'),
Q(2, 'What is an inference engine?', 'The component that applies the knowledge-base rules to the known facts to derive new conclusions.'),
Q(5, 'Explain the architecture of an expert system.', 'Draw the block diagram, one or two lines for each of the six components, and name the three kinds of people involved. Add the recognise–act cycle.'),
Q(13, 'Explain the architecture and components of an expert system with its applications and limitations.', 'Definition and characteristics (3), architecture diagram (3), components (4), working steps of a consultation (1), advantages, limitations and applications (2).'),
] },

{ id: 'm5-6', mod: 'm5', title: 'Knowledge acquisition, rule-based and frame-based systems', pr: 'High', tags: 'knowledge acquisition rule based expert system frame based expert system forward backward chaining knowledge engineer',
body: `
<h2>Knowledge acquisition</h2>
<div class="def"><b>Knowledge acquisition</b> is collecting, organising and encoding knowledge from human experts, books, manuals, databases and case records into the knowledge base.</div>
<pre>Identify the domain → Collect knowledge → Analyse → Represent (rules, frames) → Validate → Store → Maintain</pre>
<p>Methods: interviews, observation, case analysis, protocol analysis, questionnaires, machine learning from data. <b>Difficulties:</b> experts cannot always say how they decide; knowledge is incomplete, uncertain and may conflict between experts; it goes out of date; it is expensive and slow (the "knowledge acquisition bottleneck").</p>
<h2>Rule-based expert system</h2>
<p>Knowledge is held as <b>IF–THEN production rules</b>.</p>
<pre>RULE 1  IF temperature &gt; 38 AND cough = yes THEN suspect = flu
RULE 2  IF suspect = flu AND breathless = yes THEN advice = see a doctor</pre>
<ul><li><b>Forward chaining:</b> start from facts (temperature 39, cough), fire Rule 1, add suspect = flu, then fire Rule 2. Good for monitoring and design.</li><li><b>Backward chaining:</b> start from the goal "advice = see a doctor", find Rule 2, then set subgoals suspect = flu (Rule 1) and breathless = yes (ask the user). Good for diagnosis.</li></ul>
<table><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Easy to understand and explain; rules added or changed independently; suits well-defined domains</td><td>Large rule sets are hard to maintain and may conflict; poor with uncertainty; no learning</td></tr></table>
<h2>Frame-based expert system</h2>
<p>A <b>frame</b> describes an object or situation as <b>slots</b> (attributes) with values, defaults and inheritance from parent frames, plus attached procedures (demons).</p>
<pre>FRAME  Car                       FRAME  MyCar  (instance of Car)
  wheels: 4 (default)              brand: Toyota
  engine: [Engine frame]           fuel:  Petrol</pre>
<table><tr><th>Advantages</th><th>Disadvantages</th></tr>
<tr><td>Organises structured knowledge; inheritance saves repetition; defaults handle missing data</td><td>Large frame hierarchies are hard to manage; weak for pure logical reasoning; exceptions need extra mechanisms</td></tr></table>`,
qa: [
Q(2, 'Define knowledge acquisition.', 'The process of gathering, organising and representing knowledge from experts and other sources for storage in an expert system’s knowledge base.'),
Q(5, 'Describe the knowledge acquisition process and its challenges.', 'The seven-step flow, the methods of eliciting knowledge and four difficulties.'),
Q(5, 'Explain rule-based expert systems.', 'Definition, a two-rule example, forward and backward chaining on it, advantages and disadvantages.'),
Q(5, 'Explain frame-based expert systems.', 'Definition, slots and inheritance, the Car frame example, advantages and disadvantages.'),
] },

{ id: 'm5-7', mod: 'm5', title: 'Fuzzy expert systems', pr: 'High', tags: 'fuzzy logic fuzzy expert system membership function fuzzification defuzzification inference centroid',
body: `
<div class="def"><b>Fuzzy logic</b> allows a statement to be true to a <b>degree</b> between 0 and 1 instead of only true or false. A <b>fuzzy set</b> assigns each element a <b>membership value</b> μ(x) ∈ [0, 1]. A <b>fuzzy expert system</b> reasons with such sets and linguistic rules ("IF temperature is high THEN fan speed is fast").</div>
<p>Example: μ_hot(29°C) = 0.7, μ_hot(35°C) = 1.0, μ_hot(20°C) = 0. Crisp logic would call 29°C simply "not hot".</p>
<p>Operations: AND = min, OR = max, NOT = 1 − μ.</p>
<h2>Four stages</h2>
<div data-w="diag:fuzzy"></div>
<ol><li><b>Fuzzification:</b> turn crisp inputs into membership values, using membership functions (triangular, trapezoidal).</li><li><b>Rule base:</b> fuzzy IF–THEN rules written by experts.</li><li><b>Fuzzy inference:</b> evaluate each rule (min for AND), clip or scale its output set, combine the outputs (max).</li><li><b>Defuzzification:</b> turn the combined fuzzy set into one crisp number, usually the <b>centroid</b> (centre of gravity): z = Σ μ(z)·z ⁄ Σ μ(z).</li></ol>
<h2>Example</h2>
<p>Air conditioner. Rule 1: IF temperature is Hot THEN fan is Fast. Rule 2: IF temperature is Warm THEN fan is Medium. At 29°C: μ_hot = 0.7, μ_warm = 0.3. Rule 1 fires at strength 0.7, Rule 2 at 0.3. The clipped output sets are combined and the centroid gives a crisp fan speed between Medium and Fast, closer to Fast.</p>
<table><tr><th>Crisp logic</th><th>Fuzzy logic</th></tr>
<tr><td>True or false only</td><td>Degrees of truth from 0 to 1</td></tr>
<tr><td>Sharp boundaries</td><td>Gradual boundaries</td></tr>
<tr><td>Numbers and exact rules</td><td>Linguistic variables (cold, warm, hot)</td></tr></table>
<p>Applications: air conditioners, washing machines, anti-lock brakes, camera focus, industrial control. Advantages: handles vagueness, simple human-like rules. Disadvantages: membership functions and rules are chosen by hand, no learning on its own.</p>`,
qa: [
Q(2, 'What is fuzzy logic?', 'A form of logic in which truth values range continuously from 0 to 1, so it can represent vague concepts such as "hot" or "tall".'),
Q(2, 'What is fuzzification?', 'Converting a crisp input value into degrees of membership in fuzzy sets.'),
Q(2, 'What is defuzzification?', 'Converting the combined fuzzy output set into a single crisp value, for example by the centroid method.'),
Q(5, 'Describe fuzzy expert systems.', 'Definition, membership function example, the four-stage diagram with one line each, the air-conditioner example, applications, advantages and disadvantages.'),
] },

{ id: 'm5-8', mod: 'm5', title: 'Types of expert systems and case studies', pr: 'Medium', tags: 'types expert systems model based case based case study medical chess recommendation fault diagnosis',
body: `
<table><tr><th>Type</th><th>Knowledge held as</th><th>Example</th></tr>
<tr><td>Rule-based</td><td>IF–THEN rules</td><td>Fault diagnosis</td></tr>
<tr><td>Frame-based</td><td>Frames and slots</td><td>Equipment catalogue</td></tr>
<tr><td>Fuzzy</td><td>Fuzzy sets and rules</td><td>Temperature control</td></tr>
<tr><td>Model-based</td><td>A model of how the system works</td><td>Machine diagnosis</td></tr>
<tr><td>Case-based</td><td>Past cases and their solutions</td><td>Help desk</td></tr></table>
<h2>Case studies</h2>
<h3>1. Medical decision support</h3>
<p>Input: symptoms, history, test results. Processing: match to medical rules, use certainty factors (as MYCIN did). Output: possible diagnoses, suggested tests, treatment advice. It supports the doctor, who decides.</p>
<h3>2. Chess programs</h3>
<p>Techniques: game-tree search, minimax, alpha-beta pruning, evaluation function, opening books and endgame tables. Deep Blue searched about 200 million positions per second; AlphaGo added learning.</p>
<h3>3. Recommendation systems</h3>
<p>Machine learning on user behaviour: collaborative filtering (users like you) and content-based filtering (items like those you liked), then ranking.</p>
<h3>4. Industrial fault diagnosis</h3>
<p>Inputs: sensor readings, error codes. Rule-based or model-based reasoning identifies the likely fault and suggests an inspection and the maintenance action.</p>
<h3>5. Factory planning and scheduling</h3>
<p>Knowledge about machines, tasks, priorities and constraints is used to plan; when a machine breaks down, continuous planning re-plans the schedule (see Module IV).</p>`,
qa: [
Q(5, 'List the types of expert systems with the knowledge representation each uses.', 'Use the table: rule-based, frame-based, fuzzy, model-based and case-based with one example each.'),
Q(13, 'Explain different AI applications through case studies.', 'Choose three of the case studies; for each give objective, input, technique, working steps and output (4 marks each), plus a one-line conclusion.'),
] },
];

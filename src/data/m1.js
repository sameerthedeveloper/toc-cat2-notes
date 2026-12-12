/* Module I: Introduction to AI and problem solving. */
const Q = (m, q, a) => ({ m, q, a });

export const T1 = [
{ id: 'm1-1', mod: 'm1', title: 'What is AI: approaches and history', pr: 'High', tags: 'artificial intelligence definition turing test approaches history rational agent',
body: `
<div class="def"><b>Artificial Intelligence (AI)</b> is the branch of computer science that builds machines and programs able to do tasks that normally need human intelligence: learning, reasoning, problem solving, perception, understanding language and making decisions.</div>
<h2>Four approaches</h2>
<table><tr><th>Approach</th><th>Idea</th><th>Test or tool</th></tr>
<tr><td>Thinking humanly</td><td>Model how the human mind works</td><td>Cognitive science</td></tr>
<tr><td>Acting humanly</td><td>Behave so that a person cannot tell the difference</td><td>Turing test</td></tr>
<tr><td>Thinking rationally</td><td>Correct reasoning by laws of thought</td><td>Logic</td></tr>
<tr><td>Acting rationally</td><td>Do the action that gives the best expected outcome</td><td>Rational agent</td></tr></table>
<p>The <b>rational agent</b> approach is the one modern AI follows: it is general (logic is only one way to be rational) and its goal is mathematically clear.</p>
<h2>Turing test (1950)</h2>
<p>A human interrogator types questions to a hidden person and a hidden machine. If the interrogator cannot tell which is which, the machine passes. It needs natural language processing, knowledge representation, automated reasoning and machine learning.</p>
<h2>Milestones</h2>
<table><tr><th>Year</th><th>Event</th></tr>
<tr><td>1943</td><td>McCulloch and Pitts: artificial neuron model</td></tr>
<tr><td>1950</td><td>Turing proposes the Turing test</td></tr>
<tr><td>1956</td><td>Dartmouth workshop; John McCarthy names the field "Artificial Intelligence"</td></tr>
<tr><td>1970s</td><td>First AI winter: funding falls after limited results</td></tr>
<tr><td>1980s</td><td>Expert systems become commercial</td></tr>
<tr><td>1997</td><td>Deep Blue beats the chess champion Kasparov</td></tr>
<tr><td>2011 / 2016</td><td>Watson wins Jeopardy! / AlphaGo beats Lee Sedol</td></tr>
<tr><td>2012 onward</td><td>Deep learning, then large language models and generative AI</td></tr></table>
<h2>Applications</h2>
<p>Route planning (maps), speech assistants, face recognition, spam filters, recommendation systems, medical diagnosis, fraud detection, self-driving vehicles, game playing.</p>`,
qa: [
Q(2, 'Define Artificial Intelligence.', 'AI is the study and construction of machines and programs that perform tasks needing human intelligence, such as learning, reasoning, problem solving, perception and language understanding.'),
Q(2, 'Who is known as the father of AI, and why?', 'John McCarthy. He coined the term "Artificial Intelligence" at the 1956 Dartmouth workshop and created the LISP language.'),
Q(5, 'Explain the four approaches to AI.', '<p>Thinking humanly (cognitive modelling), acting humanly (Turing test), thinking rationally (laws of thought, logic) and acting rationally (rational agent that maximises expected performance). Draw the 2 × 2 grid: rows human and rational, columns thinking and acting. Modern AI follows acting rationally because it is general and measurable. Give an example such as a robot vacuum choosing a path.</p>'),
Q(5, 'Describe the Turing test and the abilities a machine needs to pass it.', '<p>Interrogator questions a hidden human and a hidden machine through text; if it cannot tell them apart the machine passes. Abilities: natural language processing, knowledge representation, automated reasoning, machine learning. The total Turing test adds computer vision and robotics.</p>'),
] },

{ id: 'm1-2', mod: 'm1', title: 'Intelligent agents and environments', pr: 'Very High', tags: 'agent peas environment simple reflex model based goal utility learning rational agent',
body: `
<div class="def"><b>Intelligent agent.</b> Anything that perceives its environment through <b>sensors</b> and acts on it through <b>actuators</b>, choosing actions to achieve its goals. A <b>rational agent</b> picks the action expected to maximise its performance measure, given what it has perceived so far.</div>
<div data-w="diag:agentloop"></div>
<p><b>Percept:</b> what the sensors give at one moment. <b>Percept sequence:</b> everything perceived so far. <b>Agent function:</b> maps percept sequences to actions. <b>Agent program:</b> the code that implements it.</p>
<h2>PEAS description</h2>
<table><tr><th>Agent</th><th>Performance</th><th>Environment</th><th>Actuators</th><th>Sensors</th></tr>
<tr><td>Vacuum cleaner</td><td>Clean squares, low energy</td><td>Two rooms, dirt</td><td>Wheels, suction</td><td>Dirt sensor, bump</td></tr>
<tr><td>Self-driving car</td><td>Safety, time, comfort</td><td>Roads, traffic, pedestrians</td><td>Steering, brake, accelerator</td><td>Camera, radar, GPS</td></tr>
<tr><td>Medical diagnosis</td><td>Correct diagnosis, low cost</td><td>Patient, hospital</td><td>Display of tests and diagnosis</td><td>Keyboard entry of symptoms</td></tr></table>
<h2>Types of agent programs</h2>
<h3>1. Simple reflex agent</h3>
<p>Chooses the action from the <b>current percept only</b>, using condition–action rules: IF the car in front is braking THEN brake. No memory, so it fails if the environment is only partially observable.</p>
<div data-w="diag:reflex"></div>
<h3>2. Model-based reflex agent</h3>
<p>Keeps an <b>internal state</b> (a model of how the world changes and how its actions affect it) so it can handle partial observability. It updates the state from each percept, then applies rules.</p>
<div data-w="diag:modelbased"></div>
<h3>3. Goal-based agent</h3>
<p>Knows a <b>goal</b> and uses search or planning to find actions that reach it. More flexible than rules: change the goal and the behaviour changes.</p>
<div data-w="diag:goalagent"></div>
<h3>4. Utility-based agent</h3>
<p>Goals give only "achieved or not". A <b>utility function</b> scores how happy each state makes the agent, so it can trade off speed against safety and handle uncertainty by expected utility.</p>
<div data-w="diag:utilityagent"></div>
<h3>5. Learning agent</h3>
<p>Improves with experience. Four parts: <b>performance element</b> (chooses actions), <b>critic</b> (feedback against a standard), <b>learning element</b> (improves the performance element), <b>problem generator</b> (suggests exploratory actions).</p>
<h2>Properties of environments</h2>
<table><tr><th>Property</th><th>Easy side</th><th>Hard side</th></tr>
<tr><td>Observability</td><td>Fully observable (chess)</td><td>Partially observable (poker, Wumpus)</td></tr>
<tr><td>Determinism</td><td>Deterministic (puzzle)</td><td>Stochastic (driving)</td></tr>
<tr><td>Episodes</td><td>Episodic (image classification)</td><td>Sequential (chess)</td></tr>
<tr><td>Change</td><td>Static (crossword)</td><td>Dynamic (traffic)</td></tr>
<tr><td>States</td><td>Discrete (chess)</td><td>Continuous (driving)</td></tr>
<tr><td>Agents</td><td>Single (sudoku)</td><td>Multi-agent (football)</td></tr></table>`,
qa: [
Q(2, 'Define intelligent agent.', 'An agent that perceives its environment through sensors and acts on it through actuators to achieve its goals. A rational agent chooses the action that maximises its expected performance measure.'),
Q(2, 'What is PEAS?', 'The task-environment description of an agent: Performance measure, Environment, Actuators, Sensors.'),
Q(5, 'Differentiate simple reflex and goal-based agents.', '<table><tr><th></th><th>Simple reflex</th><th>Goal-based</th></tr><tr><td>Decides using</td><td>Current percept and condition–action rules</td><td>Goal plus a model, by search or planning</td></tr><tr><td>Memory</td><td>None</td><td>Internal state</td></tr><tr><td>Flexibility</td><td>Rules must be rewritten for a new task</td><td>Change the goal only</td></tr><tr><td>Fails when</td><td>World is partially observable</td><td>Search is too slow</td></tr></table>'),
Q(8, 'Discuss any two types of agent programs with a suitable diagram.', '<p><b>Simple reflex agent (4 marks).</b> Definition: acts on the current percept only. Diagram: Sensors → "What the world is like now" → Condition–action rules → "What action I should do now" → Actuators, with the Environment on both sides. Example: automatic door, vacuum agent "if dirty then suck". Limit: no memory, loops in partially observable worlds.</p><p><b>Goal-based agent (4 marks).</b> Definition: keeps a model of the world and a goal and picks actions that lead to the goal. Diagram: Sensors → State ("what the world is like now") → "What it will be like if I do action A" (uses model of how the world evolves and what my actions do) → Goals → "What action I should do now" → Actuators. Example: route planner. Advantage: flexible, can be changed by changing the goal. Limit: needs search or planning, which can be slow.</p><p>Close by naming the other three types (model-based, utility-based, learning) in one line.</p>'),
Q(13, 'Explain the five types of agents and the properties of task environments.', '<p>Write PEAS first (2 marks), then each of the five agent programs with definition, one-line working and diagram or the part names (7 marks), then the environment-property table: observable, deterministic, episodic, static, discrete, single-agent (4 marks). Finish with one example environment classified, e.g. chess: fully observable, deterministic, sequential, static, discrete, multi-agent.</p>'),
] },

{ id: 'm1-3', mod: 'm1', title: 'AI techniques, models and applications', pr: 'Medium', tags: 'ai techniques symbolic statistical neural hybrid applications traditional programming',
body: `
<div class="def"><b>AI techniques</b> are the methods an AI system uses to represent knowledge, search for solutions, reason, learn from data and make decisions.</div>
<table><tr><th>Technique</th><th>Purpose</th><th>Example</th></tr>
<tr><td>Search</td><td>Find a path through possible states</td><td>Route finding</td></tr>
<tr><td>Knowledge representation</td><td>Store facts in structured form</td><td>Medical knowledge base</td></tr>
<tr><td>Reasoning</td><td>Derive new facts</td><td>Diagnosis</td></tr>
<tr><td>Machine learning</td><td>Learn patterns from data</td><td>Spam filter</td></tr>
<tr><td>Planning</td><td>Order actions to reach a goal</td><td>Robot navigation</td></tr>
<tr><td>Natural language processing</td><td>Understand language</td><td>Chatbot</td></tr>
<tr><td>Computer vision</td><td>Interpret images</td><td>Face recognition</td></tr>
<tr><td>Expert systems</td><td>Expert advice in one domain</td><td>Fault diagnosis</td></tr></table>
<h2>Characteristics of an AI technique</h2>
<p>It captures generalisations, can be understood by the people who provide the knowledge, is easy to modify to correct errors, is usable even when incomplete or inaccurate, and narrows the huge range of possibilities.</p>
<h2>AI models</h2>
<table><tr><th>Model</th><th>Uses</th><th>Example</th></tr>
<tr><td>Symbolic AI</td><td>Logic, rules and symbols</td><td>Rule-based expert system</td></tr>
<tr><td>Statistical AI</td><td>Probability</td><td>Bayesian classifier</td></tr>
<tr><td>Machine learning</td><td>Patterns learned from data</td><td>Decision tree</td></tr>
<tr><td>Neural networks</td><td>Layers of artificial neurons</td><td>Image classification</td></tr>
<tr><td>Hybrid AI</td><td>A combination</td><td>Neural network plus rules</td></tr></table>
<h2>AI versus traditional programming</h2>
<table><tr><th>Traditional</th><th>AI</th></tr>
<tr><td>Programmer writes the rules</td><td>System may learn the rules from data</td></tr>
<tr><td>Fixed behaviour</td><td>Can adapt</td></tr>
<tr><td>Fits well-defined tasks</td><td>Fits complex, uncertain tasks</td></tr></table>`,
qa: [
Q(2, 'List four AI techniques.', 'Search, knowledge representation and reasoning, machine learning, planning (also NLP, computer vision, expert systems).'),
Q(5, 'Describe the major AI techniques with one application each.', '<p>Use the table: search (route finding), knowledge representation (medical knowledge base), reasoning (diagnosis), machine learning (spam detection), planning (robot navigation), NLP (chatbot), vision (face recognition), expert systems (fault diagnosis). One line each earns the marks; add the four characteristics of a good AI technique.</p>'),
Q(5, 'Differentiate traditional programming and AI.', 'In traditional programming the programmer encodes the rules and the output follows the program; in AI the system can learn rules from data and adapt, so it suits complex, uncertain tasks. Draw: data + rules → answers (traditional) against data + answers → rules (learning).'),
] },

{ id: 'm1-4', mod: 'm1', title: 'Problem solving and problem formulation', pr: 'Very High', tags: 'problem formulation state space initial state goal test path cost 8 puzzle toy problems vacuum water jug n-queens',
body: `
<div class="def"><b>Problem solving</b> in AI is finding a sequence of actions that transforms the initial state into a goal state. <b>Problem space (state space)</b> is the set of all states reachable from the initial state by any sequence of actions, together with the actions that connect them.</div>
<h2>Five components of a problem</h2>
<table><tr><th>Component</th><th>Meaning</th></tr>
<tr><td>Initial state</td><td>Where the agent starts</td></tr>
<tr><td>Actions</td><td>What the agent can do in a state</td></tr>
<tr><td>Transition model</td><td>The state that results from an action</td></tr>
<tr><td>Goal test</td><td>Is this state a goal?</td></tr>
<tr><td>Path cost</td><td>Numerical cost of a path, the sum of step costs</td></tr></table>
<p>A <b>solution</b> is an action sequence from the initial state to a goal; an <b>optimal solution</b> has the lowest path cost.</p>
<h2>Problem-solving cycle</h2>
<pre>Goal formulation → Problem formulation → Search → Execute the solution</pre>
<h2>Example 1: 8-puzzle</h2>
<pre>Initial        Goal
1 2 3          1 2 3
4 _ 6          4 5 6
7 5 8          7 8 _</pre>
<ul><li><b>States:</b> location of the 8 tiles and the blank (9!/2 = 181,440 reachable).</li><li><b>Actions:</b> move the blank Left, Right, Up, Down.</li><li><b>Goal test:</b> state matches the goal board.</li><li><b>Path cost:</b> 1 per move.</li></ul>
<h2>Example 2: route finding</h2>
<p>States are cities, actions are roads, step cost is the distance; goal test is "at Bengaluru".</p>
<h2>Example 3: N-Queens (4-queens)</h2>
<p>Place N queens so that no two share a row, column or diagonal. Incremental formulation: states are partial placements, action places a queen in the next row. Solution for N = 4: columns (2, 4, 1, 3).</p>
<pre>. Q . .
. . . Q
Q . . .
. . Q .</pre>
<h2>Example 4: water jug and vacuum world</h2>
<p><b>Water jug (4 L and 3 L, measure 2 L).</b> State (x, y). Rules: fill, empty, pour. One solution: (0,0) → (0,3) → (3,0) → (3,3) → (4,2) → (0,2).</p>
<p><b>Vacuum world.</b> 2 squares, dirty or clean, agent in left or right: 8 states. Actions Left, Right, Suck. Goal: both clean.</p>
<h2>Toy problems versus real-world problems</h2>
<table><tr><th>Toy</th><th>Real-world</th></tr>
<tr><td>Concise exact description</td><td>No single agreed description</td></tr>
<tr><td>Used to compare algorithms</td><td>People care about the answer</td></tr>
<tr><td>Examples: 8-puzzle, N-Queens, vacuum world</td><td>Examples: route finding, airline travel, VLSI layout, robot navigation, protein design</td></tr></table>`,
qa: [
Q(2, 'What is meant by "problem space" in AI?', 'The set of all states that can be reached from the initial state by applying legal actions, with the transitions between them. Searching means exploring this space for a path to a goal state.'),
Q(2, 'What is a goal test?', 'A function that checks whether a given state satisfies the goal condition (for the 8-puzzle: the board equals the goal board).'),
Q(5, 'Explain the five components of a well-defined problem with an example.', '<p>Initial state, actions, transition model, goal test, path cost; example 8-puzzle or route finding (Chennai to Bengaluru). One line per component and the example filled in earns full marks.</p>'),
Q(5, 'Differentiate toy problems and real-world problems.', 'Use the table: toy problems are concise and exact and used to compare algorithms; real-world problems have no single description and their solutions matter to people. Name two of each.'),
Q(13, 'Formulate the 8-puzzle and N-Queens problems and explain the problem-solving process.', '<p>Process (3): formulate goal, formulate problem, search, execute. 8-puzzle (5): states, actions, transition, goal test, path cost with the 3×3 diagram. N-Queens (5): constraints, incremental formulation, a 4-queens solution diagram. Close with the performance criteria: completeness, optimality, time, space.</p>'),
] },

{ id: 'm1-5', mod: 'm1', title: 'Problem types, analysis and representation', pr: 'Medium', tags: 'single state multiple state deterministic stochastic observable problem analysis representation state space tree graph',
body: `
<h2>Types of problems</h2>
<table><tr><th>Type</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Single-state</td><td>Environment deterministic and fully observable; agent knows its exact state</td><td>8-puzzle</td></tr>
<tr><td>Multiple-state (sensorless)</td><td>Agent does not know where it is; reasons about sets of possible states</td><td>Vacuum robot with no sensors</td></tr>
<tr><td>Contingency</td><td>Nondeterministic or partially observable; plan has branches</td><td>Driving in traffic</td></tr>
<tr><td>Exploration</td><td>State and actions unknown; agent must explore</td><td>Robot in a new building</td></tr></table>
<h2>Problem analysis: what to check before choosing a method</h2>
<ol><li>Initial state and goal state.</li><li>Available actions and constraints.</li><li>Size of the state space.</li><li>Is the solution path or only the final state needed?</li><li>Time and memory available.</li><li>Cost of the solution; must it be optimal?</li><li>Uncertainty in the environment.</li><li>Can a heuristic be found?</li></ol>
<h2>Problem representation</h2>
<p>How the problem is stored so that an algorithm can work on it.</p>
<table><tr><th>Method</th><th>Use</th></tr>
<tr><td>State-space graph or tree</td><td>Nodes are states, edges are actions</td></tr>
<tr><td>AND-OR graph</td><td>Problems split into subproblems (next topic)</td></tr>
<tr><td>Logic</td><td>Facts and rules (Module III)</td></tr>
<tr><td>Rules</td><td>IF–THEN productions</td></tr>
<tr><td>Semantic network and frames</td><td>Structured knowledge</td></tr></table>
<pre>        Initial (A)
         /      \\
       (B)      (C)       root = initial state, node = state,
      /   \\       \\       edge = action, path = action sequence,
    (D)   (E)     (F)     goal node = desired final state</pre>
<h2>Searching the state space</h2>
<p>Choose a state, test it for the goal, generate successors, add them to the <b>frontier</b> (open list), repeat until a goal is found or the frontier is empty.</p>`,
qa: [
Q(2, 'Define state space.', 'The set of all states reachable from the initial state by any sequence of actions, usually drawn as a graph with states as nodes and actions as edges.'),
Q(5, 'Describe the types of problems in AI.', '<p>Single-state, multiple-state (sensorless), contingency, exploration, each with a definition and an example; add deterministic vs stochastic and fully vs partially observable as the two properties that decide the type.</p>'),
Q(5, 'Explain problem representation techniques.', 'State-space representation (tree or graph), AND-OR graph, logic, production rules, semantic networks and frames. Draw a small state-space tree and label initial, successor and goal nodes.'),
] },

{ id: 'm1-6', mod: 'm1', title: 'Problem reduction and AND-OR graphs', pr: 'High', tags: 'problem reduction and or graph ao star decomposition subproblems',
body: `
<div class="def"><b>Problem reduction</b> solves a hard problem by splitting it into smaller subproblems, solving those, and combining the answers. The structure is shown by an <b>AND-OR graph</b>.</div>
<ul><li><b>OR node:</b> the problem can be solved by <i>any one</i> of its children (alternatives).</li><li><b>AND node (AND arc):</b> <i>all</i> children must be solved (components).</li></ul>
<div data-w="diag:andor"></div>
<p>To solve the main problem, solve Problem A <b>and</b> Problem B; Problem B can be solved by Method 1 <b>or</b> Method 2.</p>
<h2>Example: going to college</h2>
<p>Goal "reach college" = (get to bus stop) AND (take bus) AND (walk to class). "Get to bus stop" = (walk) OR (auto).</p>
<h2>AO* algorithm (informed search on AND-OR graphs)</h2>
<ol><li>Start with the initial node; its cost is h(n).</li><li>Expand the most promising unsolved node on the current best partial solution graph.</li><li>For an OR node cost = min over children of (step cost + child cost). For an AND arc cost = sum of the children's costs + arc cost.</li><li>Propagate the new costs back to the root; mark a node solved when its chosen arc has all children solved.</li><li>Repeat until the root is solved. The solution is a subgraph, not a path.</li></ol>
<h2>Applications</h2>
<p>Theorem proving, symbolic integration, game playing, diagnosis, automated planning.</p>`,
qa: [
Q(2, 'What is problem reduction?', 'Dividing a complex problem into smaller subproblems, solving them separately and combining the solutions.'),
Q(2, 'What is an AND-OR graph?', 'A graph that shows decomposition: an AND arc means all child subproblems must be solved, an OR branch means any one child is enough.'),
Q(5, 'Describe AND-OR graphs with an example.', '<p>Definition, AND node and OR node meaning, the diagram above, the journey example, and one sentence on AO*: it expands the best partial solution graph and revises costs upward, so the solution is a subgraph.</p>'),
] },

{ id: 'm1-7', mod: 'm1', title: 'Machine learning and data acquisition', pr: 'Very High', tags: 'machine learning supervised unsupervised reinforcement data acquisition workflow classification regression clustering',
body: `
<div class="def"><b>Machine learning (ML)</b> is the part of AI in which a system learns patterns from data and improves its performance without being given every rule explicitly.</div>
<h2>Data acquisition</h2>
<p>Collecting the data used to train and test a model: databases, web and APIs, sensors and IoT devices, images and video, documents, user interaction logs. Quality matters more than quantity: data must be relevant, accurate, representative and legal to use.</p>
<h2>Types of learning</h2>
<table><tr><th></th><th>Supervised</th><th>Unsupervised</th><th>Reinforcement</th></tr>
<tr><td>Training data</td><td>Labelled (input and correct output)</td><td>Unlabelled</td><td>Rewards and penalties from the environment</td></tr>
<tr><td>Goal</td><td>Learn a mapping to predict outputs</td><td>Discover structure or patterns</td><td>Learn a policy that maximises total reward</td></tr>
<tr><td>Feedback</td><td>Direct, from labels</td><td>None</td><td>Delayed reward</td></tr>
<tr><td>Tasks</td><td>Classification, regression</td><td>Clustering, association, dimensionality reduction</td><td>Control, games, robotics</td></tr>
<tr><td>Algorithms</td><td>Decision tree, k-NN, SVM, linear regression, neural network</td><td>k-means, hierarchical clustering, PCA, Apriori</td><td>Q-learning, policy gradient</td></tr>
<tr><td>Example</td><td>Spam detection, house price prediction</td><td>Customer segmentation</td><td>Game-playing agent</td></tr></table>
<p>Semi-supervised learning uses a small labelled set plus a large unlabelled set.</p>
<h2>Machine learning workflow</h2>
<pre>Problem definition → Data collection → Cleaning and preprocessing → Exploratory data analysis
→ Feature engineering and selection → Model training → Evaluation → Deployment → Monitoring and retraining</pre>
<ol><li><b>Problem definition:</b> what to predict and how success is measured.</li><li><b>Collection:</b> gather relevant data.</li><li><b>Cleaning:</b> remove duplicates, handle missing values and outliers.</li><li><b>EDA:</b> statistics and plots to understand the data.</li><li><b>Features:</b> create and choose useful inputs.</li><li><b>Training:</b> fit the model on the training set.</li><li><b>Evaluation:</b> accuracy, precision, recall, F1 on unseen test data.</li><li><b>Deployment:</b> release to users.</li><li><b>Maintenance:</b> watch for drift and retrain.</li></ol>
<p><b>Overfitting:</b> model memorises training data and does badly on new data. <b>Underfitting:</b> model too simple to capture the pattern.</p>`,
qa: [
Q(2, 'Differentiate supervised and unsupervised learning.', 'Supervised learning trains on labelled data to predict outputs (classification, regression); unsupervised learning finds patterns in unlabelled data (clustering).'),
Q(2, 'What is reinforcement learning?', 'A learning method in which an agent interacts with an environment and learns, from rewards and penalties, the actions that maximise cumulative reward.'),
Q(8, 'Compare and contrast supervised and unsupervised learning techniques.', '<p>Write a table of at least six rows (4 marks): data, goal, feedback, tasks, algorithms, example, evaluation (supervised: accuracy and error against labels; unsupervised: cluster quality, no ground truth), difficulty (supervised needs costly labels). <b>Similarities (2):</b> both learn from data, both need preprocessing and feature selection, both can overfit. <b>Example (2):</b> supervised: predict whether an email is spam from labelled mails; unsupervised: group customers by purchase behaviour with k-means. Mention reinforcement learning in one line as the third type.</p>'),
Q(5, 'Explain the machine learning workflow.', 'Draw the nine-box flow (problem definition to maintenance) and give one line for each box.'),
Q(13, 'Explain data acquisition, the types of machine learning and the ML workflow.', '<p>Data sources and quality (3), three types with table and examples (6), workflow with diagram (4). Mention overfitting and evaluation metrics to finish.</p>'),
] },

{ id: 'm1-8', mod: 'm1', title: 'Travelling salesman problem by dynamic programming', pr: 'Very High', tags: 'tsp travelling salesman dynamic programming held karp shortest tour subsets',
body: `
<div class="def"><b>Travelling Salesman Problem (TSP).</b> Given n cities and the distance between every pair, find the shortest tour that starts at a city, visits every other city exactly once and returns to the start.</div>
<p>Brute force checks (n − 1)! tours. The <b>dynamic programming (Held–Karp)</b> method reduces this to O(n² · 2ⁿ) time and O(n · 2ⁿ) space by remembering the best way to cover each subset.</p>
<h2>Recurrence</h2>
<p>Let <b>g(i, S)</b> be the length of the shortest path that starts at city i, visits every city in the set S exactly once and ends at the start city 1.</p>
<pre>g(i, ∅) = c(i, 1)
g(i, S) = min over j ∈ S of [ c(i, j) + g(j, S − {j}) ]
answer  = g(1, {2, 3, …, n})</pre>
<h2>Method</h2>
<ol><li>Fill g(i, ∅) for every city: the direct cost back to the start.</li><li>Fill sets of size 1, then 2, …, n − 2. For each i and S not containing i or the start, take the minimum over j ∈ S.</li><li>Compute g(1, all others) and trace back which j gave the minimum to read the tour.</li></ol>
<h2>Example: 4 cities</h2>
<pre>cost  1  2  3  4
1     0 10 15 20
2     5  0  9 10
3     6 13  0 12
4     8  8  9  0</pre>
<p><b>Size 0:</b> g(2,∅) = 5, g(3,∅) = 6, g(4,∅) = 8.</p>
<p><b>Size 1:</b> g(2,{3}) = 9 + 6 = 15; g(2,{4}) = 10 + 8 = 18; g(3,{2}) = 13 + 5 = 18; g(3,{4}) = 12 + 8 = 20; g(4,{2}) = 8 + 5 = 13; g(4,{3}) = 9 + 6 = 15.</p>
<p><b>Size 2:</b> g(2,{3,4}) = min(9 + g(3,{4}), 10 + g(4,{3})) = min(29, 25) = 25 (via 4); g(3,{2,4}) = min(13 + 18, 12 + 13) = 25 (via 4); g(4,{2,3}) = min(8 + 15, 9 + 18) = 23 (via 2).</p>
<p><b>Size 3:</b> g(1,{2,3,4}) = min(10 + 25, 15 + 25, 20 + 23) = <b>35</b>, via city 2.</p>
<p>Tour: 1 → 2 → 4 → 3 → 1 (cost 10 + 10 + 9 + 6 = 35).</p>
<p>The paper’s five-city problem is solved the same way in <a href="#sem">the semester paper answers</a> (Q11b).</p>`,
qa: [
Q(2, 'State the Travelling Salesman Problem.', 'Find the minimum-cost tour that visits every city exactly once and returns to the starting city.'),
Q(5, 'Write the recurrence used to solve TSP by dynamic programming and state its complexity.', 'g(i, ∅) = c(i,1); g(i, S) = min over j in S of c(i,j) + g(j, S − {j}); answer g(1, {2..n}). Time O(n² 2ⁿ), space O(n 2ⁿ), against (n−1)! for brute force.'),
Q(16, 'Find the shortest tour for a given cost matrix using the dynamic approach.', '<p>Write the recurrence (2), the table for each subset size from 0 up to n − 2 showing the min and the chosen city (10), the final g(1, all) (2), the tour traced back with its cost (2). See the worked 4-city example above and the solved 5-city paper question.</p>'),
] },
];

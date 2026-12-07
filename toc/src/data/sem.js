/* Semester end examination, December 2025 (02/12/2025 FN). CSD 3101, 100 marks, 3 hours. Every answer solved. */
const pre = (s) => `<pre>${s}</pre>`;

export const SEM = [
{ part: 'Part A · 10 × 2 = 20 marks', qs: [
{ n: '1', m: 2, q: 'Write the basic terminologies of finite automata.', a: `<p><b>Alphabet Σ:</b> a finite, non-empty set of symbols, e.g. {0, 1}. <b>String:</b> a finite sequence of symbols; ε is the empty string and |w| is the length. <b>Language:</b> a set of strings over Σ, so a subset of Σ*.</p><p><b>States Q, start state q₀, final states F, transition function δ.</b> A finite automaton is the 5-tuple M = (Q, Σ, δ, q₀, F).</p>` },
{ n: '2', m: 2, q: 'Differentiate between NFA and DFA.', a: `<table><tr><th></th><th>DFA</th><th>NFA</th></tr>
<tr><td>δ</td><td>Q × Σ → Q: exactly one next state</td><td>Q × Σ → 2^Q: zero, one or many</td></tr>
<tr><td>ε moves</td><td>Not allowed</td><td>Allowed (ε-NFA)</td></tr>
<tr><td>Accepts w if</td><td>The one path ends in F</td><td>Some path ends in F</td></tr>
<tr><td>Size</td><td>Can need up to 2ⁿ states</td><td>Fewer states, easier to design</td></tr></table><p>Both accept exactly the regular languages (subset construction).</p>` },
{ n: '3', m: 2, q: 'Draw the NFA for the language L = {0ⁿ1ᵐ | n, m ≥ 1}.', a: `<p>Regular expression 00*11*. Start q0, final q2.</p>${pre(`q0 --0--> q1        q1 --0--> q1   (loop)
q1 --1--> q2        q2 --1--> q2   (loop)
final: q2`)}<p>Accepts 01, 0011, 0111. Rejects 0, 1, 10.</p>` },
{ n: '4', m: 2, q: 'Define ε-closure with an example.', a: `<p>ECLOSE(q) is the set of states reachable from q using only ε-moves, q itself included.</p><p>Example: q0 –ε→ q1 –ε→ q2. ECLOSE(q0) = {q0, q1, q2}, ECLOSE(q1) = {q1, q2}, ECLOSE(q2) = {q2}.</p>` },
{ n: '5', m: 2, q: 'List the four operators of regular expression.', a: `<p><b>1. Union</b> R + S. <b>2. Concatenation</b> RS. <b>3. Kleene closure</b> R*. <b>4. Positive closure</b> R⁺ = RR* (parentheses group).</p><p>Precedence: * highest, then concatenation, then +.</p>` },
{ n: '6', m: 2, q: 'Give the regular expression for the set of all strings having odd number of a’s and even number of b’s.', a: `<p>Take the parity DFA with states EE (start), OE (final), EO, OO and eliminate OO, then EO. With</p>${pre(`R₁₁ = b(aa)*b            R₁₂ = a + b(aa)*ab
R₂₁ = a + ba(aa)*b       R₂₂ = bb + ba(aa)*ab

RE = ( R₁₁ + R₁₂ R₂₂* R₂₁ )* R₁₂ R₂₂*`)}<p>Check: a, aab, bab, aaa are in; ab, aa, b are out. (I checked this RE against the DFA for every string up to length 12.)</p>` },
{ n: '7', m: 2, q: 'Write the tuple representation of CFG.', a: `<p>G = (V, T, P, S): V variables (non-terminals), T terminals, P productions of the form A → α with A ∈ V and α ∈ (V ∪ T)*, S ∈ V the start symbol.</p><p>Example: G = ({S}, {a, b}, {S → aSb | ε}, S) generates aⁿbⁿ.</p>` },
{ n: '8', m: 2, q: 'State the two normal forms and give an example.', a: `<p><b>Chomsky normal form:</b> every rule is A → BC or A → a. Example: S → AB | a, A → a, B → b.</p><p><b>Greibach normal form:</b> every rule is A → aα with α ∈ V*. Example: S → aSB | aB, B → b.</p>` },
{ n: '9', m: 2, q: 'Give the tuple representation of push down automata.', a: `<p>P = (Q, Σ, Γ, δ, q₀, Z₀, F): states, input alphabet, stack alphabet, transition function δ: Q × (Σ ∪ {ε}) × Γ → finite subsets of Q × Γ*, start state, initial stack symbol, final states.</p>` },
{ n: '10', m: 2, q: 'Define instantaneous description of Turing machine.', a: `<p>An ID records the whole configuration in one string: <b>α₁ q α₂</b>. The tape holds α₁α₂, the machine is in state q, and the head reads the first symbol of α₂.</p><p>Example: XaqbY means state q, head on b. A move is written ID₁ ⊢ ID₂.</p>` },
] },

{ part: 'Part B · 4 × 16 = 64 marks', qs: [
{ n: '11a', m: 16, q: 'Prove by mathematical induction, for every n ≥ 1: (i) 1² + 2² + 3² + … + n² = n(n+1)(2n+1)/6, (ii) 1 + 4 + 7 + … + (3n−2) = n(3n−1)/2.', a: `<p><b>(i) P(n): Σ k² = n(n+1)(2n+1)/6</b></p>
<p><b>Basis, n = 1:</b> LHS = 1. RHS = 1·2·3/6 = 1. True.</p>
<p><b>Hypothesis:</b> assume P(k): 1² + … + k² = k(k+1)(2k+1)/6.</p>
<p><b>Step, prove P(k+1):</b></p>${pre(`1² + … + k² + (k+1)² = k(k+1)(2k+1)/6 + (k+1)²
                     = (k+1)[k(2k+1) + 6(k+1)] / 6
                     = (k+1)(2k² + 7k + 6) / 6
                     = (k+1)(k+2)(2k+3) / 6
                     = (k+1)((k+1)+1)(2(k+1)+1) / 6`)}<p>This is P(k+1). By induction P(n) holds for all n ≥ 1. ∎</p>
<p><b>(ii) P(n): 1 + 4 + 7 + … + (3n−2) = n(3n−1)/2</b></p>
<p><b>Basis, n = 1:</b> LHS = 1. RHS = 1·2/2 = 1. True.</p>
<p><b>Hypothesis:</b> 1 + 4 + … + (3k−2) = k(3k−1)/2.</p>
<p><b>Step:</b> the next term is 3(k+1)−2 = 3k+1.</p>${pre(`k(3k−1)/2 + (3k+1) = (3k² − k + 6k + 2) / 2
                   = (3k² + 5k + 2) / 2
                   = (k+1)(3k+2) / 2
                   = (k+1)(3(k+1) − 1) / 2`)}<p>This is P(k+1), so the formula holds for all n ≥ 1. ∎</p>
<p class="mini">Marks: basis 2, hypothesis 2, step with algebra 4, conclusion, for each part.</p>` },
{ n: '11b', m: 16, q: 'OR · Explain about the central concepts of automata theory and the applications of finite automata.', a: `<p><b>Central concepts</b></p>
<table><tr><th>Concept</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Alphabet Σ</td><td>Finite non-empty set of symbols</td><td>{0,1}, {a,…,z}</td></tr>
<tr><td>String</td><td>Finite sequence over Σ; ε empty, |w| length</td><td>0110, |0110| = 4</td></tr>
<tr><td>Powers of Σ</td><td>Σᵏ = strings of length k; Σ* = ∪Σᵏ; Σ⁺ = Σ* − {ε}</td><td>Σ² = {00,01,10,11}</td></tr>
<tr><td>Concatenation</td><td>xy: x followed by y; εw = wε = w</td><td>01·10 = 0110</td></tr>
<tr><td>Language</td><td>Any L ⊆ Σ*</td><td>{0ⁿ1ⁿ}, ∅, {ε}</td></tr>
<tr><td>Problem</td><td>Membership question: is w ∈ L?</td><td>Is a number prime?</td></tr></table>
<p><b>Automaton:</b> an abstract machine that reads a string and says accept or reject. Hierarchy: finite automata (regular) ⊂ pushdown automata (context-free) ⊂ linear bounded automata (context-sensitive) ⊂ Turing machines (recursively enumerable).</p>
<p><b>Applications of finite automata</b></p>
<ol><li><b>Lexical analysis in compilers:</b> tokens (identifiers, numbers, keywords) are regular and recognised by a DFA (lex, flex).</li>
<li><b>Text search:</b> grep, editors and regex engines compile a pattern into an automaton.</li>
<li><b>Digital circuit design:</b> sequential circuits, vending machines, traffic lights are finite-state machines.</li>
<li><b>Protocol verification:</b> network protocols such as TCP connection states are modelled and checked as FSMs.</li>
<li><b>Spell checkers and natural language processing:</b> dictionaries and morphology as automata.</li>
<li><b>Hardware and software model checking, game AI, elevator control.</b></li></ol>
<p>Draw one small DFA (e.g. ends in 01) as an illustration to secure full marks.</p>` },

{ n: '12a (i)', m: 8, q: 'Construct a DFA that accepts binary strings such that the second symbol from the left end is 0.', a: `<p>Read the first symbol (any), then check the second. M = ({q0, q1, q2, qd}, {0,1}, δ, q0, {q2}).</p>
<table><tr><th>State</th><th>0</th><th>1</th></tr><tr><td>→ q0</td><td>q1</td><td>q1</td></tr><tr><td>q1</td><td>q2</td><td>qd</td></tr><tr><td>* q2</td><td>q2</td><td>q2</td></tr><tr><td>qd (dead)</td><td>qd</td><td>qd</td></tr></table>
<p>q0: nothing read. q1: one symbol read. q2: second symbol was 0, accept whatever follows. qd: second symbol was 1, reject forever.</p>${pre(`δ̂(q0, 101) : q0 -1→ q1 -0→ q2 -1→ q2   accepted
δ̂(q0, 110) : q0 -1→ q1 -1→ qd -0→ qd   rejected`)}` },
{ n: '12a (ii)', m: 8, q: 'Design the NFA and DFA that accepts the string ending with aba.', a: `<p><b>NFA</b> (guess where the last aba starts), final q3:</p>
<table><tr><th>State</th><th>a</th><th>b</th></tr><tr><td>→ q0</td><td>{q0, q1}</td><td>{q0}</td></tr><tr><td>q1</td><td>∅</td><td>{q2}</td></tr><tr><td>q2</td><td>{q3}</td><td>∅</td></tr><tr><td>* q3</td><td>∅</td><td>∅</td></tr></table>
<p><b>DFA by subset construction</b> (rename A = {q0}, B = {q0,q1}, C = {q0,q2}, D = {q0,q1,q3}):</p>
<table><tr><th>DFA state</th><th>a</th><th>b</th></tr><tr><td>→ A</td><td>B</td><td>A</td></tr><tr><td>B</td><td>B</td><td>C</td></tr><tr><td>C</td><td>D</td><td>A</td></tr><tr><td>* D</td><td>B</td><td>C</td></tr></table>
<p>Meaning: A = no progress, B = seen a, C = seen ab, D = seen aba. From D on b we have …abab, whose suffix ab is progress C (overlap).</p>${pre(`DFA on ababa: A -a→ B -b→ C -a→ D -b→ C -a→ D   accepted
DFA on abab : A -a→ B -b→ C -a→ D -b→ C        rejected`)}` },
{ n: '12b', m: 16, q: 'OR · Convert the given non-deterministic finite automata to deterministic finite automata using subset construction method. (NFA: q0 –a→ q2, q0 –a→ q1, q2 –a,b→ q2, q2 –a→ q1; start q0, final q1.)', a: `<p><b>Reading the figure.</b> q0 on a goes to q1 and q2; q2 loops on a and b and also goes to q1 on a; q0 has no b-move; q1 (final) has no moves. Say this reading in the exam.</p>
<p><b>NFA table</b></p>
<table><tr><th>State</th><th>a</th><th>b</th></tr><tr><td>→ q0</td><td>{q1, q2}</td><td>∅</td></tr><tr><td>* q1</td><td>∅</td><td>∅</td></tr><tr><td>q2</td><td>{q1, q2}</td><td>{q2}</td></tr></table>
<p><b>Subset construction</b> (start from {q0}, add each new subset as it appears):</p>
${pre(`[q0]      a: δ(q0,a) = {q1,q2}                  → new  [q1,q2]
          b: ∅                                  → new  ∅ (dead)
[q1,q2]   a: δ(q1,a) ∪ δ(q2,a) = ∅ ∪ {q1,q2}    = [q1,q2]
          b: δ(q1,b) ∪ δ(q2,b) = ∅ ∪ {q2}       → new  [q2]
[q2]      a: {q1,q2}      b: {q2}
∅         a: ∅            b: ∅`)}
<table><tr><th>DFA state</th><th>a</th><th>b</th></tr><tr><td>→ A = [q0]</td><td>B</td><td>∅</td></tr><tr><td>* B = [q1,q2]</td><td>B</td><td>C</td></tr><tr><td>C = [q2]</td><td>B</td><td>C</td></tr><tr><td>∅ (dead)</td><td>∅</td><td>∅</td></tr></table>
<p>Final states are the subsets that contain q1: only B. Four DFA states out of 2³ = 8 possible.</p>
<p><b>Language:</b> starts with a and ends with a, i.e. a + a(a+b)*a.</p>${pre(`abba : A -a→ B -b→ C -b→ C -a→ B   accepted
ab   : A -a→ B -b→ C                rejected
ba   : A -b→ ∅ -a→ ∅                rejected`)}<p class="mini">Marks: NFA table 3, construction steps 7, DFA table and diagram 4, test string 2.</p>` },

{ n: '13a (i)', m: 8, q: 'Build a regular expression corresponding to the automata using Arden’s theorem. (q1 start and final with a loop on a; q1 –b→ q2; q2 loop on b; q2 –a→ q3; q3 –b→ q2; q3 –a→ q1.)', a: `<p><b>Arden’s theorem:</b> if P does not contain ε, the equation R = Q + RP has the unique solution R = QP*.</p>
<p><b>Equations</b> (one per state: incoming edges, plus ε for the start state):</p>${pre(`q1 = ε + q1·a + q3·a
q2 = q1·b + q2·b + q3·b
q3 = q2·a`)}
<p><b>Solve.</b> Put q3 into q2:</p>${pre(`q2 = q1·b + q2·b + q2·ab = q1·b + q2(b + ab)
     ⇒ q2 = q1·b(b + ab)*                       (Arden, P = b + ab)`)}
<p>Put q3 = q2·a into q1:</p>${pre(`q1 = ε + q1·a + q2·aa = ε + q1·a + q1·b(b + ab)*aa
   = ε + q1( a + b(b + ab)*aa )
     ⇒ q1 = ε·( a + b(b + ab)*aa )*              (Arden)`)}
<p>q1 is the only final state, so</p><p><b>RE = ( a + b(b + ab)*aa )*</b></p><p class="mini">Checked against the automaton for every string up to length 10.</p>` },
{ n: '13a (ii)', m: 8, q: 'Create an ε-NFA for the regular expression (a|b)*(ab+ba)aab* using Thompson’s construction.', a: `<p><b>Rules used:</b> one symbol a gives i –a→ f. Union R|S: new start with ε to both, both ends ε to a new final. Concatenation RS: end of R joined to start of S. Star R*: new start and final; ε start→R, ε start→final, ε R-end→R-start, ε R-end→final.</p>
<p><b>Build in pieces</b> (q0 start, q18 final):</p>
${pre(`(a|b)*     q0 –ε→ q1, q0 –ε→ q7
           q1 –ε→ q2, q1 –ε→ q4
           q2 –a→ q3,  q4 –b→ q5
           q3 –ε→ q6,  q5 –ε→ q6
           q6 –ε→ q1 (repeat), q6 –ε→ q7

(ab+ba)    q7 –ε→ q8,  q7 –ε→ q10
           q8 –a→ q9 –b→ q12
           q10 –b→ q11 –a→ q12

a a        q12 –ε→ q13 –a→ q14 –a→ q15

b*         q15 –ε→ q16, q15 –ε→ q18
           q16 –b→ q17
           q17 –ε→ q16 (repeat), q17 –ε→ q18      final: q18`)}
<p>Draw it left to right as four boxes joined in a chain: star box, union box, a-a chain, star box. Check with abaa: q0 ε→q7 ε→q8 a→q9 b→q12 ε→q13 a→q14 a→q15 ε→q18, accepted.</p>` },
{ n: '13b (i)', m: 8, q: 'OR · Justify that L = {aⁿbⁿ | n ≥ 0} is not regular using pumping lemma.', a: `<ol><li>Assume L is regular. Let p be its pumping length.</li>
<li>Choose w = aᵖbᵖ ∈ L, |w| = 2p ≥ p.</li>
<li>Any split w = xyz with |xy| ≤ p and |y| ≥ 1 has xy inside the first p symbols, so y = aᵏ with 1 ≤ k ≤ p.</li>
<li>Pump i = 2: xy²z = aᵖ⁺ᵏbᵖ.</li>
<li>p + k ≠ p since k ≥ 1, so the counts differ and xy²z ∉ L. (i = 0 also works: aᵖ⁻ᵏbᵖ.)</li>
<li>This contradicts the pumping lemma, so L is not regular. ∎</li></ol>
<p><b>Intuition:</b> a DFA with p states cannot remember an unbounded count of a’s.</p>` },
{ n: '13b (ii)', m: 8, q: 'OR · Prove the equivalence of two finite automata with a suitable example.', a: `<p><b>Method (comparison / product table):</b> run both machines together. Start with the pair (start₁, start₂). For each pair and each symbol, find the next pair. If any reachable pair has one final and one non-final state, the automata are <b>not</b> equivalent. If every reachable pair is both final or both non-final, they are <b>equivalent</b>.</p>
<p><b>Example.</b> M₁: states A (start, final), B. A –0→ B, A –1→ A, B –0→ A, B –1→ B (even number of 0s).<br>M₂: states P (start, final), Q, R. P –0→ Q, P –1→ P, Q –0→ R, Q –1→ Q, R –0→ Q, R –1→ R, with R final.</p>
<table><tr><th>Pair</th><th>on 0</th><th>on 1</th><th>Both same type?</th></tr>
<tr><td>(A, P)</td><td>(B, Q)</td><td>(A, P)</td><td>both final ✓</td></tr>
<tr><td>(B, Q)</td><td>(A, R)</td><td>(B, Q)</td><td>both non-final ✓</td></tr>
<tr><td>(A, R)</td><td>(B, Q)</td><td>(A, R)</td><td>both final ✓</td></tr></table>
<p>No new pairs, no mixed pair: <b>M₁ ≡ M₂</b>. Both accept strings with an even number of 0s.</p>
<p><b>Alternative:</b> minimise both DFAs (table-filling); they are equivalent iff the minimal DFAs are identical up to state names. Here M₂’s P and R are equivalent and merge, giving M₁.</p>` },

{ n: '14a (i)', m: 8, q: 'Show that L = {aᵖ | p is a prime number} is not context free language using pumping lemma.', a: `<ol><li>Assume L is context-free with pumping length n.</li>
<li>Choose a prime p ≥ n + 2 and w = aᵖ ∈ L.</li>
<li>Write w = uvxyz with |vxy| ≤ n, |vy| ≥ 1. Let |vy| = m, so 1 ≤ m ≤ n.</li>
<li>uvⁱxyⁱz = a^(p + (i−1)m). Choose <b>i = p + 1</b>: length = p + pm = p(1 + m).</li>
<li>p ≥ 2 and 1 + m ≥ 2, so p(1 + m) is composite, not prime. So uvᵖ⁺¹xyᵖ⁺¹z ∉ L.</li>
<li>Contradiction, so L is not context-free. ∎</li></ol>
<p class="mini">The same proof also shows L is not regular. Over a one-letter alphabet, CFL = regular.</p>` },
{ n: '14a (ii)', m: 8, q: 'Derive the input string w = aabab for the grammar S → AB | aaB | AaB | AaaB, A → a | Aa, B → b, and prove the grammar is ambiguous or not.', a: `<p><b>Step 1: what the grammar generates.</b> A → a | Aa gives a⁺. B → b gives b. So S gives a⁺b (AB), aab (aaB), a≥2 b (AaB), a≥3 b (AaaB). <b>L(G) = {aⁿb | n ≥ 1}</b>: some a’s followed by one b at the end.</p>
<p><b>Step 2: w = aabab.</b> It has a b in the middle, so <b>w ∉ L(G) and cannot be derived</b>. Write this clearly; the printed string is most likely meant to be <b>aab</b>.</p>
<p><b>Step 3: ambiguity, using aab.</b> Three different leftmost derivations:</p>${pre(`(1) S ⇒ aaB ⇒ aab
(2) S ⇒ AB  ⇒ AaB ⇒ aaB ⇒ aab        (A → Aa, A → a)
(3) S ⇒ AaB ⇒ aaB ⇒ aab              (A → a)`)}
<p>Each gives a different parse tree (root S with children aaB, AB, or AaB). A string with more than one leftmost derivation means <b>the grammar is ambiguous</b>. ∎</p>
<p><b>Unambiguous equivalent:</b> S → Ab, A → aA | a.</p>` },
{ n: '14b (i)', m: 8, q: 'OR · Construct the Greibach normal form equivalent to the grammar S → AA | 0, A → SS | 1.', a: `<p><b>Step 0.</b> Already in CNF. Rename S = A₁, A = A₂.</p>${pre(`A₁ → A₂A₂ | 0
A₂ → A₁A₁ | 1`)}
<p><b>Step 1: make A₂-rules start with a variable of higher index or a terminal.</b> A₂ → A₁A₁ violates; substitute A₁:</p>${pre(`A₂ → A₂A₂A₁ | 0A₁ | 1`)}
<p><b>Step 2: remove left recursion on A₂</b> (α = A₂A₁, β = 0A₁, 1), new variable Z:</p>${pre(`A₂ → 0A₁ | 1 | 0A₁Z | 1Z
Z  → A₂A₁ | A₂A₁Z`)}
<p><b>Step 3: substitute A₂ into A₁ → A₂A₂:</b></p>${pre(`A₁ → 0A₁A₂ | 1A₂ | 0A₁ZA₂ | 1ZA₂ | 0`)}
<p><b>Step 4: substitute A₂ into Z.</b> Each Z-rule starts with A₂, which has 4 alternatives, giving 8 rules.</p>
<p><b>Final GNF</b> (back to S and A):</p>${pre(`S → 0SA | 1A | 0SZA | 1ZA | 0
A → 0S | 1 | 0SZ | 1Z
Z → 0SS | 1S | 0SZS | 1ZS | 0SSZ | 1SZ | 0SZSZ | 1ZSZ`)}
<p>Every right side is one terminal followed by variables. ∎ <span class="mini">(Checked: both grammars generate the same strings up to length 7.)</span></p>` },
{ n: '14b (ii)', m: 8, q: 'OR · Describe the properties of context free language.', a: `<p><b>1. Closure properties</b></p>
<table><tr><th>Operation</th><th>Closed?</th><th>Reason</th></tr>
<tr><td>Union</td><td>Yes</td><td>S → S₁ | S₂</td></tr>
<tr><td>Concatenation</td><td>Yes</td><td>S → S₁S₂</td></tr>
<tr><td>Kleene star</td><td>Yes</td><td>S → S₁S | ε</td></tr>
<tr><td>Reversal, homomorphism, inverse homomorphism, substitution</td><td>Yes</td><td>Rewrite the grammar or simulate with a PDA</td></tr>
<tr><td>Intersection with a regular language</td><td>Yes</td><td>PDA × DFA product</td></tr>
<tr><td>Intersection</td><td>No</td><td>aⁿbⁿcᵐ ∩ aᵐbⁿcⁿ = aⁿbⁿcⁿ, not a CFL</td></tr>
<tr><td>Complement</td><td>No</td><td>Else intersection would be closed (De Morgan)</td></tr></table>
<p><b>2. Decision properties.</b> Decidable: emptiness (is S generating?), finiteness (cycle in the dependency graph of a CNF grammar), membership (CYK algorithm, O(n³)). Undecidable: equivalence of two CFGs, ambiguity, whether L = Σ*.</p>
<p><b>3. Pumping lemma for CFLs:</b> every long string z = uvwxy, |vwx| ≤ n, |vx| ≥ 1, uvⁱwxⁱy ∈ L. Used to show aⁿbⁿcⁿ is not a CFL.</p>
<p><b>4. Normal forms:</b> every CFL (without ε) has a CNF and a GNF grammar. <b>5. Equivalence:</b> CFL ⇔ accepted by a PDA.</p>` },
] },

{ part: 'Part C · 1 × 16 = 16 marks', qs: [
{ n: '15a', m: 16, q: 'Design a push down automata for the language L = {WCWᴿ | W in (0+1)*} and validate the acceptance for a string.', a: `<p><b>Idea:</b> push every symbol of W. On C switch to matching. Pop one stack symbol per input symbol; it must match. When Z₀ is back on top, accept.</p>
<p>P = ({q0, q1, q2}, {0, 1, C}, {0, 1, Z₀}, δ, q0, Z₀, {q2}).</p>
${pre(`Push phase (q0):
 1  δ(q0, 0, Z₀) = (q0, 0Z₀)     2  δ(q0, 1, Z₀) = (q0, 1Z₀)
 3  δ(q0, 0, 0)  = (q0, 00)      4  δ(q0, 1, 0)  = (q0, 10)
 5  δ(q0, 0, 1)  = (q0, 01)      6  δ(q0, 1, 1)  = (q0, 11)
Centre:
 7  δ(q0, C, Z₀) = (q1, Z₀)      8  δ(q0, C, 0) = (q1, 0)
 9  δ(q0, C, 1)  = (q1, 1)
Match phase (q1):
10  δ(q1, 0, 0)  = (q1, ε)       11 δ(q1, 1, 1) = (q1, ε)
Accept:
12  δ(q1, ε, Z₀) = (q2, Z₀)`)}
<p>The PDA is deterministic: the centre is marked by C, so it never has to guess.</p>
<p><b>Validate w = 01C10</b> (ID = (state, remaining input, stack)):</p>${pre(`(q0, 01C10, Z₀)
⊢ (q0, 1C10, 0Z₀)      rule 1
⊢ (q0, C10, 10Z₀)      rule 4
⊢ (q1, 10, 10Z₀)       rule 9
⊢ (q1, 0, 0Z₀)         rule 11
⊢ (q1, ε, Z₀)          rule 10
⊢ (q2, ε, Z₀)          rule 12    accepted (final state)`)}
<p><b>Reject 01C01:</b> (q0, 01C01, Z₀) ⊢ (q0, 1C01, 0Z₀) ⊢ (q0, C01, 10Z₀) ⊢ (q1, 01, 10Z₀): input 0, top 1, no move. Stuck, rejected.</p>
<p class="mini">Also draw the 3-state diagram with these labels (a, X / YX). Marks: idea 2, δ 7, diagram 3, ID trace 4.</p>` },
{ n: '15b', m: 16, q: 'OR · Develop a Turing machine for the language L = {xⁿyⁿzⁿ} where n ≥ 1 and validate the string with instantaneous description.', a: `<p><b>Idea:</b> each pass marks one x as X, one y as Y and one z as Z, then returns left. When no x is left, check that only Y and Z remain.</p>
<p>M = ({q0,…,q5}, {x,y,z}, {x,y,z,X,Y,Z,B}, δ, q0, B, {q5}).</p>
<table><tr><th>State</th><th>x</th><th>y</th><th>z</th><th>X</th><th>Y</th><th>Z</th><th>B</th></tr>
<tr><td>q0</td><td>(q1,X,R)</td><td>–</td><td>–</td><td>–</td><td>(q4,Y,R)</td><td>–</td><td>–</td></tr>
<tr><td>q1</td><td>(q1,x,R)</td><td>(q2,Y,R)</td><td>–</td><td>–</td><td>(q1,Y,R)</td><td>–</td><td>–</td></tr>
<tr><td>q2</td><td>–</td><td>(q2,y,R)</td><td>(q3,Z,L)</td><td>–</td><td>–</td><td>(q2,Z,R)</td><td>–</td></tr>
<tr><td>q3</td><td>(q3,x,L)</td><td>(q3,y,L)</td><td>–</td><td>(q0,X,R)</td><td>(q3,Y,L)</td><td>(q3,Z,L)</td><td>–</td></tr>
<tr><td>q4</td><td>–</td><td>–</td><td>–</td><td>–</td><td>(q4,Y,R)</td><td>(q4,Z,R)</td><td>(q5,B,R)</td></tr>
<tr><td>* q5</td><td colspan="7">halt and accept</td></tr></table>
<p>q0: find the next x. q1: skip x’s and Y’s to the first y. q2: skip y’s and Z’s to the first z. q3: go back to the last X. q4: no x left, check only Y and Z remain then blank.</p>
<p><b>Validate w = xxyyzz</b> (ID α q β, head on first symbol of β):</p>${pre(`q0 xxyyzz ⊢ X q1 xyyzz ⊢ Xx q1 yyzz ⊢ XxY q2 yzz ⊢ XxYy q2 zz
⊢ XxY q3 yZz ⊢ Xx q3 YyZz ⊢ X q3 xYyZz ⊢ q3 XxYyZz ⊢ X q0 xYyZz
⊢ XX q1 YyZz ⊢ XXY q1 yZz ⊢ XXYY q2 Zz ⊢ XXYYZ q2 z
⊢ XXYY q3 ZZ ⊢ XXY q3 YZZ ⊢ XX q3 YYZZ ⊢ X q3 XYYZZ ⊢ XX q0 YYZZ
⊢ XXY q4 YZZ ⊢ XXYY q4 ZZ ⊢ XXYYZ q4 Z ⊢ XXYYZZ q4 B ⊢ XXYYZZB q5   accepted`)}
<p><b>Reject xxyz:</b> second pass marks x, then in q1 finds Y then z, no move for (q1, z). Halts in a non-final state, rejected.</p>` },
] },
];

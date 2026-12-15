/* Module I: Security concepts, classical encryption, number theory. */
const Q = (m, q, a) => ({ m, q, a });

export const T1 = [
  {
    id: 'm1-1', mod: 'm1', title: 'OSI security architecture: attacks, services, mechanisms', pr: 'Very High',
    tags: 'osi security architecture x.800 attack passive active service mechanism masquerade replay dos traffic analysis',
    body: `
<div class="def"><b>Definition.</b> The OSI security architecture (ITU-T X.800) is a systematic framework for defining and providing security. It looks at three things: <b>security attacks</b> (what can go wrong), <b>security services</b> (what protection we want) and <b>security mechanisms</b> (how we provide it).</div>
<div data-w="diag:osiarch"></div>
<h2>1. Security attacks</h2>
<p>Any action that compromises the security of information owned by an organisation.</p>
<table><tr><th></th><th>Passive attack</th><th>Active attack</th></tr>
<tr><td>Goal</td><td>Learn information; no change to data</td><td>Alter data or disrupt service</td></tr>
<tr><td>Types</td><td>Release of message contents, traffic analysis</td><td>Masquerade, replay, modification of messages, denial of service</td></tr>
<tr><td>Detection</td><td>Very hard, nothing changes</td><td>Can be detected</td></tr>
<tr><td>Defence</td><td>Prevention: encryption</td><td>Detection and recovery: authentication, integrity checks</td></tr></table>
<ul><li><b>Release of message contents:</b> eavesdropping on a call, email or file.</li><li><b>Traffic analysis:</b> even with encryption, the attacker watches the pattern, length and frequency of messages.</li><li><b>Masquerade:</b> one entity pretends to be another.</li><li><b>Replay:</b> a captured message is sent again to get an unauthorised effect.</li><li><b>Modification:</b> part of a message is altered, delayed or reordered.</li><li><b>Denial of service:</b> the facility is prevented from working, e.g. by flooding it.</li></ul>
<h2>2. Security services (X.800)</h2>
<table><tr><th>Service</th><th>Protects against</th><th>Example</th></tr>
<tr><td>Authentication (peer entity, data origin)</td><td>Masquerade</td><td>Login, MAC, digital signature</td></tr>
<tr><td>Access control</td><td>Unauthorised use of a resource</td><td>File permissions, firewall</td></tr>
<tr><td>Data confidentiality (connection, connectionless, selective field, traffic flow)</td><td>Disclosure</td><td>Encryption</td></tr>
<tr><td>Data integrity</td><td>Modification, replay</td><td>Hash, MAC</td></tr>
<tr><td>Non-repudiation (origin, destination)</td><td>Denying a message was sent or received</td><td>Digital signature</td></tr>
<tr><td>Availability</td><td>Loss of service</td><td>Redundancy, DoS defence</td></tr></table>
<h2>3. Security mechanisms</h2>
<p><b>Specific</b> (in a particular layer): encipherment, digital signature, access control, data integrity, authentication exchange, traffic padding, routing control, notarization. <b>Pervasive</b> (not tied to a layer): trusted functionality, security label, event detection, security audit trail, security recovery.</p>
<div class="tip"><b>Mapping to remember.</b> Confidentiality ← encipherment. Integrity ← hash, MAC. Authentication ← authentication exchange, signature. Non-repudiation ← digital signature, notarization. Access control ← access control mechanism.</div>`,
    qa: [
      Q(2, 'Define network security.', '<p>Network security is the set of policies, practices and technologies that protect the confidentiality, integrity and availability of data and resources while they are stored on, or travel across, a network, and prevent unauthorised access, misuse, modification or denial of use.</p>'),
      Q(2, 'Differentiate passive and active attacks.', '<p>A <b>passive</b> attack only observes (eavesdropping, traffic analysis); it changes nothing, so it is hard to detect and is prevented by encryption. An <b>active</b> attack modifies data or disrupts service (masquerade, replay, modification, DoS); it can be detected and is handled by authentication and integrity services.</p>'),
      Q(5, 'Explain security attacks and their classification.', '<p>Draw the passive and active tree and write one line per attack: release of message contents and traffic analysis (passive); masquerade, replay, modification of messages and denial of service (active). Add the comparison table above and one example of each.</p>'),
      Q(5, 'List the security services and the mechanisms that provide them.', '<p>Authentication ← digital signature, authentication exchange; access control ← access control lists; confidentiality ← encipherment, traffic padding; integrity ← hash, MAC; non-repudiation ← digital signature, notarization; availability ← routing control, redundancy. Write the table from the notes.</p>'),
      Q(16, 'Explain the Open Systems Interconnection (OSI) security framework with neat diagram.', `<p><b>Introduction (2).</b> The OSI security architecture, ITU-T X.800, gives a systematic way to define the security requirements of an organisation and to evaluate products. It has three parts: attacks, services and mechanisms.</p>
<div data-w="diag:osiarch"></div>
<p><b>1. Security attacks (5).</b> Passive: release of message contents, traffic analysis. Active: masquerade, replay, modification of messages, denial of service. Give the comparison table.</p>
<p><b>2. Security services (5).</b> Authentication, access control, data confidentiality, data integrity, non-repudiation, availability, each with what it protects against.</p>
<p><b>3. Security mechanisms (3).</b> Specific: encipherment, digital signature, access control, data integrity, authentication exchange, traffic padding, routing control, notarization. Pervasive: trusted functionality, security label, event detection, audit trail, recovery.</p>
<p><b>Relationship (1).</b> A service is provided by one or more mechanisms; a mechanism is used to counter one or more attacks. Example: replay attack is countered by the integrity service, which uses a MAC with a sequence number or nonce.</p>`),
    ],
  },
  {
    id: 'm1-2', mod: 'm1', title: 'CIA triad and the network security model', pr: 'Very High',
    tags: 'cia triad confidentiality integrity availability hospital network security model access model trusted third party',
    body: `
<div class="def"><b>CIA triad.</b> The three core goals of information security: <b>Confidentiality</b> (only authorised parties can read), <b>Integrity</b> (data is accurate and unaltered), <b>Availability</b> (authorised users can reach the data when needed). Authenticity and accountability are often added as extras.</div>
<div data-w="diag:cia"></div>
<h2>Applying CIA to a hospital system (patient records, lab reports, billing)</h2>
<table><tr><th>Goal</th><th>Threat</th><th>Controls for the hospital</th></tr>
<tr><td><b>Confidentiality</b></td><td>Staff or outsiders reading patient or billing data</td><td>Role-based access control (doctor sees medical record, billing clerk sees bills), strong authentication with a second factor, encryption of data at rest (AES) and in transit (TLS/VPN), data masking, audit of every access</td></tr>
<tr><td><b>Integrity</b></td><td>Wrong or tampered lab result, altered dosage, billing fraud</td><td>Hash and MAC on records, digital signatures on reports, version history and audit trail, input validation, write permissions limited to the author, database transactions</td></tr>
<tr><td><b>Availability</b></td><td>Ransomware, DoS, power or disk failure at the time of an emergency</td><td>Redundant servers and links, UPS, regular offline backups and tested restore, patching, DoS protection and firewalls, disaster recovery plan</td></tr></table>
<p><b>Additional:</b> non-repudiation (a doctor cannot deny a prescription: digital signature), accountability (logs), and compliance (privacy law such as HIPAA/DPDP).</p>
<h2>Network security model</h2>
<p>A message must travel from sender to receiver over an insecure channel. The model has: a <b>security-related transformation</b> of the message (encryption, add a signature or MAC), <b>secret information</b> shared by both ends (keys), and often a <b>trusted third party</b> (key distribution, arbitration). Design tasks: choose the algorithm, generate the secret, distribute it, and specify the protocol.</p>
<div class="tip"><b>Network access security model.</b> Guards against an attacker who gets in through the network: a <b>gatekeeper</b> (password, login, firewall) and <b>internal controls</b> (monitors, audit) protect the information system from hackers, viruses and worms.</div>`,
    qa: [
      Q(2, 'Define confidentiality, integrity and availability.', '<p><b>Confidentiality:</b> information is disclosed only to authorised parties. <b>Integrity:</b> information is accurate and changed only in an authorised way. <b>Availability:</b> information and services are accessible to authorised users when needed.</p>'),
      Q(10, 'A hospital management system stores patient records, lab reports and billing data online. Explain how the CIA triad can be applied to ensure the security of these sensitive records.', `<p><b>Introduction (1).</b> CIA is the triad of confidentiality, integrity and availability. Patient data is highly sensitive and life-critical, so all three are needed.</p>
<div data-w="diag:cia"></div>
<p><b>Confidentiality (3).</b> Role-based access control, multi-factor login, AES encryption of stored records and TLS for transport, data masking of billing details, audit log of every read.</p>
<p><b>Integrity (3).</b> Hashes or MACs on lab reports, digital signatures from the doctor or lab technician, audit trail and versioning so every change shows who and when, restricted write access, validation of input.</p>
<p><b>Availability (2).</b> Redundant servers and network paths, backup and disaster recovery, UPS, anti-ransomware and DoS protection, patching.</p>
<p><b>Supporting services (1).</b> Authentication of users, non-repudiation for prescriptions (digital signature), accountability through logs, legal compliance. <b>Conclusion:</b> the triad gives a checklist; each control maps to one of its three goals.</p>`),
      Q(5, 'Explain the network security model with a diagram.', '<p>Describe the message path with a security-related transformation at the sender, the secret information (key) shared with the receiver, the inverse transformation at the receiver, and the trusted third party that distributes the secret. Draw: Sender → (transform + secret) → insecure channel with opponent → (inverse transform + secret) → Receiver, with a trusted third party above. List the four design tasks.</p>'),
    ],
  },
  {
    id: 'm1-3', mod: 'm1', title: 'Substitution ciphers', pr: 'Very High',
    tags: 'caesar monoalphabetic playfair hill vigenere one-time pad polyalphabetic substitution cryptanalysis frequency',
    body: `
<div class="def"><b>Substitution technique.</b> Each plaintext letter (or group) is replaced by another letter, number or symbol. The letters change but keep their position. Encryption C = E(K, P), decryption P = D(K, C).</div>
<h2>Caesar cipher</h2>
<p>Shift every letter by k: <b>C = (P + k) mod 26</b>, <b>P = (C − k) mod 26</b>. Only 25 keys, so brute force breaks it.</p>
<div class="ex"><b>Example.</b> HELLO with k = 3: H(7)→K, E(4)→H, L(11)→O, L→O, O(14)→R. Ciphertext <b>KHOOR</b>. Decrypt: K(10)−3 = 7 = H.</div>
<h2>Monoalphabetic cipher</h2>
<p>Each plaintext letter is mapped to <b>one fixed</b> different letter using a permutation of the alphabet (26! ≈ 4 × 10²⁶ keys). Brute force is hopeless, but the <b>letter frequency</b> of the language (E, T, A, O most common) survives, so frequency analysis breaks it.</p>
<div class="ex">Key alphabet: plain ABCDEFGHIJKLMNOPQRSTUVWXYZ → cipher QWERTYUIOPASDFGHJKLZXCVBNM. HELLO → ITSSG.</div>
<h2>Playfair cipher</h2>
<p>Encrypts <b>digraphs</b> (letter pairs) using a 5 × 5 key matrix (I and J share a cell). Rules for a pair: same row → letter to the right; same column → letter below; otherwise take the rectangle's other corners (same row as each letter). Split repeated letters with X; pad the end with X.</p>
<div class="ex"><b>Key MONARCHY.</b> Matrix: M O N A R / C H Y B D / E F G I K / L P Q S T / U V W X Z. Plaintext INSTRUMENTS → pairs IN ST RU ME NT SX → <b>GA TL MZ CL RQ XA</b> (checked by program).</div>
<h2>Hill cipher</h2>
<p>Polygraphic: m letters are treated as a vector and multiplied by an m × m key matrix mod 26: <b>C = K·P mod 26</b>, <b>P = K⁻¹·C mod 26</b>. K must be invertible mod 26 (det coprime to 26). Strong against frequency analysis but breaks under a known-plaintext attack.</p>
<div class="ex"><b>K = [3 3; 2 5], plaintext HELP.</b> HE = (7, 4): 3·7+3·4 = 33 mod 26 = 7 (H); 2·7+5·4 = 34 mod 26 = 8 (I). LP = (11, 15): 33+45 = 78 mod 26 = 0 (A); 22+75 = 97 mod 26 = 19 (T). Ciphertext <b>HIAT</b>. det = 15 − 6 = 9, 9⁻¹ mod 26 = 3, so K⁻¹ = 3·[5 −3; −2 3] = [15 17; 20 9].</div>
<h2>Vigenère cipher (polyalphabetic)</h2>
<p>A keyword is repeated along the plaintext; each letter is shifted by the matching key letter: <b>Cᵢ = (Pᵢ + Kᵢ) mod 26</b>. The same plaintext letter becomes different ciphertext letters, which flattens the frequency pattern. Broken by finding the key length (Kasiski, index of coincidence).</p>
<div class="ex">Plaintext ATTACKATDAWN, key LEMON → <b>LXFOPVEFRNHR</b>. A+L = L, T+E = X, T+M = F, A+O = O, C+N = P, K+L = V …</div>
<h2>One-time pad</h2>
<p>A truly random key as long as the message, used once: C = P ⊕ K. It gives <b>perfect secrecy</b> (Shannon) but key distribution and reuse make it impractical.</p>`,
    qa: [
      Q(2, 'What is meant by a monoalphabetic cipher?', '<p>A substitution cipher in which each plaintext letter is always replaced by the same single ciphertext letter, using one fixed mapping (a permutation of the alphabet) for the whole message. Caesar is a special case. It is broken by letter-frequency analysis.</p>'),
      Q(2, 'Differentiate substitution and transposition techniques.', '<table><tr><th>Substitution</th><th>Transposition</th></tr><tr><td>Replaces letters by other letters or symbols</td><td>Rearranges the positions of the letters</td></tr><tr><td>Letters change, positions stay</td><td>Letters stay, positions change</td></tr><tr><td>Caesar, Playfair, Hill, Vigenère</td><td>Rail fence, row-column transposition</td></tr><tr><td>Broken by frequency analysis</td><td>Letter frequencies remain, broken by anagramming</td></tr></table>'),
      Q(5, 'Explain the Caesar cipher with an example. Why is it weak?', '<p>Formula C = (P + k) mod 26. HELLO with k = 3 gives KHOOR (work every letter). <b>Weak</b> because there are only 25 useful keys (brute force tries all), and the letter frequencies are only shifted.</p>'),
      Q(5, 'Encrypt INSTRUMENTS with the Playfair cipher using the key MONARCHY.', '<p>Build the matrix (MONAR / CHYBD / EFGIK / LPQST / UVWXZ). Pairs: IN ST RU ME NT SX. IN is a rectangle → GA; ST is in the same row → TL; RU is a rectangle → MZ; ME is in the same column → CL; NT is a rectangle → RQ; SX is in the same column (S above X, X wraps to A) → XA. Ciphertext <b>GATLMZCLRQXA</b>.</p>'),
      Q(8, 'Encrypt HELP with the Hill cipher using K = [3 3; 2 5] and find the inverse key.', '<p>Show C = K·P mod 26 for both digraphs: HE → HI, LP → AT, so <b>HIAT</b>. det K = 9, 9⁻¹ mod 26 = 3, K⁻¹ = 3·adj(K) mod 26 = [15 17; 20 9]. Check: K·K⁻¹ mod 26 = I.</p>'),
      Q(8, 'Explain the Vigenère cipher with an example and say how it improves on monoalphabetic ciphers.', '<p>Repeating keyword; Cᵢ = (Pᵢ + Kᵢ) mod 26. ATTACKATDAWN with LEMON → LXFOPVEFRNHR. Improvement: one plaintext letter maps to several ciphertext letters, so the frequency distribution is flattened. Attack: find key length with Kasiski examination, then frequency-analyse each column.</p>'),
    ],
  },
  {
    id: 'm1-4', mod: 'm1', title: 'Transposition techniques and steganography', pr: 'High',
    tags: 'transposition rail fence row column columnar steganography product cipher',
    body: `
<div class="def"><b>Transposition (permutation) cipher.</b> The plaintext letters are kept but their <b>order</b> is rearranged by a rule. Frequencies are unchanged, so the cipher alone is weak; two or more transpositions in sequence (a product cipher) are much stronger.</div>
<h2>Rail fence</h2>
<p>Write the text diagonally on a number of rails (the key = depth) and read the rails one after another.</p>
<div class="ex"><b>MEETMEATTHEPARK, depth 2.</b><pre>M . E . M . A . T . E . A . K
. E . T . E . T . H . P . R .
Rail 1: MEMATEAK    Rail 2: ETETHPR
Ciphertext: MEMATEAKETETHPR</pre></div>
<h2>Row-column (columnar) transposition</h2>
<p>Write the plaintext in rows under a keyword, then read the columns in the alphabetical order of the keyword letters.</p>
<div class="ex"><b>Key 4312567, plaintext ATTACKPOSTPONEDUNTILTWOAMXYZ.</b><pre>Key:  4 3 1 2 5 6 7
      A T T A C K P
      O S T P O N E
      D U N T I L T
      W O A M X Y Z
Read columns in the order 1,2,3,4,5,6,7:
TTNA  APTM  TSUO  AODW  COIX  KNLY  PETZ</pre>Ciphertext TTNAAPTMTSUOAODWCOIXKNLYPETZ (tested).</div>
<h2>Steganography</h2>
<p>Hides the <b>existence</b> of a message (in image least-significant bits, invisible ink, text spacing) rather than its meaning. Cryptography hides the meaning. Weakness: if discovered it gives no protection; the two are often combined.</p>
<table><tr><th>Cryptography</th><th>Steganography</th></tr><tr><td>Message is visible but unreadable</td><td>Message is hidden</td></tr><tr><td>Attacker knows a secret exists</td><td>Attacker may not know</td></tr></table>`,
    qa: [
      Q(2, 'What is a transposition cipher? Give an example.', '<p>A cipher that rearranges the positions of plaintext letters without changing them. Example: rail fence, MEETMEATTHEPARK with depth 2 becomes MEMATEAKETETHPR.</p>'),
      Q(5, 'Explain the rail fence and the row-column transposition with examples.', '<p>Show the two-rail zig-zag for MEETMEATTHEPARK and the read-out MEMATEAKETETHPR. Then the keyword-column method with the keyword and the table in the notes. Mention that the letter frequencies are unchanged and that a double transposition is stronger.</p>'),
      Q(2, 'Differentiate cryptography and steganography.', '<p>Cryptography makes the content unreadable; steganography hides the fact that a message exists. Cryptography protects after discovery; steganography does not.</p>'),
    ],
  },
  {
    id: 'm1-5', mod: 'm1', title: 'Modular arithmetic, Euclid and Extended Euclid', pr: 'Very High',
    tags: 'modular arithmetic gcd euclid extended euclidean multiplicative inverse congruence residue',
    body: `
<div class="def"><b>Modular arithmetic.</b> a mod n is the remainder when a is divided by n. a ≡ b (mod n) means n divides a − b. Residues are 0…n−1. Addition, subtraction and multiplication can be done before or after the reduction: (a + b) mod n = ((a mod n) + (b mod n)) mod n.</div>
<h2>Euclid's algorithm (GCD)</h2>
<p>gcd(a, b) = gcd(b, a mod b); stop when the remainder is 0.</p>
<div class="ex"><b>gcd(48, 18).</b> 48 = 2·18 + 12; 18 = 1·12 + 6; 12 = 2·6 + 0. gcd = <b>6</b>.</div>
<h2>Multiplicative inverse and the Extended Euclidean algorithm</h2>
<p>The inverse of a mod n is x with a·x ≡ 1 (mod n). It exists only when gcd(a, n) = 1. Extended Euclid finds integers s, t with <b>a·s + n·t = gcd</b>; when gcd = 1, s mod n is the inverse.</p>
<div class="ex"><b>Inverse of 11 mod 26.</b><table><tr><th>Step</th><th>Division</th><th>Back-substitution</th></tr>
<tr><td>1</td><td>26 = 2 × 11 + 4</td><td>4 = 26 − 2·11</td></tr>
<tr><td>2</td><td>11 = 2 × 4 + 3</td><td>3 = 11 − 2·4</td></tr>
<tr><td>3</td><td>4 = 1 × 3 + 1</td><td>1 = 4 − 3</td></tr>
<tr><td>4</td><td>3 = 3 × 1 + 0</td><td>gcd = 1, inverse exists</td></tr></table>
<p>1 = 4 − 3 = 4 − (11 − 2·4) = 3·4 − 11 = 3·(26 − 2·11) − 11 = 3·26 − 7·11. So 11·(−7) ≡ 1 (mod 26), and −7 ≡ <b>19</b>. Check: 11 × 19 = 209 = 8·26 + 1. <b>Inverse = 19.</b></p></div>
<div data-w="inv"></div>
<h2>Tabular form (s, t columns)</h2>
<table><tr><th>q</th><th>r₁</th><th>r₂</th><th>r</th><th>t₁</th><th>t₂</th><th>t</th></tr>
<tr><td>2</td><td>26</td><td>11</td><td>4</td><td>0</td><td>1</td><td>−2</td></tr>
<tr><td>2</td><td>11</td><td>4</td><td>3</td><td>1</td><td>−2</td><td>5</td></tr>
<tr><td>1</td><td>4</td><td>3</td><td>1</td><td>−2</td><td>5</td><td>−7</td></tr>
<tr><td>3</td><td>3</td><td>1</td><td>0</td><td>5</td><td>−7</td><td>26</td></tr></table>
<p>Rule: t = t₁ − q·t₂. The last non-zero remainder is 1 and the t before the zero row is −7 → 19 mod 26.</p>`,
    qa: [
      Q(2, 'Define modular arithmetic.', '<p>Arithmetic on remainders: a mod n is the remainder of a ÷ n, and a ≡ b (mod n) when n divides a − b. Example: 17 mod 5 = 2, (7 + 8) mod 5 = 0.</p>'),
      Q(5, 'Explain the Euclidean algorithm with an example.', '<p>gcd(a, b) = gcd(b, a mod b). For gcd(48, 18): 48 = 2·18 + 12, 18 = 1·12 + 6, 12 = 2·6 + 0, so gcd = 6. Applications: checking that e and φ(n) are coprime in RSA.</p>'),
      Q(6, 'Find the multiplicative inverse of 11 mod 26 by performing the Extended Euclidean Algorithm.', `<p><b>Condition.</b> gcd(11, 26) = 1, so an inverse exists.</p>
<p><b>Division steps.</b> 26 = 2·11 + 4; 11 = 2·4 + 3; 4 = 1·3 + 1; 3 = 3·1 + 0.</p>
<p><b>Back substitution.</b> 1 = 4 − 3 = 4 − (11 − 2·4) = 3·4 − 11 = 3·(26 − 2·11) − 11 = 3·26 − 7·11.</p>
<p>So 11·(−7) ≡ 1 (mod 26); −7 + 26 = <b>19</b>. <b>Check:</b> 11 × 19 = 209 = 8 × 26 + 1.</p>
<p>(Table method: t = 0, 1, −2, 5, −7; the t before the zero remainder is −7 ≡ 19.)</p>`),
      Q(5, 'Find the inverse of 7 mod 40 using the Extended Euclidean algorithm.', '<p>40 = 5·7 + 5; 7 = 1·5 + 2; 5 = 2·2 + 1. 1 = 5 − 2·2 = 5 − 2(7 − 5) = 3·5 − 2·7 = 3(40 − 5·7) − 2·7 = 3·40 − 17·7. Inverse = −17 ≡ <b>23</b> (7 × 23 = 161 = 4·40 + 1).</p>'),
    ],
  },
  {
    id: 'm1-6', mod: 'm1', title: 'Primes, Fermat, Euler and the Chinese Remainder Theorem', pr: 'Very High',
    tags: 'prime fermat little theorem euler totient chinese remainder theorem crt primitive root',
    body: `
<h2>Prime numbers and totient</h2>
<p>A prime has exactly two factors, 1 and itself. Two numbers are <b>relatively prime</b> if gcd = 1. <b>Euler's totient φ(n)</b> counts the numbers below n relatively prime to n: φ(p) = p − 1; <b>φ(pq) = (p − 1)(q − 1)</b>; φ(pᵏ) = pᵏ − pᵏ⁻¹.</p>
<h2>Fermat's little theorem</h2>
<div class="def">If p is prime and gcd(a, p) = 1 then <b>a^(p−1) ≡ 1 (mod p)</b>. Equivalent: aᵖ ≡ a (mod p).</div>
<div class="ex">3⁶ mod 7 = 729 mod 7 = 1. Use: 2¹⁰⁰ mod 7 = (2⁶)¹⁶·2⁴ = 16 mod 7 = 2.</div>
<h2>Euler's totient theorem</h2>
<div class="def">If gcd(a, n) = 1 then <b>a^φ(n) ≡ 1 (mod n)</b>. Fermat's theorem is the special case n = p.</div>
<div class="ex">n = 21, φ = 2·6 = 12; 5¹² mod 21 = 1. RSA works because M^(ed) = M^(1 + kφ(n)) ≡ M (mod n).</div>
<h2>Chinese Remainder Theorem</h2>
<p>If n₁, n₂, … are pairwise coprime, the system x ≡ aᵢ (mod nᵢ) has a unique solution mod N = n₁n₂…: <b>x = Σ aᵢ·Mᵢ·Mᵢ⁻¹ mod N</b>, where Mᵢ = N / nᵢ.</p>
<div class="ex"><b>x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7).</b> N = 105. M₁ = 35, 35⁻¹ mod 3 = 2; M₂ = 21, 21⁻¹ mod 5 = 1; M₃ = 15, 15⁻¹ mod 7 = 1. x = 2·35·2 + 3·21·1 + 2·15·1 = 140 + 63 + 30 = 233 mod 105 = <b>23</b>. Check: 23 mod 3 = 2, mod 5 = 3, mod 7 = 2.</div>
<p>Use in cryptography: RSA decryption is made about four times faster by computing mod p and mod q and recombining with CRT.</p>
<h2>Primitive roots (for Diffie–Hellman)</h2>
<p>g is a primitive root of prime q if g, g², …, g^(q−1) mod q give every number 1…q−1 once. Example: 5 mod 23 is a primitive root. Discrete log: given y = gˣ mod q, finding x is hard; this is what Diffie–Hellman relies on.</p>`,
    qa: [
      Q(2, 'State Euler’s Totient Theorem.', '<p>If gcd(a, n) = 1 then a^φ(n) ≡ 1 (mod n), where φ(n) is the number of integers below n that are relatively prime to n. For n = pq, φ(n) = (p − 1)(q − 1). Example: 5¹² mod 21 = 1.</p>'),
      Q(2, 'State Fermat’s Little Theorem.', '<p>If p is prime and p does not divide a, then a^(p−1) ≡ 1 (mod p). Example: 3⁶ mod 7 = 1.</p>'),
      Q(5, 'Explain the Chinese Remainder Theorem with an example.', '<p>State the theorem for pairwise coprime moduli, then solve x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7): N = 105, M = 35, 21, 15, inverses 2, 1, 1, x = 140 + 63 + 30 = 233 mod 105 = 23.</p>'),
      Q(5, 'Calculate φ(n) and show Euler’s theorem for n = 21, a = 5.', '<p>21 = 3·7, φ(21) = 2·6 = 12; gcd(5, 21) = 1; 5² = 25 ≡ 4; 5⁴ ≡ 16; 5⁸ ≡ 256 ≡ 4; 5¹² = 5⁸·5⁴ ≡ 4·16 = 64 ≡ 1 (mod 21). Verified.</p>'),
    ],
  },
];

/* Module II: Symmetric ciphers. */
const Q = (m, q, a) => ({ m, q, a });

export const T2 = [
  {
    id: 'm2-1', mod: 'm2', title: 'Symmetric encryption, block ciphers and the Feistel structure', pr: 'High',
    tags: 'symmetric block cipher stream cipher feistel diffusion confusion substitution permutation round key',
    body: `
<div class="def"><b>Symmetric (conventional) encryption.</b> Sender and receiver use the <b>same secret key</b>: C = E(K, P), P = D(K, C). Fast, good for bulk data; the difficulty is distributing the key and managing many keys (n users need n(n−1)/2 keys).</div>
<h2>Block and stream ciphers</h2>
<table><tr><th>Block cipher</th><th>Stream cipher</th></tr>
<tr><td>Processes a fixed block (64 or 128 bits) at a time</td><td>Processes one bit or byte at a time with a keystream</td></tr>
<tr><td>Same key per block, mode of operation decides chaining</td><td>Keystream generated from key (e.g. RC4), C = P ⊕ keystream</td></tr>
<tr><td>DES, 3DES, AES</td><td>RC4, A5/1; one-time pad ideal case</td></tr>
<tr><td>Needs padding for the last block</td><td>No padding</td></tr></table>
<h2>Shannon's two ideas</h2>
<p><b>Confusion</b>: make the relation between key and ciphertext complex (substitution, S-boxes). <b>Diffusion</b>: spread the influence of each plaintext bit over many ciphertext bits (permutation). A good cipher repeats both for many <b>rounds</b>; a one-bit change should flip about half the output bits (<b>avalanche effect</b>).</p>
<h2>Feistel structure</h2>
<p>Split the block into halves L₀, R₀. For each round i, using round key Kᵢ derived from the main key:</p>
<p><b>Lᵢ = Rᵢ₋₁</b>, <b>Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)</b>. After the last round the halves are swapped.</p>
<div data-w="diag:feistel"></div>
<p><b>Decryption is the same circuit with the round keys in reverse order</b>, so F need not be invertible. Design parameters: block size, key size, number of rounds, key schedule, round function F. DES is a Feistel cipher; AES is not.</p>`,
    qa: [
      Q(2, 'Define a block cipher.', '<p>A symmetric cipher that encrypts a plaintext in fixed-size blocks (e.g. 64 bits for DES, 128 bits for AES) with the same key, giving a ciphertext block of the same size.</p>'),
      Q(2, 'Name any two symmetric and any two asymmetric encryption algorithms.', '<p>Symmetric: DES, AES (also 3DES, RC4). Asymmetric: RSA, Elliptic Curve Cryptography (also Diffie–Hellman for key exchange, ElGamal).</p>'),
      Q(2, 'What is the avalanche effect?', '<p>A small change in the plaintext or key (one bit) changes about half of the ciphertext bits. It shows good diffusion.</p>'),
      Q(5, 'Explain the Feistel cipher structure with a diagram.', '<p>Give the round equations Lᵢ = Rᵢ₋₁, Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ), draw the diagram, explain that decryption uses the same structure with the round keys reversed, and list the design parameters: block size, key size, rounds, subkey algorithm, round function.</p>'),
      Q(5, 'Differentiate block ciphers and stream ciphers.', '<p>Use the table: block (fixed blocks, needs a mode and padding, DES/AES) versus stream (bit or byte at a time with XOR of a keystream, no padding, RC4).</p>'),
    ],
  },
  {
    id: 'm2-2', mod: 'm2', title: 'Simplified DES (S-DES) with a full worked example', pr: 'Very High',
    tags: 'sdes simplified des 10-bit key sub key k1 k2 p10 p8 ip s-box ep p4 switch worked example',
    body: `
<div class="def"><b>S-DES.</b> A teaching version of DES: <b>8-bit block, 10-bit key, 2 rounds</b>, two 8-bit subkeys K1 and K2, two 4 × 4 S-boxes. Encryption is IP⁻¹ ∘ f<sub>K2</sub> ∘ SW ∘ f<sub>K1</sub> ∘ IP.</div>
<div data-w="diag:sdes"></div>
<h2>Permutation tables</h2>
<pre>P10 = 3 5 2 7 4 10 1 9 8 6        P8  = 6 3 7 4 8 5 10 9
IP  = 2 6 3 1 4 8 5 7             IP⁻¹ = 4 1 3 5 7 2 8 6
EP  = 4 1 2 3 2 3 4 1             P4  = 2 4 3 1
S0 = 1 0 3 2     S1 = 0 1 2 3
     3 2 1 0          2 0 1 3
     0 2 1 3          3 0 1 0
     3 1 3 2          2 1 0 3
S-box lookup: row = 1st and 4th bit, column = 2nd and 3rd bit</pre>
<h2>Key generation</h2>
<ol><li>Apply P10 to the 10-bit key; split into two 5-bit halves.</li><li>Circular left shift 1 on each half; join; apply P8 → <b>K1</b>.</li><li>Take the shifted halves again, shift each left by 2 more; join; P8 → <b>K2</b>.</li></ol>
<h2>Encryption</h2>
<ol><li>IP on the 8-bit plaintext; split L, R (4 bits each).</li><li><b>f<sub>K</sub>:</b> expand R with EP (4→8), XOR with the subkey, left 4 bits through S0, right 4 bits through S1, join the two 2-bit outputs (4 bits), apply P4, XOR with L. Output (L ⊕ F(R, K), R).</li><li>Switch the two halves (SW).</li><li>Second f<sub>K</sub> with K2.</li><li>IP⁻¹ gives the ciphertext.</li></ol>
<p>Decryption is the same with K2 and K1 swapped.</p>
<h2>Worked: K = 1010000001, PT = 01110010</h2>
<h3>Subkeys</h3>
<table><tr><th>Step</th><th>Result</th></tr>
<tr><td>P10 of 1010000001</td><td>1000011000 → L = 10000, R = 11000</td></tr>
<tr><td>LS-1 on each half</td><td>L = 00001, R = 10001 → 0000110001</td></tr>
<tr><td>P8 → <b>K1</b></td><td><b>10000110</b></td></tr>
<tr><td>LS-2 on the LS-1 halves</td><td>L = 00100, R = 00110 → 0010000110</td></tr>
<tr><td>P8 → <b>K2</b></td><td><b>01001001</b></td></tr></table>
<h3>Encryption</h3>
<table><tr><th>Step</th><th>Working</th><th>Result</th></tr>
<tr><td>IP</td><td>01110010 → 10101001</td><td>L = 1010, R = 1001</td></tr>
<tr><td>EP(R)</td><td>1001 → 11000011</td><td></td></tr>
<tr><td>⊕ K1</td><td>11000011 ⊕ 10000110</td><td>01000101</td></tr>
<tr><td>S0 (0100)</td><td>row 00 = 0, column 10 = 2 → 3</td><td>11</td></tr>
<tr><td>S1 (0101)</td><td>row 01 = 1, column 10 = 2 → 1</td><td>01</td></tr>
<tr><td>P4(1101)</td><td></td><td>1101</td></tr>
<tr><td>L ⊕ P4</td><td>1010 ⊕ 1101</td><td>0111</td></tr>
<tr><td>After f<sub>K1</sub></td><td>(0111, 1001)</td><td>01111001</td></tr>
<tr><td>SW</td><td>swap halves</td><td>L = 1001, R = 0111</td></tr>
<tr><td>EP(R)</td><td>0111 → 10111110</td><td></td></tr>
<tr><td>⊕ K2</td><td>10111110 ⊕ 01001001</td><td>11110111</td></tr>
<tr><td>S0 (1111)</td><td>row 11 = 3, column 11 = 3 → 2</td><td>10</td></tr>
<tr><td>S1 (0111)</td><td>row 01 = 1, column 11 = 3 → 3</td><td>11</td></tr>
<tr><td>P4(1011)</td><td></td><td>0111</td></tr>
<tr><td>L ⊕ P4</td><td>1001 ⊕ 0111</td><td>1110</td></tr>
<tr><td>After f<sub>K2</sub></td><td>(1110, 0111)</td><td>11100111</td></tr>
<tr><td>IP⁻¹</td><td>11100111 → 01101111</td><td><b>Ciphertext 01101111</b></td></tr></table>
<p>Check by decrypting with K2 then K1: 01101111 → 01110010 (verified by program).</p>`,
    qa: [
      Q(5, 'Write the S-DES key generation algorithm and list its parameters.', '<p>8-bit block, 10-bit key, 2 rounds, 8-bit subkeys. Steps: P10, split, LS-1, P8 → K1, LS-2 (on the shifted halves), P8 → K2. Give the P10 and P8 tables.</p>'),
      Q(16, 'Apply the S-DES key generation algorithm to derive the two sub keys (K1 and K2) from the 10-bit key K = 1010000001 and perform the S-DES encryption of the plaintext PT = 01110010. (S0 = 1032/3210/0213/3132, S1 = 0123/2013/3010/2103)', `<p><b>Algorithm (2).</b> Encryption = IP⁻¹(f<sub>K2</sub>(SW(f<sub>K1</sub>(IP(PT))))).</p>
<div data-w="diag:sdes"></div>
<p><b>Key generation (5).</b> P10(1010000001) = 1000011000 → 10000 | 11000. LS-1: 00001 | 10001 → P8 → <b>K1 = 10000110</b>. LS-2 of the halves: 00100 | 00110 → P8 → <b>K2 = 01001001</b>.</p>
<p><b>Encryption, round 1 (4).</b> IP(01110010) = 10101001, L = 1010, R = 1001. EP(R) = 11000011; ⊕ K1 = 01000101. S0(0100): row 0, col 2 → 3 = 11. S1(0101): row 1, col 2 → 1 = 01. P4(1101) = 1101. L ⊕ = 1010 ⊕ 1101 = 0111. Result 0111 1001.</p>
<p><b>Switch (1).</b> 1001 0111.</p>
<p><b>Round 2 (3).</b> R = 0111, EP = 10111110; ⊕ K2 = 11110111. S0(1111): row 3, col 3 → 2 = 10. S1(0111): row 1, col 3 → 3 = 11. P4(1011) = 0111. L ⊕ = 1001 ⊕ 0111 = 1110. Result 1110 0111.</p>
<p><b>Final (1).</b> IP⁻¹(11100111) = <b>01101111</b>. Ciphertext = <b>01101111</b>.</p>`),
    ],
  },
  {
    id: 'm2-3', mod: 'm2', title: 'Data Encryption Standard (DES)', pr: 'Very High',
    tags: 'des data encryption standard 64 bit 56 bit 16 rounds feistel s-box initial permutation key schedule weak keys brute force',
    body: `
<div class="def"><b>DES.</b> A symmetric block cipher (NBS/NIST 1977): <b>64-bit block, 56-bit effective key</b> (64-bit input key with 8 parity bits), <b>16 Feistel rounds</b>, a 48-bit subkey per round.</div>
<div data-w="diag:des"></div>
<h2>Encryption steps</h2>
<ol><li><b>Initial permutation (IP)</b> of the 64 plaintext bits.</li><li>Split into L₀ and R₀ (32 bits each).</li><li><b>16 rounds:</b> Lᵢ = Rᵢ₋₁; Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ).</li><li>Swap halves (R₁₆ L₁₆).</li><li><b>Final permutation</b> IP⁻¹ → 64-bit ciphertext.</li></ol>
<h2>The round function F</h2>
<ol><li><b>Expansion (E):</b> 32 → 48 bits (some bits repeated).</li><li><b>XOR</b> with the 48-bit round key Kᵢ.</li><li><b>8 S-boxes:</b> each takes 6 bits and gives 4 bits (outer two bits choose the row, middle four the column): 48 → 32 bits. This is the only non-linear step.</li><li><b>P-box permutation:</b> 32 → 32 bits.</li></ol>
<div data-w="diag:desf"></div>
<h2>Key schedule</h2>
<p>64-bit key → <b>PC-1</b> drops 8 parity bits → 56 bits → two 28-bit halves C₀, D₀. In each round, circular left shift each half by 1 or 2 (rounds 1, 2, 9, 16 by 1; others by 2), then <b>PC-2</b> selects 48 bits → Kᵢ.</p>
<h2>Strength and weakness</h2>
<ul><li>56-bit key = 2⁵⁶ ≈ 7.2 × 10¹⁶ keys: broken by brute force (EFF DES cracker, 1998, in days; today in hours).</li><li>4 weak keys and 12 semi-weak keys.</li><li>Differential and linear cryptanalysis need many plaintext pairs; DES was designed to resist differential cryptanalysis.</li><li>Good avalanche effect; the 64-bit block is also small for modern volumes. Replaced by AES; 3DES extends its life.</li></ul>
<p>Decryption is the same algorithm with the subkeys used in the order K₁₆ … K₁.</p>`,
    qa: [
      Q(2, 'Define DES. State its block size, key size and number of rounds.', '<p>DES is a symmetric Feistel block cipher with a 64-bit block, a 56-bit effective key and 16 rounds, producing a 64-bit ciphertext.</p>'),
      Q(5, 'Explain the DES round function.', '<p>The 32-bit right half is expanded to 48 bits, XORed with the 48-bit round key, passed through eight 6-to-4-bit S-boxes (48 to 32 bits), then permuted by the P-box; the result is XORed with the left half. Draw the diagram.</p>'),
      Q(5, 'Why is DES considered weak today?', '<p>Its 56-bit key can be searched by brute force with specialised hardware in hours; it also has weak and semi-weak keys. The 64-bit block is small. AES or 3DES should be used.</p>'),
      Q(16, 'Explain the DES architecture with a neat diagram.', '<p><b>Introduction (2):</b> parameters. <b>Diagram (4):</b> IP, 16 rounds with 48-bit subkeys from the key schedule, 32-bit swap, IP⁻¹. <b>Round (4):</b> equations and expansion, XOR, S-box, P-box. <b>Key schedule (3):</b> PC-1, shifts, PC-2. <b>Decryption (1)</b> and <b>strength (2):</b> brute force, weak keys, avalanche; conclusion: replaced by AES.</p>'),
    ],
  },
  {
    id: 'm2-4', mod: 'm2', title: 'Advanced Encryption Standard (AES)', pr: 'Very High',
    tags: 'aes rijndael subbytes shiftrows mixcolumns addroundkey 128 192 256 rounds state matrix substitution permutation network',
    body: `
<div class="def"><b>AES (Rijndael).</b> NIST standard (2001): <b>128-bit block</b>, key 128, 192 or 256 bits, <b>10, 12 or 14 rounds</b>. It is a <b>substitution-permutation network</b>, not a Feistel cipher: the whole block is changed each round. Data is a 4 × 4 byte <b>state</b> matrix.</div>
<div data-w="diag:aes"></div>
<table><tr><th>Key size</th><th>Rounds</th><th>Round keys (128 bit)</th></tr><tr><td>128</td><td>10</td><td>11</td></tr><tr><td>192</td><td>12</td><td>13</td></tr><tr><td>256</td><td>14</td><td>15</td></tr></table>
<h2>Round operations</h2>
<ol><li><b>SubBytes</b> (substitution): each byte is replaced by an S-box value (multiplicative inverse in GF(2⁸) then an affine map). Non-linear: confusion.</li><li><b>ShiftRows</b> (permutation): row 0 stays, row 1 shifts left 1, row 2 left 2, row 3 left 3. Moves bytes between columns.</li><li><b>MixColumns</b> (diffusion): each column is multiplied by a fixed matrix over GF(2⁸); each output byte depends on all four input bytes of the column.</li><li><b>AddRoundKey</b>: XOR the state with the round key.</li></ol>
<p><b>Order:</b> AddRoundKey, then 9/11/13 full rounds (SubBytes, ShiftRows, MixColumns, AddRoundKey), then a <b>final round without MixColumns</b>. Decryption uses the inverse operations in reverse order (InvShiftRows, InvSubBytes, AddRoundKey, InvMixColumns).</p>
<div class="ex"><b>ShiftRows.</b> Row 1: [a b c d] → [b c d a]. Row 2: [a b c d] → [c d a b]. Row 3: [a b c d] → [d a b c].</div>
<h2>Key expansion</h2>
<p>The 128-bit key is expanded into 44 words (11 round keys). Each new word is the XOR of the word four back and the previous word; every fourth word first goes through RotWord, SubWord and a round constant Rcon.</p>
<h2>DES versus AES</h2>
<table><tr><th>DES</th><th>AES</th></tr><tr><td>64-bit block</td><td>128-bit block</td></tr><tr><td>56-bit key</td><td>128/192/256-bit key</td></tr><tr><td>16 rounds, Feistel</td><td>10/12/14 rounds, substitution-permutation network</td></tr><tr><td>8 S-boxes, bit-oriented</td><td>one S-box, byte-oriented</td></tr><tr><td>Slow in software, now insecure</td><td>Fast in software and hardware, current standard</td></tr></table>`,
    qa: [
      Q(2, 'What is AES? State its block size and key sizes.', '<p>AES is the NIST symmetric block cipher standard. Block 128 bits; keys 128, 192 or 256 bits with 10, 12 or 14 rounds.</p>'),
      Q(5, 'Differentiate DES and AES.', '<p>Write the comparison table: block, key, rounds, structure, S-boxes, security.</p>'),
      Q(5, 'Explain the four transformations used in an AES round.', '<p>SubBytes (S-box, confusion), ShiftRows (cyclic row shifts 0,1,2,3), MixColumns (matrix multiplication in GF(2⁸), diffusion), AddRoundKey (XOR with round key). Note that the last round omits MixColumns.</p>'),
      Q(16, 'Explain AES encryption with its four transformations and key expansion.', '<p><b>Intro and parameters (2).</b> <b>Diagram (4):</b> initial AddRoundKey, N−1 full rounds, final round. <b>Four transformations (6)</b> with a ShiftRows example. <b>Key expansion (2).</b> <b>Decryption and security (2):</b> inverse operations, resists known attacks, AES-256 for high security.</p>'),
    ],
  },
  {
    id: 'm2-5', mod: 'm2', title: 'Multiple encryption and Triple DES', pr: 'High',
    tags: 'triple des 3des ede double des meet in the middle multiple encryption',
    body: `
<h2>Why not double DES?</h2>
<p>C = E(K₂, E(K₁, P)). It looks like a 112-bit key but the <b>meet-in-the-middle attack</b> (known plaintext–ciphertext pair) encrypts P with all K₁, decrypts C with all K₂, and matches the middle value: cost about 2⁵⁷, not 2¹¹². So double DES is only about as strong as a 57-bit key.</p>
<h2>Triple DES (3DES)</h2>
<div class="def"><b>EDE:</b> <b>C = E(K₃, D(K₂, E(K₁, P)))</b>, <b>P = D(K₁, E(K₂, D(K₃, C)))</b>. With K₁ = K₂ = K₃ it reduces to single DES (backward compatible).</div>
<div data-w="diag:tdes"></div>
<table><tr><th>Option</th><th>Keys</th><th>Key bits</th></tr><tr><td>Two-key 3DES (K₁ = K₃)</td><td>2</td><td>112 (effective ≈ 80)</td></tr><tr><td>Three-key 3DES</td><td>3</td><td>168 (effective 112)</td></tr></table>
<p>Why decrypt in the middle: it makes 3DES compatible with single DES. <b>Advantages:</b> much stronger, uses existing DES hardware. <b>Disadvantages:</b> three times slower, 64-bit block (birthday issues for large data), deprecated by NIST; replaced by AES.</p>`,
    qa: [
      Q(2, 'Why is decryption used in the middle stage of 3DES?', '<p>So that with K₁ = K₂ = K₃ the three stages cancel to a single DES encryption, giving compatibility with existing DES systems.</p>'),
      Q(5, 'Explain Triple DES and the meet-in-the-middle attack on double DES.', '<p>Give C = E(K₃, D(K₂, E(K₁, P))), the diagram, and the key options. Explain that double DES only gives about 2⁵⁷ effort because of the meet-in-the-middle attack, which is why three stages are used.</p>'),
    ],
  },
  {
    id: 'm2-6', mod: 'm2', title: 'Block cipher modes of operation', pr: 'Very High',
    tags: 'ecb cbc cfb ofb ctr modes of operation initialization vector padding iv counter parallel error propagation',
    body: `
<div class="def">A <b>mode of operation</b> defines how a block cipher is applied to a message longer than one block. Five modes are standard (NIST SP 800-38A): ECB, CBC, CFB, OFB, CTR.</div>
<h2>ECB: Electronic Codebook</h2>
<p>Each block is encrypted independently. <b>Cᵢ = E(K, Pᵢ)</b>, <b>Pᵢ = D(K, Cᵢ)</b>.</p>
<div data-w="diag:ecb"></div>
<p>+ simple, parallel, errors do not spread. − <b>identical plaintext blocks give identical ciphertext</b>, so patterns leak; blocks can be reordered or replayed. Use only for single short blocks such as keys.</p>
<h2>CBC: Cipher Block Chaining</h2>
<p><b>C₁ = E(K, P₁ ⊕ IV)</b>, <b>Cᵢ = E(K, Pᵢ ⊕ Cᵢ₋₁)</b>. Decrypt: Pᵢ = D(K, Cᵢ) ⊕ Cᵢ₋₁.</p>
<div data-w="diag:cbc"></div>
<p>+ identical blocks encrypt differently; each ciphertext depends on all earlier blocks; decryption can be parallel. − encryption is sequential; needs an unpredictable IV and padding; a bit error in Cᵢ garbles Pᵢ and flips the same bit in Pᵢ₊₁.</p>
<h2>CFB: Cipher Feedback</h2>
<p>Block cipher used as a keystream generator on s-bit segments: <b>Cᵢ = Pᵢ ⊕ MSBₛ(E(K, shift register))</b>; the register then takes in Cᵢ. Decryption also uses E (not D).</p>
<div data-w="diag:cfb"></div>
<p>+ stream-like, no padding, self-synchronising. − sequential encryption; errors spread for one block; wastes cipher work if s &lt; block.</p>
<h2>OFB: Output Feedback</h2>
<p>Keystream is produced by repeatedly encrypting the IV: <b>O₁ = E(K, IV)</b>, <b>Oᵢ = E(K, Oᵢ₋₁)</b>, <b>Cᵢ = Pᵢ ⊕ Oᵢ</b>. The keystream is independent of the message so it can be precomputed.</p>
<div data-w="diag:ofb"></div>
<p>+ no error propagation (a bit error affects only that bit), no padding. − the IV must be unique per key; sequential; an active attacker can flip chosen bits.</p>
<h2>CTR: Counter</h2>
<p><b>Cᵢ = Pᵢ ⊕ E(K, Counterᵢ)</b>, counters nonce‖1, nonce‖2, … Decryption is the same operation.</p>
<div data-w="diag:ctr"></div>
<p>+ fully parallel in both directions, random access to any block, no padding, no error propagation, simple. − a counter value must never repeat with the same key.</p>
<h2>Comparison</h2>
<table><tr><th>Mode</th><th>Needs IV</th><th>Parallel encrypt</th><th>Parallel decrypt</th><th>Padding</th><th>Error propagation</th><th>Pattern hiding</th></tr>
<tr><td>ECB</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td><td>None (1 block)</td><td>No</td></tr>
<tr><td>CBC</td><td>Yes</td><td>No</td><td>Yes</td><td>Yes</td><td>Block + 1 bit in next</td><td>Yes</td></tr>
<tr><td>CFB</td><td>Yes</td><td>No</td><td>Yes</td><td>No</td><td>This and next block</td><td>Yes</td></tr>
<tr><td>OFB</td><td>Yes</td><td>No (keystream precomputable)</td><td>No (keystream precomputable)</td><td>No</td><td>None (1 bit)</td><td>Yes</td></tr>
<tr><td>CTR</td><td>Counter</td><td>Yes</td><td>Yes</td><td>No</td><td>None (1 bit)</td><td>Yes</td></tr></table>
<div class="tip"><b>Which mode for large transaction data?</b> CTR, or CBC with a random IV plus a MAC, for speed and parallelism; avoid ECB. For confidentiality and integrity together use an authenticated mode such as GCM (CTR plus a MAC).</div>`,
    qa: [
      Q(2, 'What is an initialization vector (IV)?', '<p>A random or unique starting value used in CBC, CFB and OFB to randomise the first block so that identical messages give different ciphertexts. It need not be secret but must be unpredictable (CBC) and not reused with the same key (OFB, CTR use a nonce).</p>'),
      Q(2, 'Define ECB and CBC.', '<p>ECB encrypts each block independently (Cᵢ = E(K, Pᵢ)). CBC XORs each plaintext block with the previous ciphertext block before encryption (Cᵢ = E(K, Pᵢ ⊕ Cᵢ₋₁), C₀ = IV).</p>'),
      Q(5, 'Compare ECB and CBC with diagrams.', '<p>Draw both lanes, give the formulas, and state that ECB leaks patterns and is parallel, while CBC hides patterns, is sequential on encryption and needs an IV and padding.</p>'),
      Q(8, 'Explain the CTR and OFB modes with diagrams, formulas, pros and cons.', '<p>Give O₁ = E(K, IV), Oᵢ = E(K, Oᵢ₋₁), Cᵢ = Pᵢ ⊕ Oᵢ for OFB, and Cᵢ = Pᵢ ⊕ E(K, counterᵢ) for CTR. Both turn the block cipher into a stream cipher; neither needs padding and neither propagates errors. CTR is parallel and random access; OFB is sequential but precomputable. Never reuse an IV or counter.</p>'),
      Q(16, 'A financial organization must select the most effective encryption strategies to secure large volumes of transaction data. Analyze various block cipher modes of operation in this scenario and with neat diagrams, compare their encryption and decryption mechanisms with its pros and cons.', `<p><b>Scenario needs (2).</b> Large volumes (speed, parallelism), confidentiality of repeated patterns (many similar transactions), tolerance of bit errors on the network, and tamper detection.</p>
<p><b>ECB (2).</b> Cᵢ = E(K, Pᵢ); decrypt Pᵢ = D(K, Cᵢ). Fast and parallel but repeated transaction fields give identical ciphertext blocks; blocks can be cut and replayed. <b>Unsuitable.</b></p>
<div data-w="diag:ecb"></div>
<p><b>CBC (3).</b> C₁ = E(K, P₁ ⊕ IV), Cᵢ = E(K, Pᵢ ⊕ Cᵢ₋₁); decrypt Pᵢ = D(K, Cᵢ) ⊕ Cᵢ₋₁. Hides patterns, decryption parallel; encryption sequential, needs a random IV and padding, error in Cᵢ damages two blocks.</p>
<div data-w="diag:cbc"></div>
<p><b>CFB (2).</b> Cᵢ = Pᵢ ⊕ E(K, Cᵢ₋₁); decrypt with E too. No padding, self-synchronising; sequential.</p>
<div data-w="diag:cfb"></div>
<p><b>OFB (2).</b> Keystream Oᵢ = E(K, Oᵢ₋₁), Cᵢ = Pᵢ ⊕ Oᵢ. No error propagation, precomputable keystream; sequential, IV must not repeat.</p>
<div data-w="diag:ofb"></div>
<p><b>CTR (2).</b> Cᵢ = Pᵢ ⊕ E(K, counterᵢ). Parallel encryption and decryption, random access, no padding.</p>
<div data-w="diag:ctr"></div>
<p><b>Comparison table (1).</b> Use the table from the notes.</p>
<p><b>Recommendation (2).</b> Use <b>CTR</b> (or its authenticated version AES-GCM) with a never-repeating nonce: highest throughput, parallel, no padding. Add a MAC or use GCM because no mode alone gives integrity. Keep CBC with a random IV plus HMAC as the second choice; never ECB.</p>`),
    ],
  },
  {
    id: 'm2-7', mod: 'm2', title: 'Stream ciphers and RC4', pr: 'Medium',
    tags: 'stream cipher rc4 keystream ksa prga xor',
    body: `
<div class="def"><b>Stream cipher.</b> Encrypts one byte (or bit) at a time: <b>Cᵢ = Pᵢ ⊕ kᵢ</b> where kᵢ comes from a pseudo-random keystream generated from the key. Decryption XORs the same keystream. The keystream must <b>never be reused</b> with the same key.</div>
<h2>RC4</h2>
<p>Variable key length (1–256 bytes), a 256-byte state array S.</p>
<ol><li><b>KSA</b>: S[i] = i; then j = 0; for i = 0…255: j = (j + S[i] + K[i mod len]) mod 256; swap S[i], S[j].</li><li><b>PRGA</b>: i = j = 0; repeat: i = (i + 1) mod 256; j = (j + S[i]) mod 256; swap S[i], S[j]; output k = S[(S[i] + S[j]) mod 256].</li></ol>
<p>Fast and simple but has biases and is deprecated (WEP failures; banned in TLS). Block ciphers in CTR mode are used instead.</p>`,
    qa: [
      Q(2, 'What is a stream cipher?', '<p>A cipher that encrypts plaintext one bit or byte at a time by XORing it with a pseudo-random keystream derived from the key (e.g. RC4).</p>'),
      Q(5, 'Explain the RC4 algorithm.', '<p>Describe the state array S, the key scheduling algorithm (KSA) that permutes S with the key, and the pseudo-random generation algorithm (PRGA) that swaps and outputs one keystream byte per step; C = P ⊕ keystream. Mention weaknesses.</p>'),
    ],
  },
];

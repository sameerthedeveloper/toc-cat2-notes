/* Revision appendix: formulas, one-line definitions, checklist. */
const Q = (m, q, a) => ({ m, q, a });

export const TAPX = [
  {
    id: 'apx', mod: 'apx', title: 'Formulas, values and the exam-day checklist', pr: 'Very High',
    tags: 'formulas values revision checklist exam day sizes rounds block key digest',
    body: `
<p>Read this the evening before and again on the morning of the exam.</p>
<h2>Formulas</h2>
<table><tr><th>Topic</th><th>Formula</th></tr>
<tr><td>Caesar</td><td>C = (P + k) mod 26; P = (C − k) mod 26</td></tr>
<tr><td>Hill</td><td>C = K·P mod 26; P = K⁻¹·C mod 26</td></tr>
<tr><td>Vigenère</td><td>Cᵢ = (Pᵢ + Kᵢ) mod 26</td></tr>
<tr><td>Euclid</td><td>gcd(a, b) = gcd(b, a mod b)</td></tr>
<tr><td>Extended Euclid</td><td>a·s + n·t = gcd; inverse = s mod n (t column if a is the second number)</td></tr>
<tr><td>Fermat</td><td>a^(p−1) ≡ 1 (mod p)</td></tr>
<tr><td>Euler</td><td>a^φ(n) ≡ 1 (mod n); φ(pq) = (p−1)(q−1)</td></tr>
<tr><td>CRT</td><td>x = Σ aᵢ·Mᵢ·Mᵢ⁻¹ mod N, Mᵢ = N/nᵢ</td></tr>
<tr><td>Feistel</td><td>Lᵢ = Rᵢ₋₁; Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)</td></tr>
<tr><td>3DES</td><td>C = E(K₃, D(K₂, E(K₁, P)))</td></tr>
<tr><td>ECB</td><td>Cᵢ = E(K, Pᵢ)</td></tr>
<tr><td>CBC</td><td>Cᵢ = E(K, Pᵢ ⊕ Cᵢ₋₁), C₀ = IV</td></tr>
<tr><td>CFB</td><td>Cᵢ = Pᵢ ⊕ MSBₛ(E(K, Cᵢ₋₁))</td></tr>
<tr><td>OFB</td><td>Oᵢ = E(K, Oᵢ₋₁), Cᵢ = Pᵢ ⊕ Oᵢ</td></tr>
<tr><td>CTR</td><td>Cᵢ = Pᵢ ⊕ E(K, counterᵢ)</td></tr>
<tr><td>RSA</td><td>n = pq; φ = (p−1)(q−1); e·d ≡ 1 (mod φ); C = Mᵉ mod n; M = Cᵈ mod n</td></tr>
<tr><td>Diffie–Hellman</td><td>Y = αˣ mod q; K = Y_otherˣ mod q</td></tr>
<tr><td>ECC</td><td>Q = d·G; λ = (y₂−y₁)/(x₂−x₁) or (3x₁²+a)/(2y₁); x₃ = λ²−x₁−x₂; y₃ = λ(x₁−x₃)−y₁</td></tr>
<tr><td>ECDSA</td><td>r = (kG)ₓ mod n; s = k⁻¹(e + dr) mod n; verify X = u₁G + u₂Q, u₁ = e·s⁻¹, u₂ = r·s⁻¹</td></tr>
<tr><td>DSA</td><td>r = (gᵏ mod p) mod q; s = k⁻¹(H(M) + xr) mod q</td></tr>
<tr><td>HMAC</td><td>H[(K⁺ ⊕ opad) ‖ H[(K⁺ ⊕ ipad) ‖ M]]</td></tr>
<tr><td>Birthday bound</td><td>about 2^(n/2) hashes for an n-bit digest</td></tr></table>
<h2>Sizes to remember</h2>
<table><tr><th>Algorithm</th><th>Block</th><th>Key</th><th>Rounds / output</th></tr>
<tr><td>S-DES</td><td>8</td><td>10</td><td>2 rounds, K1, K2 of 8 bits</td></tr>
<tr><td>DES</td><td>64</td><td>56 (64 with parity)</td><td>16 rounds, 48-bit subkeys</td></tr>
<tr><td>3DES</td><td>64</td><td>112 or 168</td><td>3 × DES</td></tr>
<tr><td>AES</td><td>128</td><td>128 / 192 / 256</td><td>10 / 12 / 14 rounds</td></tr>
<tr><td>MD5</td><td>512-bit blocks</td><td>–</td><td>128-bit digest, 64 steps, 4 rounds</td></tr>
<tr><td>SHA-1</td><td>512-bit blocks</td><td>–</td><td>160-bit digest, 80 steps</td></tr>
<tr><td>SHA-256 / 512</td><td>512 / 1024</td><td>–</td><td>256 / 512 digest, 64 / 80 steps</td></tr>
<tr><td>RSA</td><td>–</td><td>2048+ bits</td><td>–</td></tr></table>
<h2>One-line definitions</h2>
<table><tr><th>Term</th><th>Answer</th></tr>
<tr><td>Network security</td><td>Protecting data and resources on a network from unauthorised access, modification and denial of use.</td></tr>
<tr><td>CIA</td><td>Confidentiality, integrity, availability.</td></tr>
<tr><td>Passive / active attack</td><td>Observe only / modify or disrupt.</td></tr>
<tr><td>Monoalphabetic cipher</td><td>One fixed letter-to-letter mapping for the whole message.</td></tr>
<tr><td>Message integrity</td><td>Assurance that a message was not altered in transit.</td></tr>
<tr><td>Hash function</td><td>One-way function that maps any input to a fixed-length digest.</td></tr>
<tr><td>MAC</td><td>Keyed checksum giving integrity and authentication.</td></tr>
<tr><td>Digital signature</td><td>Hash signed with the private key; gives authentication, integrity, non-repudiation.</td></tr>
<tr><td>Certificate</td><td>CA-signed binding of an identity to a public key (X.509).</td></tr>
<tr><td>Kerberos</td><td>KDC-based ticket authentication protocol using symmetric keys.</td></tr>
<tr><td>PGP / S/MIME</td><td>E-mail security with web of trust / with X.509 certificates.</td></tr>
<tr><td>IPsec</td><td>Network-layer security suite: AH, ESP, IKE.</td></tr>
<tr><td>TLS</td><td>Transport-layer security protocol (successor of SSL), used by HTTPS.</td></tr></table>
<h2>Exam-day checklist (16 Dec, 9:15 to 12:30)</h2>
<ol><li>Read the whole paper once, 5 minutes. Choose the OR options you can complete fully.</li><li>Part A: 20 marks, about 25 minutes, two lines each.</li><li>Part B: 64 marks, four 16-mark questions, about 30 minutes each. Numericals: S-DES, extended Euclid, ECDSA, RSA, Diffie–Hellman: show every line.</li><li>Part C: 16 marks, 30 minutes.</li><li>Draw a labelled diagram wherever the question says "neat diagram"; keep 10 minutes to check them.</li></ol>`,
    qa: [
      Q(2, 'State the key size and number of rounds of DES, AES and S-DES.', '<p>DES: 56-bit key, 16 rounds. AES: 128/192/256-bit key, 10/12/14 rounds. S-DES: 10-bit key, 2 rounds.</p>'),
    ],
  },
];

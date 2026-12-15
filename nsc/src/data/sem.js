/* CSD 3103 Network Security and Cryptography · Semester end · 06/12/2025 FN · 100 marks · 3 h. Solved. */
export const SEM = [
  {
    part: 'Part A · 10 × 2 = 20 marks',
    qs: [
      { n: '1', m: 2, kl: 'CO1 KL1', q: 'Define network security.', a: '<p>Network security is the set of policies, practices and technologies that protect the confidentiality, integrity and availability of data and resources stored on or travelling across a network, by preventing unauthorised access, modification, misuse and denial of service.</p>' },
      { n: '2', m: 2, kl: 'CO1 KL1', q: 'State Euler’s Totient Theorem.', a: '<p>If gcd(a, n) = 1 then a<sup>φ(n)</sup> ≡ 1 (mod n), where φ(n) is the count of integers below n that are relatively prime to n; for n = pq, φ(n) = (p − 1)(q − 1). Example: n = 21, φ = 12, 5¹² mod 21 = 1.</p>' },
      { n: '3', m: 2, kl: 'CO2 KL1', q: 'Differentiate substitution and transposition techniques.', a: '<table><tr><th>Substitution</th><th>Transposition</th></tr><tr><td>Replaces letters with other letters or symbols</td><td>Rearranges the positions of the letters</td></tr><tr><td>Letters change, positions stay</td><td>Letters stay, positions change</td></tr><tr><td>Caesar, Playfair, Hill, Vigenère</td><td>Rail fence, columnar transposition</td></tr></table>' },
      { n: '4', m: 2, kl: 'CO2 KL1', q: 'What is meant by mono alphabetic cipher?', a: '<p>A substitution cipher that uses one fixed mapping from plaintext letters to ciphertext letters for the whole message (for example Caesar or a keyed permutation of the alphabet). The same plaintext letter always gives the same ciphertext letter, so letter-frequency analysis breaks it.</p>' },
      { n: '5', m: 2, kl: 'CO3 KL1', q: 'Name any two symmetric and asymmetric encryption algorithms.', a: '<p><b>Symmetric:</b> DES, AES (also 3DES, RC4). <b>Asymmetric:</b> RSA, Elliptic Curve Cryptography (also ElGamal; Diffie–Hellman for key exchange).</p>' },
      { n: '6', m: 2, kl: 'CO3 KL1', q: 'Define message integrity.', a: '<p>The assurance that a message has not been altered, inserted, deleted or replayed between sender and receiver. It is verified with a hash, a message authentication code or a digital signature.</p>' },
      { n: '7', m: 2, kl: 'CO4 KL1', q: 'Mention any two real time examples for authentication.', a: '<p>(1) Online banking login: password plus a one-time password sent to the phone. (2) A browser checking a website’s TLS certificate before showing the HTTPS padlock. Others: fingerprint unlock, ATM card with PIN.</p>' },
      { n: '8', m: 2, kl: 'CO4 KL2', q: 'Differentiate between encryption and hashing.', a: '<table><tr><th>Encryption</th><th>Hashing</th></tr><tr><td>Two-way: ciphertext can be decrypted with the key</td><td>One-way: digest cannot be reversed</td></tr><tr><td>Needs a key</td><td>No key (a MAC adds a key)</td></tr><tr><td>Output size follows input</td><td>Fixed-size digest</td></tr><tr><td>Gives confidentiality</td><td>Gives integrity</td></tr></table>' },
      { n: '9', m: 2, kl: 'CO5 KL1', q: 'What is IPsec?', a: '<p>IPsec is a suite of protocols (AH, ESP, IKE) that secures communication at the IP layer, giving confidentiality, integrity, data-origin authentication and anti-replay protection for IP packets, in transport or tunnel mode (used for VPNs).</p>' },
      { n: '10', m: 2, kl: 'CO5 KL1', q: 'Give any two services provided by PGP.', a: '<p><b>Authentication:</b> a digital signature on the message hash using the sender’s private key. <b>Confidentiality:</b> the message is encrypted with a one-time session key, which is encrypted with the receiver’s public key. (Also compression, Radix-64 e-mail compatibility, segmentation.)</p>' },
    ],
  },
  {
    part: 'Part B · 4 × 16 = 64 marks',
    qs: [
      { n: '11a (i)', m: 10, kl: 'CO1 KL2', q: 'A hospital management system stores patient records, lab reports, and billing data online. Explain how the CIA triad can be applied to ensure the security of these sensitive records.', a: `<p><b>Introduction (1).</b> CIA = confidentiality, integrity, availability. Patient data is private and life-critical, so all three goals are needed.</p>
<div data-w="diag:cia"></div>
<table><tr><th>Goal</th><th>Threat</th><th>Controls</th></tr>
<tr><td><b>Confidentiality (3)</b></td><td>Staff or outsiders reading patient or billing data</td><td>Role-based access control (doctor: records; billing clerk: bills), multi-factor login, AES encryption at rest, TLS/VPN in transit, data masking, audit of every access</td></tr>
<tr><td><b>Integrity (3)</b></td><td>Wrong or tampered lab result, altered dosage, billing fraud</td><td>Hash and MAC on records, digital signatures on reports, audit trail and versioning, input validation, write access only for the author</td></tr>
<tr><td><b>Availability (2)</b></td><td>Ransomware, DoS, hardware or power failure in an emergency</td><td>Redundant servers and links, UPS, regular offline backups and tested recovery, patching, DoS protection, disaster-recovery plan</td></tr></table>
<p><b>Supporting services (1).</b> Authentication of users, non-repudiation for prescriptions (digital signature), accountability through logs, legal compliance. <b>Conclusion:</b> each control maps to one of the three goals.</p>` },
      { n: '11a (ii)', m: 6, kl: 'CO1 KL3', q: 'Find the multiplicative inverse of 11 mod 26 by performing the Extended Euclidean Algorithm.', a: `<p><b>Condition (1).</b> gcd(11, 26) = 1, so the inverse exists.</p>
<p><b>Division steps (2).</b> 26 = 2 × 11 + 4; 11 = 2 × 4 + 3; 4 = 1 × 3 + 1; 3 = 3 × 1 + 0.</p>
<p><b>Back substitution (2).</b> 1 = 4 − 3 = 4 − (11 − 2 × 4) = 3 × 4 − 11 = 3 × (26 − 2 × 11) − 11 = <b>3 × 26 − 7 × 11</b>.</p>
<table><tr><th>q</th><th>r₁</th><th>r₂</th><th>r</th><th>t₁</th><th>t₂</th><th>t</th></tr><tr><td>2</td><td>26</td><td>11</td><td>4</td><td>0</td><td>1</td><td>−2</td></tr><tr><td>2</td><td>11</td><td>4</td><td>3</td><td>1</td><td>−2</td><td>5</td></tr><tr><td>1</td><td>4</td><td>3</td><td>1</td><td>−2</td><td>5</td><td>−7</td></tr><tr><td>3</td><td>3</td><td>1</td><td>0</td><td>5</td><td>−7</td><td>26</td></tr></table>
<p>So 11 × (−7) ≡ 1 (mod 26) and −7 + 26 = <b>19</b>. <b>Check (1):</b> 11 × 19 = 209 = 8 × 26 + 1. <b>Inverse of 11 mod 26 = 19.</b></p>` },
      { n: '11b', m: 16, kl: 'CO1 KL2', or: true, q: 'Explain the Open Systems Interconnection Security (OSI) framework with neat diagram.', a: `<p><b>Introduction (2).</b> The OSI security architecture, ITU-T X.800, is a systematic framework for defining the security requirements of an organisation and evaluating products. It has three parts: security attacks, security services and security mechanisms.</p>
<div data-w="diag:osiarch"></div>
<p><b>1. Security attacks (5).</b> Any action that compromises information security.</p>
<table><tr><th></th><th>Passive</th><th>Active</th></tr><tr><td>Types</td><td>Release of message contents, traffic analysis</td><td>Masquerade, replay, modification of messages, denial of service</td></tr><tr><td>Effect</td><td>Observes only, no change</td><td>Alters data or disrupts service</td></tr><tr><td>Defence</td><td>Prevention by encryption; hard to detect</td><td>Detection and recovery by authentication and integrity checks</td></tr></table>
<p><b>2. Security services (5).</b> Authentication (peer entity, data origin), access control, data confidentiality, data integrity, non-repudiation, availability. Each service counters one or more attacks: authentication → masquerade, integrity → modification and replay, confidentiality → release of contents and traffic analysis, non-repudiation → denial of having sent or received.</p>
<p><b>3. Security mechanisms (3).</b> <i>Specific:</i> encipherment, digital signature, access control, data integrity, authentication exchange, traffic padding, routing control, notarization. <i>Pervasive:</i> trusted functionality, security label, event detection, audit trail, security recovery.</p>
<p><b>Relationship (1).</b> Mechanisms implement services; services counter attacks. Example: a replay attack is countered by the integrity service, using a MAC with a sequence number or nonce.</p>` },
      { n: '12a (i)', m: 10, kl: 'CO3 KL2', q: 'A company transmitting sensitive data over an unsecured network wants to guarantee message integrity and confidentiality. Describe how a Message Authentication Code (MAC) can secure this communication with neat diagram.', a: `<p><b>MAC (2).</b> A MAC is a short, fixed-size tag T = MAC(K, M) computed from the message and a <b>secret key shared</b> by sender and receiver. The receiver recomputes the tag; a match proves the message is <b>unaltered</b> (integrity) and came from the key holder (authentication). A MAC alone does not hide the message, so encryption is added for confidentiality.</p>
<p><b>Step 1: integrity and authentication (3).</b></p>
<div data-w="diag:macauth"></div>
<p>Sender sends M ‖ T. The receiver computes T′ = MAC(K, M) and accepts only if T′ = T. An attacker who changes M cannot produce a valid T without K.</p>
<p><b>Step 2: add confidentiality with a second key (4).</b> Use two independent keys K₁ (for the MAC) and K₂ (for encryption).</p>
<div data-w="diag:macconf"></div>
<p><b>MAC then encrypt:</b> T = MAC(K₁, M); send E(K₂, M ‖ T). The receiver decrypts, then recomputes and compares T. <b>Encrypt then MAC</b> (preferred): C = E(K₂, M), T = MAC(K₁, C); send C ‖ T. The receiver verifies T first and decrypts only if it is valid, so forged ciphertext is rejected cheaply.</p>
<p><b>Construction and protection (1).</b> HMAC = H[(K⁺ ⊕ opad) ‖ H[(K⁺ ⊕ ipad) ‖ M]] or CMAC with AES. A sequence number or timestamp inside M stops replay. <b>Limit:</b> a shared key gives no non-repudiation; use a digital signature if that is needed.</p>` },
      { n: '12a (ii)', m: 6, kl: 'CO3 KL2', q: 'Explicate the core features of message digest algorithms.', a: `<p>A message digest algorithm (cryptographic hash H) maps a message of any length to a fixed-length digest. Core features:</p>
<ol><li><b>Variable-length input, fixed-length output</b> (MD5 128 bits, SHA-1 160, SHA-256 256).</li><li><b>Efficient:</b> H(M) is easy to compute for any M.</li><li><b>One-way (preimage resistance):</b> given h it is infeasible to find M with H(M) = h.</li><li><b>Second-preimage resistance (weak collision resistance):</b> given M₁ it is infeasible to find M₂ ≠ M₁ with H(M₂) = H(M₁).</li><li><b>Collision resistance (strong):</b> infeasible to find any pair M₁ ≠ M₂ with H(M₁) = H(M₂); the birthday attack needs about 2<sup>n/2</sup> trials.</li><li><b>Avalanche effect:</b> a one-bit change in M changes about half the digest bits.</li><li><b>Deterministic</b> and <b>pseudo-random looking</b> output.</li></ol>
<p><b>Structure:</b> Merkle–Damgård iteration: pad the message with a 1, zeros and the 64-bit length, split into 512-bit blocks, apply a compression function f to the chaining value and each block, output the final value.</p>
<div data-w="diag:md"></div>
<p><b>Uses:</b> integrity checks, digital signatures, MAC (HMAC), password storage, download verification.</p>` },
      { n: '12b', m: 16, kl: 'CO3 KL2', or: true, q: 'A software vendor wants customers to verify the authenticity of downloaded applications. Elaborate how the features and methods of hash functions are used with neat diagram.', a: `<p><b>Problem (2).</b> A file on a mirror site may be altered (malware) or corrupted. The customer needs to check that the file is exactly what the vendor published and that the published value itself is trustworthy.</p>
<p><b>Features of the hash used (3).</b> Fixed-size digest (SHA-256, 256 bits); <b>one-way</b> and <b>second-preimage resistant</b>, so an attacker cannot craft a malicious file with the same digest; <b>collision resistant</b>, so the vendor cannot be tricked into signing one of two colliding files; <b>avalanche effect</b>, so changing a single bit of the application changes the digest completely. Weak hashes (MD5, SHA-1) are avoided for this reason.</p>
<p><b>Method 1: published digest (4).</b></p>
<div data-w="diag:dlhash"></div>
<ol><li>Vendor computes D = SHA-256(application) and publishes D on its HTTPS site.</li><li>Customer downloads the file from any mirror, computes SHA-256 of it, and compares with D.</li><li>Equal → file intact and unmodified; different → corrupted or tampered; reject.</li></ol>
<p>Weakness: if the digest is stored beside the file, an attacker who replaces the file can replace the digest too, so D must come over a trusted channel (HTTPS site, signed page).</p>
<p><b>Method 2: digest plus digital signature (code signing) (4).</b> The vendor signs the digest: S = E(PR<sub>vendor</sub>, H(app)) and ships the application, S and the vendor’s X.509 certificate. The customer decrypts S with the vendor’s public key, computes H(app) and compares. This gives <b>integrity, authentication of the vendor and non-repudiation</b>; the certificate chain to a trusted CA proves the public key belongs to the vendor.</p>
<div data-w="diag:dsig"></div>
<p><b>Method 3: keyed hash (1).</b> HMAC with a shared secret suits updates inside an already-trusted channel (not public downloads, as the key would have to be public).</p>
<p><b>Hash constructions (1).</b> Six ways to use a hash with secrets and encryption are shown below; method 6 (encrypt the digest-augmented message) gives authentication and confidentiality.</p>
<div data-w="diag:hashmethods"></div>
<p><b>Conclusion (1).</b> Hash + signature gives the customer the strongest assurance of authenticity.</p>` },
      { n: '13a', m: 16, kl: 'CO4 KL3', q: 'Analyze the possible threats for key exchange algorithm and outline the corresponding countermeasures to mitigate these risks.', a: `<p><b>Introduction (2).</b> A key exchange (Diffie–Hellman, RSA key transport, KDC) sets up the session key. If the exchange is attacked, all traffic under that key is lost. Basic Diffie–Hellman: Y = α<sup>X</sup> mod q, shared K = Y<sub>other</sub><sup>X</sup> mod q; the public values are not authenticated.</p>
<table><tr><th>Threat</th><th>How it works</th><th>Countermeasure</th></tr>
<tr><td><b>Man-in-the-middle</b></td><td>Mallory replaces both Y values with her own; she shares one key with Alice and another with Bob and reads everything</td><td>Authenticate the values: digital signatures, X.509 certificates, authenticated DH (station-to-station), pre-shared key, out-of-band fingerprint</td></tr>
<tr><td><b>Replay</b></td><td>Old exchange messages are resent to force an old key</td><td>Nonces, timestamps, sequence numbers, fresh session keys</td></tr>
<tr><td><b>Clogging (DoS)</b></td><td>Flood of bogus values forces expensive exponentiations</td><td>Cookie exchange (IKE), rate limits</td></tr>
<tr><td><b>Weak parameters</b></td><td>Small q, α not a primitive root, predictable private value, small subgroup</td><td>Large safe primes (2048-bit) or elliptic curves, validate α and public values, strong random generator</td></tr>
<tr><td><b>Long-term key compromise</b></td><td>Recorded traffic is decrypted after the key is stolen</td><td>Ephemeral DH for perfect forward secrecy, short lifetimes, key rotation</td></tr>
<tr><td><b>Fake certificate or key</b></td><td>Forged public key or stolen CA key</td><td>PKI validation, revocation (CRL, OCSP), certificate pinning</td></tr>
<tr><td><b>KDC compromise</b></td><td>One server holds all master keys</td><td>Hardened and redundant KDC, key hierarchy, auditing</td></tr>
<tr><td><b>Brute force</b></td><td>Solving the discrete logarithm</td><td>Adequate key size, up-to-date algorithms</td></tr></table>
<div data-w="diag:dhmitm"></div>
<p><b>Example (3).</b> q = 23, α = 5, Alice’s Y<sub>A</sub> = 8, Bob’s Y<sub>B</sub> = 19. Mallory chooses X<sub>M</sub> = 3, Y<sub>M</sub> = 5³ mod 23 = 10 and sends 10 to both. Alice computes 10<sup>6</sup> mod 23 = 6, Bob computes 10<sup>15</sup> mod 23 = 5 (different keys, both known to Mallory). With signed values, Mallory cannot substitute Y<sub>M</sub>.</p>
<p><b>Conclusion (1).</b> Key exchange needs authentication, freshness and strong parameters together.</p>` },
      { n: '13b (i)', m: 8, kl: 'CO4 KL2', or: true, q: 'Illustrate the steps involved in signature generation and verification functions of an electronic signature.', a: `<p><b>Definition (1).</b> A digital (electronic) signature is a value computed from the message with the signer’s <b>private key</b>, which anyone can verify with the signer’s <b>public key</b>; it gives authentication, integrity and non-repudiation.</p>
<div data-w="diag:dsig"></div>
<p><b>Signature generation (3).</b></p>
<ol><li>Compute the message digest h = H(M) (SHA-256).</li><li>Sign the digest with the sender’s private key: S = E(KR<sub>A</sub>, h) (RSA signature S = h<sup>d</sup> mod n; for DSA the pair (r, s) with r = (g<sup>k</sup> mod p) mod q, s = k⁻¹(h + xr) mod q).</li><li>Send M together with S (and the certificate).</li></ol>
<p><b>Signature verification (3).</b></p>
<ol><li>Receiver computes h′ = H(M) from the received message.</li><li>Recovers h = D(KU<sub>A</sub>, S) with the sender’s public key (RSA: S<sup>e</sup> mod n; DSA: w = s⁻¹ mod q, u₁ = h′w, u₂ = rw, v = (g<sup>u₁</sup>y<sup>u₂</sup> mod p) mod q).</li><li>Accept if h = h′ (DSA: v = r); otherwise the message or the signature was altered.</li></ol>
<p><b>Properties (1).</b> Forging needs the private key; any change of M changes h′; the signer cannot deny signing.</p>` },
      { n: '13b (ii)', m: 8, kl: 'CO4 KL2', or: true, q: 'Explain the digital signature mechanism in Elliptic Curve Cryptography with suitable example.', a: `<p><b>Mechanism (4).</b> ECDSA works on an elliptic curve with base point G of prime order n. Private key d; public key Q = dG.</p>
<p><i>Sign:</i> e = H(M); random k; (x₁, y₁) = kG; r = x₁ mod n; s = k⁻¹(e + dr) mod n; signature (r, s). <i>Verify:</i> w = s⁻¹ mod n; u₁ = ew mod n; u₂ = rw mod n; X = u₁G + u₂Q; valid if X<sub>x</sub> mod n = r. Reason: u₁G + u₂Q = w(e + rd)G = kG.</p>
<p><b>Example (4).</b> Curve y² = x³ + 2x + 2 over F₁₇, G = (5, 1), n = 19. d = 7, so Q = 7G = (0, 6). Take e = 26 and k = 10. kG = 10G = (7, 11), so r = 7. k⁻¹ = 2 (10 × 2 = 20 ≡ 1). s = 2 × (26 + 7 × 7) mod 19 = 150 mod 19 = 17. Signature (7, 17).</p>
<p>Verify: w = 17⁻¹ mod 19 = 9; u₁ = 26 × 9 mod 19 = 6; u₂ = 7 × 9 mod 19 = 6; X = 6G + 6Q = (16, 13) + (3, 1) = (7, 11). X<sub>x</sub> mod 19 = 7 = r, so the signature is valid. (All points checked by program.)</p>` },
      { n: '14a', m: 16, kl: 'CO5 KL2', q: 'Elaborate the architecture and certification mechanisms in Kerberos with neat diagram.', a: `<p><b>Introduction (2).</b> Kerberos is a trusted-third-party authentication service for open networks. It uses symmetric encryption and a <b>Key Distribution Center (KDC)</b> made of an Authentication Server (AS) and a Ticket-Granting Server (TGS). The user’s password never crosses the network, and tickets give single sign-on.</p>
<div data-w="diag:kerberos"></div>
<p><b>Architecture (3).</b> Client C (user workstation); AS (verifies the user, issues the TGT); TGS (issues service tickets); application server V (the service); KDC database with each principal’s secret key; realm = one KDC’s domain.</p>
<p><b>Working: six messages in three phases (6).</b></p>
<ol><li><b>C → AS:</b> ID<sub>C</sub>, ID<sub>TGS</sub>, TS₁.</li><li><b>AS → C:</b> E(K<sub>C</sub>, [K<sub>C,TGS</sub> ‖ ID<sub>TGS</sub> ‖ TS₂ ‖ Lifetime₂ ‖ <b>Ticket<sub>tgs</sub></b>]), where Ticket<sub>tgs</sub> = E(K<sub>TGS</sub>, [K<sub>C,TGS</sub> ‖ ID<sub>C</sub> ‖ AD<sub>C</sub> ‖ ID<sub>TGS</sub> ‖ TS₂ ‖ Lifetime₂]). K<sub>C</sub> comes from the user’s password.</li><li><b>C → TGS:</b> ID<sub>V</sub>, Ticket<sub>tgs</sub>, Authenticator<sub>c</sub> = E(K<sub>C,TGS</sub>, [ID<sub>C</sub> ‖ AD<sub>C</sub> ‖ TS₃]).</li><li><b>TGS → C:</b> E(K<sub>C,TGS</sub>, [K<sub>C,V</sub> ‖ ID<sub>V</sub> ‖ TS₄ ‖ Ticket<sub>v</sub>]), with Ticket<sub>v</sub> = E(K<sub>V</sub>, [K<sub>C,V</sub> ‖ ID<sub>C</sub> ‖ AD<sub>C</sub> ‖ ID<sub>V</sub> ‖ TS₄ ‖ Lifetime₄]).</li><li><b>C → V:</b> Ticket<sub>v</sub>, Authenticator<sub>c</sub> = E(K<sub>C,V</sub>, [ID<sub>C</sub> ‖ AD<sub>C</sub> ‖ TS₅]).</li><li><b>V → C:</b> E(K<sub>C,V</sub>, [TS₅ + 1]): mutual authentication.</li></ol>
<p>Phase 1 = messages 1–2 (once per login), phase 2 = 3–4 (once per service type), phase 3 = 5–6 (once per service session).</p>
<p><b>Certification (authentication) mechanisms (3).</b> <b>Tickets</b> encrypted under the server’s own secret key cannot be forged or altered by the client. <b>Authenticators</b> with a fresh timestamp prove the client knows the session key and prevent replay. <b>Session keys</b> with lifetimes limit exposure. The <b>timestamp + 1 reply</b> authenticates the server to the client. <b>Inter-realm</b> trust uses shared keys between TGSs.</p>
<p><b>Advantages and limits (2).</b> Passwords not sent, single sign-on, mutual authentication; KDC is a single point of failure and a target, and clocks must be synchronised. V5 improves on V4 (any cipher, any address type, renewable tickets, credential forwarding).</p>` },
      { n: '14b (i)', m: 10, kl: 'CO5 KL2', or: true, q: 'Elucidate the public key authority and certificate in key management system with neat diagram.', a: `<p><b>Public key authority (5).</b> A central authority maintains a dynamic directory of {name, public key}; each user knows the authority’s public key PU<sub>auth</sub> and registers securely. When A wants B’s key:</p>
<div data-w="diag:pkauth2"></div>
<ol><li>A → Authority: request for B’s public key with timestamp T₁.</li><li>Authority → A: E(PR<sub>auth</sub>, [PU<sub>B</sub> ‖ request ‖ T₁]). A decrypts with PU<sub>auth</sub>: this proves it came from the authority, is the answer to this request and is fresh.</li><li>A → B: E(PU<sub>B</sub>, [ID<sub>A</sub> ‖ N₁]).</li><li>B → Authority and 5. Authority → B: B obtains PU<sub>A</sub> the same way.</li><li>B → A: E(PU<sub>A</sub>, [N₁ ‖ N₂]) and 7. A → B: E(PU<sub>B</sub>, N₂): both confirm each other’s identity.</li></ol>
<p><b>Drawback:</b> the authority must be online for every key request, so it becomes a bottleneck and an attack target.</p>
<p><b>Public key certificate (5).</b> A Certificate Authority (CA) removes the online need: it signs C<sub>A</sub> = E(PR<sub>auth</sub>, [T ‖ ID<sub>A</sub> ‖ PU<sub>A</sub>]). Users exchange certificates directly and verify them with PU<sub>auth</sub>.</p>
<div data-w="diag:pkcert"></div>
<p><b>Requirements:</b> any participant can read the certificate and verify the CA signature; only the CA can create or alter certificates; the timestamp T allows validity to be checked. Format: X.509 (version, serial number, issuer, validity, subject, public key, signature). Revocation by CRL.</p>` },
      { n: '14b (ii)', m: 6, kl: 'CO5 KL2', or: true, q: 'Discuss the features of public announcement and public available directory of key distribution.', a: `<p><b>Public announcement (3).</b> Each user broadcasts the public key to the community (e-mail, web page, newsgroup, PGP key at the end of a message).</p>
<ul><li><b>Features:</b> very simple, no central party, no cost, convenient.</li><li><b>Weakness:</b> anyone can forge such an announcement and pretend to be A, receive A’s messages and sign as A until it is discovered.</li></ul>
<p><b>Publicly available directory (3).</b> A trusted entity maintains a dynamic directory of {name, public key} entries.</p>
<ul><li><b>Features:</b> each participant registers in person or by secure communication; can replace the key any time; the directory is published periodically and accessed electronically. It gives more control and security than announcement.</li><li><b>Weakness:</b> if the directory’s private key is obtained, or the directory is tampered with, an attacker can impersonate users; the directory is a single point of failure and a bottleneck.</li></ul>` },
    ],
  },
  {
    part: 'Part C · 1 × 16 = 16 marks',
    qs: [
      { n: '15a', m: 16, kl: 'CO2 KL3', q: 'A financial organization must select the most effective encryption strategies to secure large volumes of transaction data. Analyze various block cipher modes of operation in this scenario and with neat diagrams, compare their encryption and decryption mechanisms with its pros and cons.', a: `<p><b>Scenario needs (2).</b> Large volumes (speed and parallelism), many repeated fields (patterns must not show), network errors, tamper detection.</p>
<p><b>ECB (2).</b> C<sub>i</sub> = E(K, P<sub>i</sub>); P<sub>i</sub> = D(K, C<sub>i</sub>). Parallel, no error spread, but equal plaintext blocks give equal ciphertext, so repeated transaction fields leak and blocks can be replayed. <b>Unsuitable.</b></p>
<div data-w="diag:ecb"></div>
<p><b>CBC (3).</b> C₁ = E(K, P₁ ⊕ IV), C<sub>i</sub> = E(K, P<sub>i</sub> ⊕ C<sub>i−1</sub>); P<sub>i</sub> = D(K, C<sub>i</sub>) ⊕ C<sub>i−1</sub>. Hides patterns, decryption parallel; encryption sequential, needs a random IV and padding, one bad block garbles two blocks.</p>
<div data-w="diag:cbc"></div>
<p><b>CFB (2).</b> C<sub>i</sub> = P<sub>i</sub> ⊕ E(K, C<sub>i−1</sub>); decryption also uses E. Stream-like, no padding, self-synchronising; sequential.</p>
<div data-w="diag:cfb"></div>
<p><b>OFB (2).</b> O<sub>i</sub> = E(K, O<sub>i−1</sub>), C<sub>i</sub> = P<sub>i</sub> ⊕ O<sub>i</sub>. No error propagation, keystream precomputable, no padding; sequential, IV must not repeat.</p>
<div data-w="diag:ofb"></div>
<p><b>CTR (2).</b> C<sub>i</sub> = P<sub>i</sub> ⊕ E(K, counter<sub>i</sub>); decryption is the same. Parallel in both directions, random access, no padding, no error propagation.</p>
<div data-w="diag:ctr"></div>
<table><tr><th>Mode</th><th>Parallel encrypt</th><th>Parallel decrypt</th><th>Padding</th><th>Pattern hiding</th></tr><tr><td>ECB</td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td></tr><tr><td>CBC</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td></tr><tr><td>CFB</td><td>No</td><td>Yes</td><td>No</td><td>Yes</td></tr><tr><td>OFB</td><td>No</td><td>No</td><td>No</td><td>Yes</td></tr><tr><td>CTR</td><td>Yes</td><td>Yes</td><td>No</td><td>Yes</td></tr></table>
<p><b>Recommendation (3).</b> Use <b>CTR</b>, preferably AES-GCM (CTR plus authentication), with a never-repeating nonce: highest throughput, parallel, no padding, and integrity from the authentication tag. If CBC is used, add a random IV and an HMAC. Never use ECB. No confidentiality-only mode detects tampering, so always add a MAC.</p>` },
      { n: '15b', m: 16, kl: 'CO2 KL3', or: true, q: 'Apply the S-DES key generation algorithm to derive the two sub keys (K1 and K2) from the 10-bit key K = 1010000001 and perform the S-DES encryption of the plaintext PT = 01110010. S0 = [1 0 3 2; 3 2 1 0; 0 2 1 3; 3 1 3 2], S1 = [0 1 2 3; 2 0 1 3; 3 0 1 0; 2 1 0 3].', a: `<p><b>Tables used (1).</b> P10 = 3 5 2 7 4 10 1 9 8 6; P8 = 6 3 7 4 8 5 10 9; IP = 2 6 3 1 4 8 5 7; IP⁻¹ = 4 1 3 5 7 2 8 6; EP = 4 1 2 3 2 3 4 1; P4 = 2 4 3 1. S-box: row = bits 1 and 4, column = bits 2 and 3.</p>
<div data-w="diag:sdes"></div>
<p><b>Key generation (5).</b></p>
<table><tr><th>Step</th><th>Result</th></tr><tr><td>K = 1010000001; P10</td><td>1000011000 → L = 10000, R = 11000</td></tr><tr><td>LS-1 (shift each half left 1)</td><td>00001 | 10001 → 0000110001</td></tr><tr><td>P8 → K1</td><td><b>10000110</b></td></tr><tr><td>LS-2 (shift the same halves left 2 more)</td><td>00100 | 00110 → 0010000110</td></tr><tr><td>P8 → K2</td><td><b>01001001</b></td></tr></table>
<p><b>Encryption (9).</b> PT = 01110010.</p>
<table><tr><th>Step</th><th>Working</th><th>Result</th></tr>
<tr><td>IP</td><td>01110010</td><td>10101001 → L = 1010, R = 1001</td></tr>
<tr><td>Round 1: EP(R)</td><td>1001</td><td>11000011</td></tr>
<tr><td>⊕ K1</td><td>11000011 ⊕ 10000110</td><td>01000101</td></tr>
<tr><td>S0 (0100)</td><td>row 00 = 0, col 10 = 2 → 3</td><td>11</td></tr>
<tr><td>S1 (0101)</td><td>row 01 = 1, col 10 = 2 → 1</td><td>01</td></tr>
<tr><td>P4 (1101)</td><td></td><td>1101</td></tr>
<tr><td>L ⊕ P4</td><td>1010 ⊕ 1101</td><td>0111 → (0111, 1001)</td></tr>
<tr><td>SW</td><td></td><td>L = 1001, R = 0111</td></tr>
<tr><td>Round 2: EP(R)</td><td>0111</td><td>10111110</td></tr>
<tr><td>⊕ K2</td><td>10111110 ⊕ 01001001</td><td>11110111</td></tr>
<tr><td>S0 (1111)</td><td>row 11 = 3, col 11 = 3 → 2</td><td>10</td></tr>
<tr><td>S1 (0111)</td><td>row 01 = 1, col 11 = 3 → 3</td><td>11</td></tr>
<tr><td>P4 (1011)</td><td></td><td>0111</td></tr>
<tr><td>L ⊕ P4</td><td>1001 ⊕ 0111</td><td>1110 → (1110, 0111)</td></tr>
<tr><td>IP⁻¹</td><td>11100111</td><td><b>01101111</b></td></tr></table>
<p><b>Ciphertext = 01101111.</b> Decrypting with K2 then K1 returns 01110010 (checked by program).</p>
<p><b>Summary (1).</b> S-DES: 8-bit block, 10-bit key, 2 rounds, a Feistel-style cipher with IP, EP, two S-boxes, P4 and a switch.</p>` },
    ],
  },
];

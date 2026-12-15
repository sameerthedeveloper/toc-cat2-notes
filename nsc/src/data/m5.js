/* Module V: Authentication applications, e-mail, IP and web security. */
const Q = (m, q, a) => ({ m, q, a });

export const T5 = [
  {
    id: 'm5-1', mod: 'm5', title: 'Kerberos', pr: 'Very High',
    tags: 'kerberos kdc as tgs tgt ticket authenticator realm single sign on version 4 version 5 service ticket',
    body: `
<div class="def"><b>Kerberos.</b> A network authentication service (MIT, Project Athena) that lets a client prove its identity to many servers over an insecure network <b>without sending its password</b>, using symmetric encryption and a trusted <b>Key Distribution Center (KDC)</b>. It gives <b>single sign-on</b> through tickets.</div>
<h2>Entities</h2>
<table><tr><th>Entity</th><th>Role</th></tr>
<tr><td>Client (C)</td><td>User workstation requesting a service</td></tr>
<tr><td>Authentication Server (AS)</td><td>Verifies the user, issues the Ticket-Granting Ticket (TGT)</td></tr>
<tr><td>Ticket-Granting Server (TGS)</td><td>Issues service tickets on presenting a valid TGT</td></tr>
<tr><td>KDC</td><td>AS + TGS + database of user and server keys</td></tr>
<tr><td>Application server (V)</td><td>The service the user wants</td></tr></table>
<h2>Architecture and the six messages</h2>
<div data-w="diag:kerberos"></div>
<ol><li><b>C → AS:</b> user ID, TGS ID, timestamp/nonce (no password sent).</li><li><b>AS → C:</b> E(K<sub>C</sub>, [K<sub>C,TGS</sub> ‖ TGS ID ‖ nonce]) ‖ <b>Ticket<sub>tgs</sub></b> = E(K<sub>TGS</sub>, [K<sub>C,TGS</sub> ‖ C ID ‖ addr ‖ lifetime]). K<sub>C</sub> is derived from the user's password, so only the real user can decrypt the session key.</li><li><b>C → TGS:</b> service ID, Ticket<sub>tgs</sub>, Authenticator<sub>c</sub> = E(K<sub>C,TGS</sub>, [C ID ‖ timestamp]).</li><li><b>TGS → C:</b> E(K<sub>C,TGS</sub>, [K<sub>C,V</sub> ‖ nonce]) ‖ <b>Ticket<sub>v</sub></b> = E(K<sub>V</sub>, [K<sub>C,V</sub> ‖ C ID ‖ lifetime]).</li><li><b>C → V:</b> Ticket<sub>v</sub>, Authenticator<sub>c</sub> = E(K<sub>C,V</sub>, [C ID ‖ timestamp]).</li><li><b>V → C:</b> E(K<sub>C,V</sub>, timestamp + 1) → <b>mutual authentication</b>.</li></ol>
<p>Phases: <b>(1) authentication service exchange</b> (messages 1–2, once per login), <b>(2) ticket-granting service exchange</b> (3–4, once per service type), <b>(3) client–server authentication exchange</b> (5–6, once per session).</p>
<h2>Certification mechanisms (what makes it trustworthy)</h2>
<ul><li><b>Tickets</b> are encrypted with the target's secret key, so the client cannot forge or read them.</li><li><b>Authenticators</b> (ID + fresh timestamp) are used once and prove the client holds the session key; they stop replay.</li><li><b>Session keys</b> are created per ticket and expire (lifetime).</li><li><b>Realms</b>: each realm has its own KDC; inter-realm trust through shared keys between TGSs.</li></ul>
<h2>Version 4 vs Version 5</h2>
<table><tr><th>V4</th><th>V5</th></tr><tr><td>DES only</td><td>Any encryption algorithm</td></tr><tr><td>IP addresses only</td><td>Any network address type</td></tr><tr><td>Fixed ticket lifetime (max ≈ 21 h)</td><td>Start and end times, renewable</td></tr><tr><td>No credential forwarding</td><td>Credential forwarding</td></tr><tr><td>PCBC mode, weaknesses</td><td>CBC, ASN.1 encoding</td></tr></table>
<p><b>Limits:</b> KDC is a single point of failure and must be trusted; clocks must be synchronised; password-guessing attack on the AS reply.</p>`,
    qa: [
      Q(2, 'What is a TGT?', '<p>A Ticket-Granting Ticket: a ticket issued by the Kerberos authentication server after login, encrypted with the TGS key, which the client presents to the TGS to get service tickets without typing the password again.</p>'),
      Q(2, 'Define Kerberos.', '<p>A trusted-third-party authentication protocol using symmetric keys, tickets and a Key Distribution Center to authenticate clients and servers on an insecure network.</p>'),
      Q(5, 'Explain Kerberos authentication.', '<p>Draw the diagram with C, AS, TGS and V and list the six messages (TGT, service ticket, authenticators, mutual authentication reply). State the three phases.</p>'),
      Q(8, 'Explain Kerberos version 4 message exchanges with the contents of tickets and authenticators.', '<p>Write the six messages with the encryption keys used, as in the notes; show Ticket<sub>tgs</sub>, Ticket<sub>v</sub> and Authenticator contents, and why the password is never sent.</p>'),
      Q(16, 'Elaborate the architecture and certification mechanisms in Kerberos with neat diagram.', `<p><b>Introduction (2).</b> Kerberos: KDC-based symmetric authentication with tickets; solves repeated password entry and password exposure.</p>
<div data-w="diag:kerberos"></div>
<p><b>Architecture (3).</b> Client, AS, TGS (both in the KDC with the key database), application server, realm.</p>
<p><b>Working (6).</b> The six messages in three exchanges with the contents of the TGT E(K<sub>TGS</sub>, [K<sub>C,TGS</sub>, ID<sub>C</sub>, AD<sub>C</sub>, ID<sub>TGS</sub>, TS, lifetime]), service ticket and authenticators.</p>
<p><b>Certification mechanisms (3).</b> Ticket encrypted with the server's secret key; authenticator with timestamp prevents replay; session keys with lifetime; mutual authentication by the timestamp + 1 reply; inter-realm authentication.</p>
<p><b>V4 vs V5 (1)</b>, <b>advantages (1):</b> no plain password on the network, single sign-on, mutual authentication; <b>limitations (1):</b> KDC single point of failure, clock synchronisation.</p>`),
    ],
  },
  {
    id: 'm5-2', mod: 'm5', title: 'X.509 certificates and authentication service', pr: 'Very High',
    tags: 'x.509 certificate ca issuer subject validity serial number revocation crl hierarchy certificate chain',
    body: `
<div class="def"><b>X.509</b> (ITU-T) defines the <b>format of public-key certificates</b> and an authentication service. A certificate binds an identity (subject) to a public key and is <b>signed by a Certificate Authority (CA)</b>.</div>
<h2>Certificate fields</h2>
<table><tr><th>Field</th><th>Meaning</th></tr>
<tr><td>Version</td><td>1, 2 or 3 (v3 adds extensions)</td></tr><tr><td>Serial number</td><td>Unique per CA</td></tr><tr><td>Signature algorithm</td><td>Algorithm and parameters used by the CA</td></tr>
<tr><td>Issuer name</td><td>The CA</td></tr><tr><td>Validity</td><td>Not before, not after</td></tr><tr><td>Subject name</td><td>Owner</td></tr><tr><td>Subject public key info</td><td>Algorithm, key</td></tr>
<tr><td>Extensions (v3)</td><td>Key usage, alternative names, constraints</td></tr><tr><td>CA signature</td><td>Signed hash of all the above</td></tr></table>
<div data-w="diag:x509"></div>
<p>Notation: <b>CA«A» = CA{V, SN, AI, CA, T<sub>A</sub>, A, Ap}</b>. A user verifies a certificate by checking the CA signature with the CA's public key, the validity dates and the revocation status.</p>
<h2>Certificate chain and hierarchy</h2>
<p>If Alice and Bob trust different CAs, Alice follows a chain X₁«X₂» X₂«B»… up to a common trusted root. Forward certificates are issued <b>to</b> a CA by others; reverse certificates are issued <b>by</b> the CA.</p>
<h2>Revocation</h2>
<p>A certificate is revoked if the private key is compromised, the user leaves, or the CA key is compromised. The CA publishes a <b>Certificate Revocation List (CRL)</b>, signed and dated; clients can also use OCSP.</p>
<h2>X.509 authentication procedures</h2>
<ul><li><b>One-way:</b> A → B: certificate + timestamp, nonce, B's identity, signed with A's private key (authenticates A, integrity, no replay).</li><li><b>Two-way:</b> B replies with its own signed message (mutual authentication).</li><li><b>Three-way:</b> A also returns B's nonce signed, so no clock synchronisation is needed.</li></ul>`,
    qa: [
      Q(2, 'Define X.509.', '<p>An ITU-T standard that defines the format of public-key certificates (and the associated authentication protocols) binding an identity to a public key, signed by a CA.</p>'),
      Q(5, 'Explain X.509 certificates.', '<p>Draw the certificate structure with version, serial number, signature algorithm, issuer, validity, subject, public key and CA signature; explain verification and revocation by CRL.</p>'),
      Q(8, 'Explain how a certificate is verified and revoked, and how a certificate chain works.', '<p>Verify the CA signature using the CA public key, check dates, issuer and CRL; chain up to a trusted root CA; revocation by CRL or OCSP when the key is compromised.</p>'),
    ],
  },
  {
    id: 'm5-3', mod: 'm5', title: 'Public Key Infrastructure (PKI)', pr: 'High',
    tags: 'pki public key infrastructure ca ra repository crl certificate management trust model',
    body: `
<div class="def"><b>PKI.</b> The people, hardware, software, policies and procedures needed to <b>create, manage, distribute, use, store and revoke</b> digital certificates, so that public keys can be trusted.</div>
<div data-w="diag:pki"></div>
<table><tr><th>Component</th><th>Function</th></tr>
<tr><td>End entity</td><td>User, device or server that holds a certificate</td></tr>
<tr><td>Registration Authority (RA)</td><td>Verifies the identity of the applicant</td></tr>
<tr><td>Certificate Authority (CA)</td><td>Issues and signs certificates, publishes CRLs</td></tr>
<tr><td>Repository (directory)</td><td>Stores certificates and CRLs</td></tr>
<tr><td>CRL / OCSP responder</td><td>Reports revoked certificates</td></tr>
<tr><td>Relying party</td><td>Verifies and trusts a certificate</td></tr></table>
<h2>Management functions</h2>
<p>Registration, initialisation, certification, key-pair recovery, key-pair update, revocation request, cross-certification.</p>
<h2>PKI versus X.509</h2>
<table><tr><th>PKI</th><th>X.509</th></tr><tr><td>Whole trust infrastructure</td><td>Certificate (and CRL) format standard</td></tr><tr><td>CA, RA, policies, lifecycle</td><td>Defines fields and encoding</td></tr></table>`,
    qa: [
      Q(2, 'What is PKI?', '<p>A framework of CAs, RAs, certificates, repositories, policies and procedures to issue, distribute, verify and revoke digital certificates.</p>'),
      Q(5, 'Explain PKI architecture.', '<p>Draw: user → RA (identity check) → CA (issues certificate) → repository; relying parties verify the certificate and check the CRL. List the components and management functions.</p>'),
    ],
  },
  {
    id: 'm5-4', mod: 'm5', title: 'Key distribution: symmetric keys and public keys', pr: 'Very High',
    tags: 'key distribution kdc public announcement public directory public key authority certificate session key master key hierarchy',
    body: `
<h2>Distributing symmetric keys</h2>
<p>Two parties A and B need a shared key. Options: (1) A chooses and delivers physically; (2) a third party delivers physically; (3) an old key encrypts the new key; (4) a <b>Key Distribution Center (KDC)</b> sends encrypted keys over links it already shares with both.</p>
<div data-w="diag:kdc"></div>
<ol><li>A → KDC: request for a session key to B (ID<sub>A</sub>, ID<sub>B</sub>, nonce N₁).</li><li>KDC → A: E(K<sub>A</sub>, [K<sub>s</sub> ‖ request ‖ N₁ ‖ E(K<sub>B</sub>, [K<sub>s</sub> ‖ ID<sub>A</sub>])]).</li><li>A → B: E(K<sub>B</sub>, [K<sub>s</sub> ‖ ID<sub>A</sub>]); then B and A exchange nonces under K<sub>s</sub> to confirm.</li></ol>
<p><b>Key hierarchy:</b> a long-lived <b>master key</b> (shared with the KDC) protects short-lived <b>session keys</b> used for data. Session keys limit the data exposed per key.</p>
<h2>Distributing public keys: four methods</h2>
<h3>1. Public announcement</h3>
<p>Users broadcast their public key to everyone (mail list, web page, newsgroup). <b>Features:</b> simplest, no infrastructure. <b>Weakness:</b> anyone can forge the announcement and pose as the user.</p>
<h3>2. Publicly available directory</h3>
<p>A trusted body maintains a directory of {name, public key} entries. Users register in person or securely, can change keys, and read the directory electronically. <b>Features:</b> more control than broadcast; the entries are authenticated at registration. <b>Weakness:</b> an attacker who obtains the directory's private key or tampers with the directory can impersonate users; directory is a bottleneck.</p>
<h3>3. Public key authority</h3>
<p>Like a directory with tighter control: the authority holds a database of public keys, and each user knows the authority's public key. When A wants B's key:</p>
<div data-w="diag:pkauth2"></div>
<ol><li>A → Authority: request for B's public key, timestamp T₁.</li><li>Authority → A: E(PR<sub>auth</sub>, [PU<sub>B</sub> ‖ request ‖ T₁]): signed, so A knows it is genuine and fresh.</li><li>A → B: E(PU<sub>B</sub>, [ID<sub>A</sub> ‖ N₁]).</li><li>B → Authority: request for A's key, with T₂; 5. Authority → B: E(PR<sub>auth</sub>, [PU<sub>A</sub> ‖ …]).</li><li>B → A: E(PU<sub>A</sub>, [N₁ ‖ N₂]); 7. A → B: E(PU<sub>B</sub>, N₂): mutual authentication.</li></ol>
<p><b>Weakness:</b> the authority is a bottleneck (online for every key request) and its database can be attacked.</p>
<h3>4. Public key certificates</h3>
<p>A <b>certificate authority (CA)</b> signs a certificate <b>C<sub>A</sub> = E(PR<sub>auth</sub>, [T ‖ ID<sub>A</sub> ‖ PU<sub>A</sub>])</b>. Users exchange certificates directly, with no online authority.</p>
<div data-w="diag:pkcert"></div>
<p>Requirements: anyone can read the certificate and verify the CA signature; only the CA can create certificates; anyone can check the validity period (timestamp). <b>Advantages:</b> no real-time authority access, the certificate can be sent along with a message, forgery is impossible without the CA key. This is the model used by X.509 and PKI.</p>
<table><tr><th>Method</th><th>Trust basis</th><th>Online server?</th><th>Weakness</th></tr><tr><td>Public announcement</td><td>None</td><td>No</td><td>Forgery</td></tr><tr><td>Public directory</td><td>Directory operator</td><td>Yes</td><td>Tampering, bottleneck</td></tr><tr><td>Public key authority</td><td>Authority signature</td><td>Yes, every request</td><td>Bottleneck</td></tr><tr><td>Certificates</td><td>CA signature</td><td>No</td><td>CA compromise, revocation</td></tr></table>`,
    qa: [
      Q(5, 'Explain the Key Distribution Center and key hierarchy.', '<p>Describe the KDC, master keys shared with each user, session keys generated per connection, and the three-step distribution protocol with nonces. Give why session keys are short-lived.</p>'),
      Q(6, 'Discuss the features of public announcement and public available directory of key distribution.', `<p><b>Public announcement (3).</b> Each user broadcasts the public key (e-mail, web page, newsgroup). Features: simple, no central server, no cost. Weakness: anyone can forge a broadcast and impersonate the user until detected.</p>
<p><b>Public directory (3).</b> A trusted entity keeps a directory of {name, public key}. Features: entries registered securely, users can update keys, the directory can be accessed electronically; more secure than announcement. Weakness: the directory and its private key are an attack target; every lookup needs the directory (bottleneck).</p>`),
      Q(10, 'Elucidate the public key authority and certificate in key management system with neat diagram.', `<p><b>Public key authority (5).</b> A central authority holds all public keys; users know only the authority's public key. A requests B's key; the authority returns it signed with its private key and a timestamp (so it is authentic and fresh); A then runs a nonce exchange with B (steps 3, 6, 7) after B fetched A's key (steps 4, 5).</p>
<div data-w="diag:pkauth2"></div>
<p>Drawback: online access for every key use, a bottleneck.</p>
<p><b>Public key certificate (5).</b> To remove the bottleneck, the CA issues signed certificates C<sub>A</sub> = E(PR<sub>auth</sub>, [T ‖ ID<sub>A</sub> ‖ PU<sub>A</sub>]). Users exchange certificates directly and verify them with the CA public key; the timestamp gives validity.</p>
<div data-w="diag:pkcert"></div>
<p>Requirements: readable and verifiable by all; only the CA can create; validity checkable. Used in X.509 and PKI.</p>`),
    ],
  },
  {
    id: 'm5-5', mod: 'm5', title: 'Pretty Good Privacy (PGP)', pr: 'Very High',
    tags: 'pgp e-mail security signature confidentiality compression radix-64 session key ring web of trust',
    body: `
<div class="def"><b>PGP.</b> A widely used e-mail security program (Phil Zimmermann) that provides <b>authentication, confidentiality, compression, e-mail compatibility and segmentation</b> using a hybrid of public-key and symmetric cryptography. Algorithms: RSA/DSS/ElGamal for keys and signatures, CAST-128/IDEA/3DES/AES for message encryption, SHA for hashing.</div>
<h2>Services</h2>
<ol><li><b>Authentication (digital signature):</b> sender hashes the message (SHA-1/SHA-256), signs the hash with their private key, attaches it. The receiver verifies with the sender's public key.</li><li><b>Confidentiality:</b> a one-time random <b>session key</b> encrypts the message (symmetric); the session key is encrypted with the receiver's public key (RSA) and sent with it.</li><li><b>Compression:</b> ZIP after signing, before encryption: smaller message, and the plain-text signature stays verifiable.</li><li><b>E-mail compatibility:</b> <b>Radix-64</b> converts binary to ASCII (3 bytes → 4 characters).</li><li><b>Segmentation and reassembly:</b> splits messages too long for the mail system.</li></ol>
<div data-w="diag:pgp"></div>
<h2>Sender and receiver steps</h2>
<p><b>Sender:</b> hash M → sign with PR<sub>a</sub> → concatenate signature and M → compress (Z) → encrypt with session key K<sub>s</sub> → encrypt K<sub>s</sub> with PU<sub>b</sub> → Radix-64 → send.</p>
<p><b>Receiver:</b> Radix-64 decode → decrypt K<sub>s</sub> with PR<sub>b</sub> → decrypt message with K<sub>s</sub> → decompress → verify the signature with PU<sub>a</sub>.</p>
<h2>Key rings and trust</h2>
<p>Each user has a <b>private-key ring</b> (own key pairs, protected by a passphrase) and a <b>public-key ring</b> (others' public keys with a trust level). Trust is the <b>web of trust</b>: users sign each other's keys; there is no central CA.</p>
<h2>Services at a glance</h2>
<table><tr><th>Function</th><th>Algorithm</th></tr><tr><td>Digital signature</td><td>DSS/SHA or RSA/SHA</td></tr><tr><td>Message encryption</td><td>CAST, IDEA, 3DES, AES with a one-time session key, session key with RSA or ElGamal</td></tr><tr><td>Compression</td><td>ZIP</td></tr><tr><td>E-mail compatibility</td><td>Radix-64</td></tr></table>`,
    qa: [
      Q(2, 'Give any two services provided by PGP.', '<p>Authentication (digital signature with a hash and the sender’s private key) and confidentiality (message encrypted with a one-time session key, which is itself encrypted with the receiver’s public key). Also compression, Radix-64 compatibility and segmentation.</p>'),
      Q(2, 'Define PGP.', '<p>Pretty Good Privacy: an e-mail security system giving confidentiality and authentication by combining symmetric encryption, public-key encryption, hashing and digital signatures.</p>'),
      Q(5, 'Explain PGP services with a diagram.', '<p>Draw the combined flow: hash, sign, compress, encrypt with the session key, encrypt the session key with the receiver’s public key, Radix-64; and the receiver’s reverse process. Explain each of the five services.</p>'),
      Q(16, 'Explain PGP and S/MIME.', '<p>PGP: services, flow, key rings, web of trust (10 marks). S/MIME: MIME, signed/enveloped/clear-signed/signed-and-enveloped data, X.509 certificates, CMS (6 marks). Finish with the PGP versus S/MIME table.</p>'),
    ],
  },
  {
    id: 'm5-6', mod: 'm5', title: 'S/MIME and e-mail security', pr: 'High',
    tags: 'smime mime enveloped data signed data clear signed x.509 certificate email security pgp comparison',
    body: `
<div class="def"><b>S/MIME</b> (Secure/Multipurpose Internet Mail Extensions) adds <b>signing and encryption</b> to MIME e-mail, using <b>X.509 certificates</b> and the Cryptographic Message Syntax (CMS/PKCS#7).</div>
<h2>Content types</h2>
<table><tr><th>Type</th><th>Meaning</th></tr><tr><td>EnvelopedData</td><td>Encrypted content with the content-encryption key encrypted for each recipient</td></tr><tr><td>SignedData</td><td>Content plus signature(s), base64-encoded</td></tr><tr><td>Clear-signed data</td><td>Content in the clear plus a separate signature, so non-S/MIME readers can still read it</td></tr><tr><td>Signed and enveloped data</td><td>Both, nested</td></tr></table>
<h2>Working</h2>
<p>Sign: hash the message, encrypt the hash with the sender's private key, attach the signature and certificate. Encrypt: generate a random session key, encrypt the message, encrypt the session key with the receiver's public key (from their certificate).</p>
<h2>PGP versus S/MIME</h2>
<table><tr><th>PGP</th><th>S/MIME</th></tr><tr><td>Web of trust, users sign keys</td><td>Certificates issued by CAs (X.509)</td></tr><tr><td>Individual and informal use</td><td>Corporate and commercial use, built into mail clients</td></tr><tr><td>Own formats, Radix-64</td><td>MIME types, CMS</td></tr><tr><td>Key rings</td><td>Certificate stores</td></tr></table>`,
    qa: [
      Q(2, 'What is S/MIME?', '<p>A standard for securing MIME e-mail with digital signatures and encryption using X.509 certificates.</p>'),
      Q(5, 'Differentiate PGP and S/MIME.', '<p>Use the table: trust model (web of trust vs CA certificates), format, typical use, key storage.</p>'),
    ],
  },
  {
    id: 'm5-7', mod: 'm5', title: 'IP security (IPsec): AH, ESP, modes', pr: 'Very High',
    tags: 'ipsec ah esp transport mode tunnel mode security association spi ike vpn anti replay',
    body: `
<div class="def"><b>IPsec.</b> A suite of protocols that secures communication at the <b>IP (network) layer</b>, so every upper-layer protocol is protected without changing applications. Services: <b>access control, connectionless integrity, data-origin authentication, anti-replay, confidentiality, limited traffic-flow confidentiality</b>.</div>
<div data-w="diag:ipsec"></div>
<h2>Components</h2>
<ul><li><b>Authentication Header (AH)</b>, protocol 51: integrity, authentication, anti-replay; <b>no encryption</b>.</li><li><b>Encapsulating Security Payload (ESP)</b>, protocol 50: confidentiality, plus optional integrity and authentication.</li><li><b>Security Association (SA):</b> a one-way logical connection identified by SPI + destination address + protocol (AH/ESP); two SAs are needed for two-way traffic. Parameters: algorithms, keys, lifetime, mode, sequence counter.</li><li><b>IKE</b> (Internet Key Exchange): negotiates SAs and keys.</li></ul>
<h2>AH and ESP formats</h2>
<pre>AH:  Next header | Payload length | Reserved | SPI | Sequence number | Authentication data (ICV)
ESP: SPI | Sequence number | Payload data | Padding | Pad length | Next header | Authentication data</pre>
<h2>Two modes</h2>
<div data-w="diag:ipmodes"></div>
<table><tr><th>Transport mode</th><th>Tunnel mode</th></tr><tr><td>Protects the payload (upper-layer data)</td><td>Protects the entire original IP packet</td></tr><tr><td>Original IP header stays</td><td>New outer IP header added</td></tr><tr><td>Host to host</td><td>Gateway to gateway, VPN</td></tr><tr><td>Less overhead</td><td>More overhead, hides the real addresses</td></tr></table>
<h2>AH versus ESP</h2>
<table><tr><th>AH</th><th>ESP</th></tr><tr><td>Authentication and integrity</td><td>Encryption, optional authentication and integrity</td></tr><tr><td>No confidentiality</td><td>Confidentiality</td></tr><tr><td>Covers the payload and immutable header fields</td><td>Covers the payload and ESP trailer, not the outer IP header</td></tr><tr><td>Protocol 51; breaks under NAT</td><td>Protocol 50; works through NAT-T</td></tr></table>
<p><b>Anti-replay:</b> a sequence number in each packet and a sliding window at the receiver (size 64).</p>`,
    qa: [
      Q(2, 'What is IPsec?', '<p>A set of protocols (AH, ESP, IKE) that provide confidentiality, integrity, authentication and anti-replay protection for IP packets at the network layer.</p>'),
      Q(5, 'Compare AH and ESP.', '<p>Use the table: AH gives authentication and integrity without encryption (protocol 51); ESP gives encryption with optional authentication (protocol 50).</p>'),
      Q(5, 'Differentiate transport mode and tunnel mode of IPsec.', '<p>Transport protects only the payload and is used host to host; tunnel encapsulates the whole IP packet in a new one, used between gateways for VPNs. Draw the two packet layouts.</p>'),
      Q(16, 'Explain IPsec architecture, AH and ESP.', '<p><b>Intro and services (2), architecture and SA (3), AH (3) with header fields, ESP (3) with format, modes (3) with diagrams, AH vs ESP table (1), applications (1):</b> VPN, secure branch connectivity.</p>'),
    ],
  },
  {
    id: 'm5-8', mod: 'm5', title: 'SSL and TLS', pr: 'Very High',
    tags: 'ssl tls handshake record protocol alert change cipher spec client hello server hello certificate https session key',
    body: `
<div class="def"><b>TLS</b> (Transport Layer Security, successor of <b>SSL</b>) secures communication between a client and a server over TCP: <b>confidentiality, integrity and server (optionally client) authentication</b>. HTTPS = HTTP over TLS.</div>
<div data-w="diag:tls"></div>
<h2>Protocol layers</h2>
<ul><li><b>Record protocol:</b> fragment → compress (optional) → add MAC → encrypt → add header. Carries all higher protocols.</li><li><b>Handshake protocol:</b> negotiates the version and cipher suite, authenticates, and establishes the keys.</li><li><b>Change Cipher Spec:</b> a single byte meaning "start using the new keys".</li><li><b>Alert protocol:</b> warnings and fatal errors (close_notify, bad_record_mac, certificate_expired).</li></ul>
<h2>Handshake (TLS 1.2, RSA/DH key exchange)</h2>
<ol><li><b>ClientHello:</b> version, client random, session ID, cipher suites.</li><li><b>ServerHello:</b> chosen version and cipher suite, server random. <b>Certificate</b> (X.509), <b>ServerKeyExchange</b> if needed, <b>ServerHelloDone</b>.</li><li>Client verifies the certificate chain and name, sends <b>ClientKeyExchange</b> (pre-master secret encrypted with the server's RSA public key, or its DH value).</li><li>Both compute the <b>master secret</b> from the pre-master secret and the two randoms, and derive the MAC and encryption keys.</li><li><b>ChangeCipherSpec</b> + <b>Finished</b> from the client (hash of the whole handshake), then the same from the server.</li><li>Encrypted application data flows.</li></ol>
<p><b>TLS 1.3:</b> one round trip, only ephemeral (EC)DHE key exchange (forward secrecy), only AEAD ciphers (AES-GCM, ChaCha20-Poly1305), no ChangeCipherSpec negotiation, no RSA key transport.</p>
<h2>SSL versus TLS</h2>
<table><tr><th>SSL</th><th>TLS</th></tr><tr><td>Netscape; v2 and v3, now obsolete</td><td>IETF standard; 1.2 and 1.3 current</td></tr><tr><td>Weak MAC construction, POODLE attack</td><td>HMAC, stronger PRF, alerts</td></tr><tr><td>Version number 3.0</td><td>TLS 1.0 = SSL 3.1; later versions 3.3, 3.4</td></tr><tr><td>Must not be used</td><td>Recommended</td></tr></table>`,
    qa: [
      Q(2, 'What is TLS?', '<p>Transport Layer Security, the IETF protocol that provides confidentiality, integrity and authentication for TCP connections (for example HTTPS); the successor of SSL.</p>'),
      Q(5, 'Differentiate SSL and TLS.', '<p>Use the table: origin, versions, MAC (HMAC), security, status (SSL obsolete).</p>'),
      Q(8, 'Explain the TLS handshake with a diagram.', '<p>Draw client and server with ClientHello, ServerHello, Certificate, ServerHelloDone, ClientKeyExchange, ChangeCipherSpec, Finished (both ways), then application data. Explain pre-master secret → master secret → keys.</p>'),
      Q(16, 'Explain TLS architecture and handshake process.', '<p><b>Intro (2), protocol stack with the four protocols (4), record protocol steps (3), handshake with diagram and key derivation (5), TLS 1.3 changes (1), SSL vs TLS (1).</b></p>'),
    ],
  },
];

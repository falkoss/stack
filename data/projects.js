// SPDX-License-Identifier: AGPL-3.0-or-later
// The projects and what each adds of its own. `plans` is what a project is meant to stand on later: drawn dashed, and
// not counted as used. Read on 2026-12-22 from kernoid 0.9.0, aktujo 0.5.0, plektaro (before its first release),
// spezado 0.3.0, librotenado 0.24 and birdokulo 0.3.1; all of them again on 2026-12-26: kernoid 0.10.1, aktujo 0.7.0,
// spezado 0.3.0, librotenado 0.25.0, birdokulo 0.4, verkodo 0.6.1 and plektaro's main branch. What their changelogs say
// since, on 2026-12-29: kernoid 0.12.0, aktujo 0.10.0, librotenado 0.27.1, spezado 0.4.2, plektaro 0.1.0, birdokulo 0.5.0
// and verkodo 0.7.0.
STACK.project({
  id: "kernoid", name: "kernoid", claim: "identity, mail, storage – the core", status: "pre-release 0.12", url: "https://kernoid.org", repo: "https://github.com/kernoid/kernoid",
  text: "One system for an organisation's core: an account is at the same time the mailbox, the login for every program and the owner of files. Self-hosted, in Rust.",
  how: "The other programs take logins, encrypted spaces, storage and signed events from here instead of building them again.",
  uses: ["identity", "mail", "groupware", "storage", "spaces", "blocks", "operation", "pdf"],
});
STACK.project({
  id: "aktujo", name: "aktujo", claim: "documents", status: "0.10", url: "https://aktujo.org", repo: "https://github.com/aktujo/aktujo",
  text: "The life of a document: scan, read, label, keep every version, find, share – end-to-end encrypted.",
  how: "Stands on kernoid since 0.5: every document is a stream in an encrypted space, and a kernoid is its relay. A server for many people signs them in with kernoid's identity, built in, or at another OpenID provider.",
  uses: ["documents", "identity", "oci"], plans: ["evidence", "access"],
}, [
  { title: null, bricks: [
    { id: "documents", name: "Documents", kind: "concept", text: "A document is more than a file: it has versions, a kind, fields, text that was read from it, and a history of every step.", how: "One encrypted stream per document.", uses: ["spaces", "doc-kinds", "ocr", "scan", "pdf", "sqlcipher", "fts", "approvals", "pades"], crates: ["aktujo-core", "aktujo-service"], links: [["aktujo RFC 0012", "https://github.com/aktujo/aktujo/blob/main/docs/rfc/0012-on-kernoid.md"]] },
  ] },
  { title: null, bricks: [
    { id: "doc-kinds", name: "Kinds and rules", kind: "mechanism", text: "What an invoice, a contract or a certificate looks like, and where its date stands, is data – not program code. Everyone can add kinds.", how: "aktujo suggests, a person confirms. Templates come from an open catalogue.", uses: ["json"], crates: ["aktujo-rules"], links: [["aktujo RFC 0005", "https://github.com/aktujo/aktujo/blob/main/docs/rfc/0005-pure-core.md"]] },
    { id: "ocr", name: "Text recognition", kind: "mechanism", text: "Turns the picture of a page into text, with two small neural networks: one finds the lines, one reads them.", how: "Runs on your own device; no page goes to a cloud.", specs: [["PaddleOCR", "https://github.com/PaddlePaddle/PaddleOCR"], ["ONNX", "https://onnx.ai/onnx/"]], uses: ["scan"], crates: ["aktujo-extract", "tract-onnx"], links: [["aktujo RFC 0003", "https://github.com/aktujo/aktujo/blob/main/docs/rfc/0003-recognition.md"]] },
    { id: "scan", name: "Improving scans", kind: "mechanism", text: "Finds the edges of a page in a photo, straightens it and lifts the writing from the background.", how: "Before reading, and for keeping.", crates: ["aktujo-scan"] },
    { id: "approvals", name: "Approval steps", kind: "mechanism", text: "A checks, B approves, C signs: a document walks through its stations, and every step is recorded.", how: "In aktujo's plan, not designed yet.", uses: ["signed-events", "jobs", "notify"], state: "planned" },
    { id: "pades", name: "Signing documents", kind: "format", text: "A signature in the PDF itself that the EU recognises by law. At the highest level it equals one by hand.", how: "Designed: checking first, then signing; qualified signatures only through approved providers.", specs: [["ETSI EN 319 142-1", "https://www.etsi.org/deliver/etsi_en/319100_319199/31914201/"], ["eIDAS", "https://eur-lex.europa.eu/eli/reg/2014/910"]], uses: ["pdf", "cms", "timestamps"], links: [["aktujo RFC 0010", "https://github.com/aktujo/aktujo/blob/main/docs/rfc/0010-signatures.md"]], state: "planned" },
  ] },
]);
STACK.project({
  id: "plektaro", name: "plektaro", claim: "works and approvals", status: "early 0.1", url: "https://plektaro.github.io/website/", repo: "https://github.com/plektaro/plektaro",
  text: "The shared memory of a work – code, text, data: its branches, merges and signed approvals, kept inside the work itself.",
  how: "Takes logins, signed events, storage for large files and the protocol for build runners from kernoid.",
  uses: ["forge", "oci"],
}, [
  { title: null, bricks: [
    { id: "forge", name: "Forge", kind: "concept", text: "The place where a work comes together: history, proposals, reviews, rules and automatic checks. What GitHub does, self-hosted.", how: "With issues and an import from GitHub. First released in December 2026, and hardly tried in production.", uses: ["nix", "git", "git-http", "ssh", "git-lfs", "proposals", "rules", "deployments", "ci", "oidc", "sqlite", "postgres", "forge-federation"], crates: ["kernoid-auth"] },
  ] },
  { title: null, bricks: [
    { id: "git", name: "Git", kind: "format", text: "Every state of a work, named by its hash and linked to the one before. Everyone who has a copy has the whole history.", how: "Repositories in the new SHA-256 format, too.", specs: [["Git internals", "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects"]], uses: ["sha2", "sha1", "deflate"] },
    { id: "git-http", name: "Git over HTTP", kind: "protocol", text: "How clone, fetch and push talk to a server: both sides say what they have, and only the missing part is sent.", how: "Served through the git program itself.", specs: [["Git HTTP protocol", "https://git-scm.com/docs/http-protocol"], ["Git protocol v2", "https://git-scm.com/docs/protocol-v2"]], uses: ["git", "http"] },
    { id: "git-lfs", name: "Git LFS", kind: "protocol", text: "Keeps large files outside the history and leaves only a pointer in it, so that a repository stays quick.", how: "The files lie in kernoid's content-addressed store, in a folder or in S3.", specs: [["Git LFS", "https://github.com/git-lfs/git-lfs/tree/main/docs"]], uses: ["git-http", "blob"] },
    { id: "rules", name: "Rules in the work", kind: "mechanism", text: "Who may change what, and whose approval is needed, stands signed inside the work. Anyone can check it after a clone, without trusting the server.", how: "The server enforces them at every push.", uses: ["signed-events", "checkpoints", "git"], links: [["plektaro RFC 0001", "https://github.com/plektaro/plektaro/blob/main/rfcs/0001-events-and-rules.md"]] },
    { id: "proposals", name: "Proposals and reviews", kind: "mechanism", text: "Suggest a change, discuss it line by line, approve it, merge it. The approval is signed in the reviewer's browser or terminal.", how: "The key stays on their device; in the browser the signing runs as WebAssembly.", uses: ["rules", "git", "wasm"] },
    { id: "deployments", name: "Signed deployments", kind: "mechanism", text: "Something goes into production only after the named people have signed for exactly this version.", how: "Approvals are signed in the browser, and a job gets its secrets only after them.", uses: ["rules", "ci"], links: [["plektaro RFC 0001", "https://github.com/plektaro/plektaro/blob/main/rfcs/0001-events-and-rules.md"]] },
    { id: "ci", name: "Automatic checks", kind: "mechanism", text: "Every push starts jobs: build, test, publish. What runs is written in the work itself.", how: "For pushes and pull requests, on runners of your own, with logs and caches. The queue is kernoid's.", uses: ["runners", "toml", "git", "xchacha"], crates: ["kernoid-runner"] },
    { id: "forge-federation", name: "Federation", kind: "protocol", text: "Working on something that lives on another server, with your own account – as mail has always worked.", how: "An aim of plektaro, not designed yet.", uses: ["signed-events", "http"], state: "planned" },
  ] },
]);
STACK.project({
  id: "spezado", name: "spezado", claim: "accounting", status: "preview 0.4", url: "https://spezado.app", repo: "https://github.com/spezado/spezado",
  text: "Accounting for everyone, from private finances to companies: local first, offline, synchronised end-to-end encrypted.",
  how: "Its data follows librotenado. Since 0.4 it stands on kernoid for encrypted spaces, their relay and storage, and reads receipts with aktujo.",
  uses: ["books", "spaces", "oidc", "desktop", "oci"],
}, [
  { title: null, bricks: [
    { id: "books", name: "Bookkeeping", kind: "concept", text: "From the bank statement to the tax return: import, book, match, invoice, report, close the year.", how: "The first program that speaks librotenado.", uses: ["accounting-model", "law-modules", "bank-import", "receipts", "invoicing", "filings", "books-sync", "sqlcipher"], crates: ["spezado"] },
  ] },
  { title: null, bricks: [
    { id: "bank-import", name: "Bank statements", kind: "mechanism", text: "Reads what the bank delivers and proposes the booking for each entry, learning from earlier ones.", how: "From files so far.", uses: ["camt", "mt940", "fints"], state: "partial" },
    { id: "receipts", name: "Reading receipts", kind: "mechanism", text: "A photo or a PDF of a receipt becomes a proposed booking: who issued it, when, how much, and the tax in it.", how: "With aktujo's text recognition, on the device. A person checks each proposal.", uses: ["ocr", "doc-kinds", "pdf"], crates: ["aktujo-service"] },
    { id: "fints", name: "FinTS", kind: "protocol", text: "The interface of German banks for account statements and transfers, straight from a program.", how: "A placeholder: the registration is open to falkOSS only once it is founded.", specs: [["FinTS", "https://www.fints.org/de/spezifikation"]], uses: ["http"], state: "planned" },
    { id: "invoicing", name: "Writing invoices", kind: "mechanism", text: "Invoices that people can read and machines can process, numbered without gaps.", how: "As XRechnung, or as a PDF with the data inside.", uses: ["xrechnung", "zugferd", "pdf"], crates: ["krilla"] },
    { id: "law-modules", name: "Law as modules", kind: "mechanism", text: "What a country's law demands is a module: accounts, tax codes, reports, deadlines, each with the time it applied.", how: "Germany first, with payroll and the taxes on profit. The mappings have not been reviewed by tax advisers yet.", uses: ["reports"], links: [["spezado design", "https://github.com/spezado/spezado/blob/main/docs/spec.md"]] },
    { id: "filings", name: "Filing with authorities", kind: "protocol", text: "Tax returns go to the authority through an adapter: a small service of its own for each country.", how: "The interface works; the adapter for the German ELSTER is still missing.", uses: ["reports", "http", "json", "elster"], links: [["librotenado 0007", "https://github.com/librotenado/librotenado/blob/main/spec/0007-filings.md"]], state: "partial" },
    { id: "elster", name: "ELSTER", kind: "protocol", text: "The electronic gate of the German tax offices. Software must use a library of the tax administration (ERiC) to pass through it.", how: "Waits for falkOSS to be founded; ERiC itself is not free software and stays outside.", specs: [["ELSTER for developers", "https://www.elster.de/elsterweb/infoseite/entwickler"]], uses: ["xml", "http"], state: "planned" },
    { id: "books-sync", name: "Sync of books", kind: "mechanism", text: "Laptop, phone and tax adviser share the same books. The relay in between sees only sealed envelopes.", how: "Each set of books is one of kernoid's encrypted spaces, carried by kernoid's relay.", uses: ["spaces", "relay"], crates: ["kernoid-spaces", "kernoid-relay"], links: [["synchronisation", "https://spezado.dev/sync.html"], ["librotenado 0006", "https://github.com/librotenado/librotenado/blob/main/spec/0006-encryption.md"]] },
  ] },
]);
STACK.project({
  id: "librotenado", name: "librotenado", claim: "a protocol for accounting data", status: "draft 0.27", url: "https://librotenado.org", repo: "https://github.com/librotenado/librotenado",
  text: "One model for bookings, receipts, invoices, reports and filings in Europe, into which existing formats translate and back. Anyone may implement it.",
  how: "A specification of its own and a library under MIT. Events, clocks and canonical JSON are kernoid's small base library; how books are encrypted and carried is left to whoever uses it.",
  uses: ["accounting-model"],
}, [
  { title: null, bricks: [
    { id: "accounting-model", name: "Accounting model", kind: "concept", text: "What books are, independent of country and program: accounts, bookings, documents, parties, reports.", how: "A specification with a reference library in Rust.", uses: ["double-entry", "books-events", "en16931", "camt", "mt940", "reports", "audit-export"], crates: ["librotenado"], links: [["librotenado spec", "https://github.com/librotenado/librotenado/tree/main/spec"]] },
  ] },
  { title: "Books", bricks: [
    { id: "double-entry", name: "Double entry", kind: "mechanism", text: "Every amount is booked twice, where it comes from and where it goes. The sum is always zero – a check that has worked for over 500 years.", how: "On a harmonised chart of accounts; national ones such as SKR 03 are translations.", links: [["librotenado 0004", "https://github.com/librotenado/librotenado/blob/main/spec/0004-chart-of-accounts.md"]], crates: ["librotenado"] },
    { id: "books-events", name: "Books as events", kind: "mechanism", text: "Nothing is overwritten: a mistake is corrected by a further booking. That is what the law asks of proper books, and it makes merging easy.", how: "A chain of hashes per device.", uses: ["event-sourcing", "jcs", "sha2", "hlc", "uuid"], links: [["librotenado 0002", "https://github.com/librotenado/librotenado/blob/main/spec/0002-events.md"]], crates: ["librotenado"] },
  ] },
  { title: "Invoices", bricks: [
    { id: "en16931", name: "EN 16931", kind: "format", text: "The European norm for what an electronic invoice contains, from the seller to the tax per line. Public bodies must accept it.", how: "Read and written.", specs: [["EN 16931", "https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/Obtaining+a+copy+of+the+European+standard+on+eInvoicing"]], uses: ["ubl", "cii"], crates: ["librotenado"], links: [["librotenado 0005", "https://github.com/librotenado/librotenado/blob/main/spec/0005-documents.md"]] },
    { id: "ubl", name: "UBL", kind: "format", text: "One of the two XML forms in which an EN 16931 invoice may be written. The Peppol network uses it.", specs: [["OASIS UBL 2.1", "https://docs.oasis-open.org/ubl/UBL-2.1.html"]], uses: ["xml"], crates: ["librotenado"] },
    { id: "cii", name: "CII", kind: "format", text: "The other permitted XML form, from the United Nations.", specs: [["UN/CEFACT", "https://unece.org/trade/uncefact/xml-schemas"]], uses: ["xml"], crates: ["librotenado"] },
    { id: "xrechnung", name: "XRechnung", kind: "format", text: "The German edition of EN 16931, with extra rules for invoices to public bodies.", how: "Written, and checked against the most important rules.", specs: [["XRechnung (KoSIT)", "https://xeinkauf.de/xrechnung/"]], uses: ["en16931"], crates: ["librotenado"] },
    { id: "zugferd", name: "ZUGFeRD", kind: "format", text: "A PDF with the invoice data attached inside: people see a page, programs read the XML. Called Factur-X in France.", specs: [["FeRD", "https://www.ferd-net.de/"]], uses: ["en16931", "pdf"], crates: ["librotenado"] },
  ] },
  { title: "Bank and authorities", bricks: [
    { id: "camt", name: "camt.053", kind: "format", text: "The bank statement in the worldwide language of banks, ISO 20022.", specs: [["ISO 20022", "https://www.iso20022.org/iso-20022-message-definitions"]], uses: ["xml"], crates: ["librotenado"] },
    { id: "mt940", name: "MT940", kind: "format", text: "Its predecessor from the SWIFT network: terse lines, still offered by many banks.", specs: [["SWIFT standards", "https://www.swift.com/standards"]], crates: ["librotenado"] },
    { id: "reports", name: "Reports", kind: "format", text: "Balance sheet, profit and loss, VAT return: which account counts in which line stands in tables, with the years they apply to.", how: "The German forms of 2026.", uses: ["double-entry", "json", "xbrl"], crates: ["librotenado"], links: [["librotenado 0009", "https://github.com/librotenado/librotenado/blob/main/spec/0009-reports.md"]], state: "partial" },
    { id: "xbrl", name: "XBRL", kind: "format", text: "Annual accounts for machines: each figure carries its meaning from an official dictionary. German companies file their E-Bilanz this way.", how: "The figures are derived; writing the file is open.", specs: [["XBRL 2.1", "https://specifications.xbrl.org/"]], uses: ["xml"], links: [["librotenado 0009", "https://github.com/librotenado/librotenado/blob/main/spec/0009-reports.md"]], state: "planned" },
    { id: "audit-export", name: "Audit export", kind: "format", text: "Hands the tax auditor all books in a form their software can read.", how: "After the German GoBD.", uses: ["books-events", "xml"], crates: ["librotenado"], links: [["librotenado 0010", "https://github.com/librotenado/librotenado/blob/main/spec/0010-audit.md"]] },
  ] },
]);
STACK.project({
  id: "birdokulo", name: "birdokulo", claim: "addresses and maps", status: "early 0.5", url: "https://birdokulo.org", repo: "https://github.com/birdokulo/birdokulo",
  text: "Finds addresses and draws maps on your own server, from official data and OpenStreetMap. No address goes to a third party.",
  how: "Needs no kernoid: public data, one program and one file, no accounts and no database. Small libraries of kernoid's kit are in it.",
  uses: ["geocoding", "map", "oci"],
}, [
  { title: null, bricks: [
    { id: "geocoding", name: "Geocoding", kind: "concept", text: "From an address to a point on the earth, and back. Behind every “find near me” and every delivery.", how: "All of Germany on a small server. Says of any point which municipality, county or protected area it lies in, too.", uses: ["geo-index", "address-data", "osm", "crs", "geojson"], crates: ["birdokulo"], links: [["birdokulo spec", "https://github.com/birdokulo/birdokulo/blob/main/docs/spec.md"]] },
    { id: "map", name: "Map", kind: "concept", text: "A map of our own, drawn on your graphics card, with buildings in 3D and terrain. No tile server of a third party.", how: "The same engine in the browser and in apps.", uses: ["tiles", "gpu", "osm", "citygml", "terrain", "gis-layers"], crates: ["birdokulo-map"], links: [["birdokulo map", "https://github.com/birdokulo/birdokulo/blob/main/docs/map.md"]] },
  ] },
  { title: "Finding", bricks: [
    { id: "geo-index", name: "Index of names", kind: "mechanism", text: "Holds over a million street names so compactly that a search – with typing errors – takes milliseconds.", how: "Finite state transducers and Levenshtein automata.", specs: [["Index 1,600,000,000 Keys", "https://burntsushi.net/transducers/"]], crates: ["fst"] },
    { id: "geojson", name: "GeoJSON", kind: "format", text: "Points, lines and areas as JSON. Nearly every map program reads it.", how: "One of the answer forms, so that clients of Photon and Nominatim keep working.", specs: ["RFC 7946"], uses: ["json", "crs"] },
  ] },
  { title: "Data", bricks: [
    { id: "address-data", name: "Official addresses", kind: "format", text: "The house coordinates of the German states: every house number measured by the surveying office.", how: "Kept apart from other sources, each with its licence.", links: [["birdokulo sources", "https://github.com/birdokulo/birdokulo/blob/main/docs/spec.md#71-sources"]], uses: ["crs"], crates: ["birdokulo-sources"] },
    { id: "osm", name: "OpenStreetMap", kind: "format", text: "The free map of the world, drawn by volunteers: points, lines and relations with tags.", how: "Read from its compact PBF files.", specs: [["OSM PBF", "https://wiki.openstreetmap.org/wiki/PBF_Format"]], uses: ["protobuf", "deflate"], crates: ["birdokulo-sources"] },
    { id: "citygml", name: "CityGML", kind: "format", text: "Models of whole cities: every building with walls and roof shape, published by the surveying offices.", how: "For the 3D buildings.", specs: [["OGC CityGML", "https://www.ogc.org/standards/citygml/"]], uses: ["xml", "crs"], crates: ["birdokulo-map-prep"] },
    { id: "terrain", name: "Terrain model", kind: "format", text: "The height of the ground on a regular grid, stored as an image whose pixels are metres.", specs: [["OGC GeoTIFF", "https://www.ogc.org/standards/geotiff/"]], uses: ["crs"], crates: ["birdokulo-map-prep"] },
    { id: "crs", name: "Coordinates", kind: "mechanism", text: "The earth is round, maps are flat. Each country measures in a system of its own, and they have to be converted exactly.", how: "From UTM to the WGS 84 of GPS, and to Web Mercator for the screen.", specs: [["EPSG 25833", "https://epsg.io/25833"], ["EPSG 4326", "https://epsg.io/4326"]], crates: ["birdokulo-sources"] },
  ] },
  { title: "Drawing", bricks: [
    { id: "tiles", name: "Map tiles", kind: "format", text: "The world cut into squares for each zoom level, so that only what is visible gets loaded.", how: "A format of our own, already in the shape the graphics card wants.", uses: ["deflate", "crs", "http"], crates: ["birdokulo-map-format"], links: [["birdokulo map", "https://github.com/birdokulo/birdokulo/blob/main/docs/map.md"]] },
    { id: "gis-layers", name: "Layers", kind: "mechanism", text: "Lays anything over the map – land values, parcels, power lines – each layer with its source and licence.", how: "The direction for later; utility lines exist as a first one.", uses: ["tiles"], links: [["birdokulo spec 12", "https://github.com/birdokulo/birdokulo/blob/main/docs/spec.md#12-later-a-gis"]], state: "partial" },
    { id: "gpu", name: "WebGPU", kind: "engine", text: "The modern way to the graphics card, the same in browsers and native programs.", how: "On Metal, Vulkan and DirectX, too; WebGL 2 where WebGPU is missing.", specs: [["W3C WebGPU", "https://www.w3.org/TR/webgpu/"]], crates: ["wgpu"] },
  ] },
]);

STACK.project({
  id: "verkodo", name: "verkodo", claim: "knowledge, checked by machine", status: "early 0.7", url: "https://verkodo.org", repo: "https://github.com/verkodo/verkodo",
  text: "Mathematics and law written formally instead of as prose. A machine checks that it holds, and readable pages are generated from it.",
  how: "Needs no kernoid: knowledge lives in plain files, one program checks and publishes them. No accounts, no database. Small libraries of kernoid's kit are in it.",
  uses: ["formal-knowledge"],
}, [
  { title: null, bricks: [
    { id: "formal-knowledge", name: "Formal knowledge", kind: "concept", text: "A theorem or a paragraph of law, written so exactly that a computer can check it, calculate with it and explain every word in it.", how: "The knowledge itself grows in sciaro: analysis and German tax law first.", uses: ["vk-lang", "bridges", "norms", "lean", "explained-text", "typst", "lsp", "sciaro"], crates: ["verkodo"], links: [["verkodo whitepaper", "https://github.com/verkodo/whitepaper"]] },
  ] },
  { title: "Writing", bricks: [
    { id: "vk-lang", name: "The .vk language", kind: "format", text: "Text files that say what is defined, claimed and proved, with labels in any language. Every name points to the place it comes from.", how: "One language for mathematics and law; still a draft.", uses: ["utf8"], crates: ["verkodo-syntax", "verkodo-core"], links: [["the language", "https://verkodo.dev/language.html"]] },
    { id: "bridges", name: "Definitions and bridges", kind: "mechanism", text: "The same idea is often defined in several ways. A bridge is the proof that two definitions mean the same.", how: "A bridge without a proof is shown as open, never assumed.", uses: ["vk-lang", "lean"], crates: ["verkodo-core"] },
    { id: "norms", name: "Law as functions", kind: "mechanism", text: "A provision becomes a function: the facts go in, the result comes out, such as the income tax. Each version of a law has its dates.", how: "Obligations, permissions and judgements can be written, too. Not legal or tax advice.", uses: ["vk-lang", "lean"], crates: ["verkodo-core"], links: [["law in the language", "https://verkodo.dev/language.html#law"]], state: "partial" },
    { id: "sciaro", name: "sciaro", kind: "mechanism", text: "A library of formal knowledge, sourced and checked: calculus, value added tax, wage tax, public holidays. Free for everyone to build on.", how: "At its beginning. Results are compared with official tables.", uses: ["vk-lang", "bridges", "norms"], links: [["sciaro.verkodo.org", "https://sciaro.verkodo.org/"], ["source", "https://github.com/verkodo/sciaro"]], state: "partial" },
  ] },
  { title: "Checking and reading", bricks: [
    { id: "lean", name: "Lean 4", kind: "engine", text: "A proof assistant: a small core checks each step of a proof, so that nobody has to trust the author. Its library Mathlib holds much of known mathematics.", how: "verkodo writes Lean files and brings the verdict back to the line it belongs to.", specs: [["Lean", "https://lean-lang.org/doc/reference/latest/"], ["Mathlib", "https://leanprover-community.github.io/mathlib4_docs/"]], crates: ["verkodo-lean"] },
    { id: "explained-text", name: "Text that explains itself", kind: "mechanism", text: "Pages generated from the formal source. Point at a word and see its definition, then the words in that, down to the foundations.", how: "The links come from the formalisation; nobody sets them by hand.", uses: ["vk-lang", "html"], crates: ["verkodo-render"] },
    { id: "typst", name: "Typst", kind: "engine", text: "Turns text with formulas into printed pages. A modern successor to LaTeX.", how: "A path through the knowledge becomes a PDF this way.", specs: [["Typst", "https://typst.app/docs/"]], uses: ["pdf"] },
    { id: "lsp", name: "LSP", kind: "protocol", text: "Lets any code editor ask a language for errors, explanations and the place of a definition. One server instead of a plug-in for each editor.", how: "verkodo's language server also shows Lean's verdict.", specs: [["Language Server Protocol", "https://microsoft.github.io/language-server-protocol/"]], uses: ["json"], crates: ["verkodo-lsp"] },
  ] },
]);
// Read on 2026-12-26 from uflosc's main branch and from its whitepaper 0.7; its first release, 0.1.0, on 2026-12-29.
STACK.project({
  id: "uflosc", name: "uflosc", claim: "your own and rented computers", status: "early 0.1", url: "https://uflosc.org", repo: "https://github.com/uflosc/uflosc",
  text: "One way to run every machine and every cloud: your own computers, rented servers and accounts at cloud providers under one interface.",
  how: "Takes its login, its journal and its signatures from kernoid. It plans machines and networks and runs them, on a host with omaflake or as the hypervisor of a bare machine. At its beginning, and tried on few machines so far.",
  uses: ["machines", "oci"],
}, [
  { title: null, bricks: [
    { id: "machines", name: "Machines and clouds", kind: "concept", text: "Computers, networks and disks as one cloud, wherever they stand: under the desk, in a rack or at a provider.", how: "A designer in the browser, a command line and an API change the same description. For machines whose users trust each other; renting to strangers needs an independent review first.", uses: ["cloud-journal", "machine-agent", "vms", "private-net", "hypervisor", "cloud-adapters", "cloud-moves", "uflosc-protocol", "oidc"], crates: ["kernoid-auth"], links: [["uflosc whitepaper", "https://github.com/uflosc/whitepaper"], ["concept", "https://uflosc.dev/concept.html"]], state: "partial" },
  ] },
  { title: "Describing", bricks: [
    { id: "cloud-journal", name: "Description and journal", kind: "mechanism", text: "What should run is written down, not clicked together. Every change is one signed entry, so it stays clear who changed what and when.", how: "On kernoid's signed events, in one file and without a database.", uses: ["signed-events", "json"], crates: ["kernoid-core", "kernoid-crypt"], links: [["the server", "https://uflosc.dev/server.html"]] },
    { id: "machine-agent", name: "Agent", kind: "mechanism", text: "A small program that makes a machine known to its cloud and applies its settings. It asks and never listens, so a machine at home needs no open port.", how: "Both sides sign every message. It only knows a fixed list of tasks: setting SSH keys, and linking a machine into its networks.", uses: ["hybrid-sig", "http", "ssh"], crates: ["kernoid-crypt"], links: [["the agent", "https://uflosc.dev/agent.html"]], state: "partial" },
  ] },
  { title: "Running", bricks: [
    { id: "vms", name: "Virtual machines", kind: "mechanism", text: "Many computers inside one: each with its own system, separate from the others, started and stopped in moments.", how: "Planned in the designer or as a text, then made, started and stopped by an agent on the host – with omaflake, or with QEMU on uflosc's hypervisor. Moving them is still missing.", uses: ["disposable-vms", "machine-agent", "qemu"], links: [["the agent on a host", "https://uflosc.dev/host.html"]], state: "partial" },
    { id: "private-net", name: "Private network", kind: "protocol", text: "Connects machines in different places as if they stood in one room, encrypted from one to the other.", how: "On WireGuard, with rules for who may reach whom. A gateway gives machines web addresses with certificates and answers for them in DNS. Across hosts it is tested in virtual machines only.", specs: [["WireGuard", "https://www.wireguard.com/papers/wireguard.pdf"]], uses: ["udp", "x25519", "hkdf"], links: [["hosts and a gateway", "https://uflosc.dev/hypervisor.html#several-hosts-and-a-gateway"]], state: "partial" },
    { id: "hypervisor", name: "Hypervisor", kind: "engine", text: "uflosc as the system of a bare machine: install it, and one server is a cloud.", how: "NixOS with KVM and QEMU, installed from a stick, updated and set back. Runs on one real machine with x86-64; on ARM64 and RISC-V in emulated computers only.", uses: ["vms", "kvm", "qemu", "nix"], links: [["the hypervisor", "https://uflosc.dev/hypervisor.html"]], state: "partial" },
  ] },
  { title: "Connecting", bricks: [
    { id: "cloud-adapters", name: "Adapters", kind: "mechanism", text: "Translate between uflosc and the interface of another cloud, so that rented machines stand next to your own. Anyone can write one.", how: "Planned, with IONOS first; one for the European interface SECA is meant to follow. Each runs apart and gets only its own provider's key.", specs: [["SECA", "https://github.com/eu-sovereign-cloud/spec"]], uses: ["uflosc-protocol", "http"], state: "planned" },
    { id: "cloud-moves", name: "Moving between clouds", kind: "mechanism", text: "Takes an environment to another provider or home: first a plan that says what moves and what does not, then the copy, a check and the switch.", how: "Planned. The old environment stays until someone confirms the new one.", specs: [["Data Act", "https://eur-lex.europa.eu/eli/reg/2023/2854/oj"]], uses: ["cloud-journal", "uflosc-protocol", "dns"], state: "planned" },
    { id: "uflosc-protocol", name: "uflosc protocol", kind: "protocol", text: "An open standard for what every cloud has: machines, images, disks, networks, firewall rules. A public test decides what may call itself compatible.", how: "Planned. A provider that speaks it needs no adapter.", uses: ["json", "http"], links: [["whitepaper, section 3.6", "https://github.com/uflosc/whitepaper/blob/main/whitepaper.md#36-an-open-protocol"]], state: "planned" },
  ] },
]);
// Read on 2026-12-23 from omaflake 0.9.7, and what its changelog says since, up to 0.10.1, on 2026-12-29.
STACK.project({
  id: "omaflake", name: "omaflake", claim: "disposable virtual machines", status: "alpha 0.10", url: "https://omaflake.app", repo: "https://github.com/omaflake/omaflake",
  text: "Clean NixOS and macOS machines on a Mac or a Linux computer, one click away – and thrown away just as easily.",
  how: "For one person's computer; it needs no kernoid, but small libraries of kernoid's kit are in it. uflosc can run its machines through it. The apps are native, SwiftUI on the Mac and Rust on Linux.",
  uses: ["disposable-vms", "desktop"],
}, [
  { title: null, bricks: [
    { id: "disposable-vms", name: "Disposable machines", kind: "concept", text: "A computer inside the computer, for trying, working or testing. Reset throws away what happened in it and starts over from the image.", how: "NixOS on Linux, NixOS and macOS on a Mac. A module from the catalog brings uflosc's agent into these machines.", uses: ["vm-recipes", "vm-images", "qemu", "apple-vz", "guest-agent", "json-rpc", "ssh"], crates: ["omaflake", "omaflake-vm"], links: [["omaflake.dev", "https://omaflake.dev"], ["design", "https://omaflake.dev/spec/"]] },
  ] },
  { title: "Describing", bricks: [
    { id: "vm-recipes", name: "Recipes", kind: "mechanism", text: "A short text says what is in a machine: the system, the programs, how it looks. The same recipe gives the same machine everywhere.", how: "Built with Nix; on a Mac's guests through nix-darwin. An open catalog collects them, and anyone can run one of their own.", uses: ["nix", "toml"], links: [["writing recipes", "https://omaflake.dev/recipes/"], ["catalog", "https://github.com/omaflake/catalog"]] },
    { id: "vm-images", name: "Disk images", kind: "format", text: "A whole disk in one file. The image itself never changes; each machine only writes down what differs from it.", how: "qcow2 for NixOS; for macOS a clone made by the Mac's file system.", specs: [["qcow2", "https://www.qemu.org/docs/master/interop/qcow2.html"]] },
  ] },
  { title: "Running", bricks: [
    { id: "apple-vz", name: "Apple Virtualization", kind: "engine", text: "Apple’s own framework for virtual machines on a Mac – the one that macOS itself can run in.", how: "Runs the macOS machines, at most two at a time: Apple's limit.", specs: [["Apple", "https://developer.apple.com/documentation/virtualization"]], uses: ["virtio", "vm-images"], links: [["macOS guests", "https://omaflake.dev/macos-base/"]] },
  ] },
  { title: "Connecting", bricks: [
    { id: "json-rpc", name: "JSON-RPC", kind: "protocol", text: "Calls a function in another program: a name and its arguments go over as JSON, the result comes back the same way.", how: "How the apps, the terminal and scripts reach omaflake's core, on this computer only.", specs: [["JSON-RPC 2.0", "https://www.jsonrpc.org/specification"]], uses: ["json"], crates: ["omaflake-client"], links: [["core API", "https://omaflake.dev/api/"]] },
    { id: "guest-agent", name: "Guest agent", kind: "mechanism", text: "A helper inside the machine: says when it is ready and carries the clipboard and the camera across.", how: "The camera is on only while an app in the machine uses it.", uses: ["virtio"] },
  ] },
]);
// Read on 2026-12-30 from konversacio's whitepaper 0.1 and design notes. No software yet: every brick is planned.
STACK.project({
  id: "konversacio", name: "konversacio", claim: "one address for every conversation", status: "concept", url: "https://konversacio.github.io/website/", repo: "https://github.com/konversacio/konversacio",
  text: "Messages as independent as mail: one address, a server of your choice and the app you like – a common core above the protocols there are.",
  how: "First of all an open specification that anybody may implement. The server and the apps that falkOSS builds for it are to stand on kernoid. There is nothing to install yet.",
  uses: ["conversations"],
}, [
  { title: null, bricks: [
    { id: "conversations", name: "Conversations", kind: "concept", text: "Writing and talking with anyone, whatever app or server they use, and always seeing what the way in use protects.", how: "Planned. No room falls back to a weaker way in silence.", uses: ["contact-card", "room-kinds", "message-adapters", "voice-stage"], links: [["whitepaper", "https://github.com/konversacio/whitepaper"], ["design notes", "https://github.com/konversacio/konversacio/blob/main/docs/design.md"]], state: "planned" },
  ] },
  { title: "Finding each other", bricks: [
    { id: "contact-card", name: "Contact card", kind: "format", text: "A signed list of the ways to reach a person, behind an address such as name@domain. In public it shows only what the person releases.", how: "Planned. It also lets a person move to another provider: the old key signs the new address.", links: [["moving", "https://github.com/konversacio/konversacio/blob/main/docs/design.md#moving"]], state: "planned" },
  ] },
  { title: "Talking", bricks: [
    { id: "room-kinds", name: "Kinds of rooms", kind: "mechanism", text: "Private, team or public: the kind decides about encryption, history and what the server knows. A letter reaches whoever has only mail.", how: "Planned. That a server does not know the members of a private room is an aim; it needs an independent review first.", links: [["private rooms", "https://github.com/konversacio/konversacio/blob/main/docs/design.md#private-rooms"]], state: "planned" },
    { id: "voice-stage", name: "Voice and stage", kind: "mechanism", text: "A call between two, a voice channel that stays open, or a stage with a few speakers and many listeners.", how: "Planned, with open standards: a media server passes on sound and picture without being able to decrypt them.", specs: ["RFC 9605"], uses: ["room-kinds"], links: [["voice and stage", "https://github.com/konversacio/konversacio/blob/main/docs/design.md#voice-and-stage"]], state: "planned" },
  ] },
  { title: "Connecting", bricks: [
    { id: "message-adapters", name: "Adapters", kind: "mechanism", text: "Translate rooms and messages into a protocol that exists, so that nobody has to give up what they have.", how: "Planned for kernoid's encrypted spaces, mail, Matrix and MIMI. The app speaks them itself, so no server has to decrypt.", specs: [["Matrix", "https://spec.matrix.org/latest/"], "draft-ietf-mimi-protocol"], uses: ["spaces", "mail"], state: "planned" },
  ] },
]);
// Read on 2026-12-30 from neforgeso's main branch, before its first release.
STACK.project({
  id: "neforgeso", name: "neforgeso", claim: "the library that does not forget", status: "in development", url: "https://neforgeso.github.io/website/", repo: "https://github.com/neforgeso/neforgeso",
  text: "An open library kept by volunteers all over the world, so that no single state, company or operator can switch it off.",
  how: "Takes hashes, signatures, storage and the ZIP and XML readers from kernoid's libraries, but needs no kernoid server. A first program works on one device and a stick; there is no network and no release yet.",
  uses: ["shared-library"],
}, [
  { title: null, bricks: [
    { id: "shared-library", name: "Shared library", kind: "concept", text: "Books and documents that many keep together. The question that counts: can the library be rebuilt from what is left?", how: "Today one device keeps a catalogue with its works, copies it to a stick and repairs it from there. The network is missing.", uses: ["named-works", "catalogues", "epub-profile", "pledges", "witness-log"], links: [["design", "https://github.com/neforgeso/neforgeso/blob/main/docs/design.md"], ["roadmap", "https://github.com/neforgeso/neforgeso/blob/main/docs/roadmap.md"]], state: "partial" },
  ] },
  { title: "Keeping", bricks: [
    { id: "named-works", name: "Works by fingerprint", kind: "format", text: "A work is a package that never changes, named by its own hash. So every copy can be checked, wherever it comes from.", how: "A manifest lists the files; a tree of hashes finds the damaged part of a large one.", uses: ["blob", "merkle", "sha2", "jcs"], links: [["the protocol, works", "https://github.com/neforgeso/neforgeso/blob/main/docs/protocol.md#3-works"]] },
    { id: "epub-profile", name: "Strict EPUB", kind: "format", text: "Books in the open e-book format, in a strict form: nothing in them runs, and nothing is loaded from elsewhere.", how: "Every book is checked before it is taken in.", specs: [["EPUB 3.3", "https://www.w3.org/TR/epub-33/"]], uses: ["zip", "xml"], links: [["the profile", "https://github.com/neforgeso/neforgeso/blob/main/docs/epub.md"]] },
  ] },
  { title: "Choosing and trusting", bricks: [
    { id: "catalogues", name: "Signed catalogues", kind: "format", text: "Libraries and groups choose and describe works in lists of their own. Readers decide whom they trust.", how: "The whole list is signed, not every entry, with kernoid's signed events.", uses: ["signed-events", "hybrid-sig", "jcs"], links: [["the protocol, lists", "https://github.com/neforgeso/neforgeso/blob/main/docs/protocol.md#4-lists-and-states"]] },
    { id: "pledges", name: "Pledges", kind: "protocol", text: "A node promises to keep a shelf of works. Others check it, and replace copies that are lost.", how: "Written as a draft, not built. At least five copies of every text, in several countries.", uses: ["named-works", "catalogues"], links: [["the protocol", "https://github.com/neforgeso/neforgeso/blob/main/docs/protocol.md"]], state: "planned" },
    { id: "witness-log", name: "Log with witnesses", kind: "mechanism", text: "A public list to which entries can only be added, for the few things that need an order. Independent witnesses see to it that everyone sees the same.", how: "Written as a draft, not built. Seven witnesses, of whom five have to sign. No coin, no mining.", uses: ["merkle", "signed-events"], state: "planned" },
  ] },
]);
// Built with the bricks, not one of them: `adopter` puts it in the row above the map. Read on 2026-12-29 from notenwart 0.2.0.
STACK.project({
  id: "notenwart", name: "notenwart", claim: "sheet music for music schools and ensembles", status: "early 0.2", url: "https://notenwart.app", repo: "https://github.com/notenwart/notenwart", adopter: true,
  text: "Every player sees exactly the parts they need, on phone, tablet or music stand, online and offline. Scores are uploaded as PDF and split into parts.",
  how: "A program for its users, not a brick of the cloud – and the first that stands on it: since 0.2, accounts and sign-in are kernoid's and the documents are aktujo's.",
  uses: ["documents", "identity", "pdf", "postgres", "oci"],
});

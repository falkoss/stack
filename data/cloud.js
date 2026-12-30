// SPDX-License-Identifier: AGPL-3.0-or-later
// What an open cloud for organisations needs, and how far the bricks above cover it. We take on every need ourselves by
// the end of 2027, except video meetings, the office editor and an AI assistant: there `with` names
// free software of others, and `open` marks a need that it covers alone. It must fit our principles – a free licence and
// everything included; where a paid edition exists, the note says so. `until` says what helps until a planned need is
// built (its software, if any, in `with`, too); `none` means that nothing is chosen yet.
STACK.cloud([
  { area: "People and access", needs: [
    { need: "One login for everything", by: ["identity", "oidc", "passkeys"], state: "built" },
    { need: "Join the organisation's directory", by: ["saml", "scim", "ldap"], state: "built" },
    { need: "EU identity wallet", by: ["credentials"], state: "partial", note: "not yet tested with real state wallets" },
    { need: "Fine-grained rights", by: ["access"], state: "partial", note: "built, no program uses it yet" },
  ] },
  { area: "Working together", needs: [
    { need: "Email", by: ["mail"], state: "built" },
    { need: "Calendars and contacts", by: ["groupware"], state: "built" },
    { need: "Tasks", by: ["tasks"], state: "built" },
    { need: "Project management", by: [], state: "planned", note: "a project of our own", until: "issues in plektaro, tasks in kernoid" },
    { need: "Files", by: ["storage"], state: "built" },
    { need: "Video meetings", by: ["modules"], with: [["Jitsi Meet", "https://jitsi.org/"]], state: "built", note: "kernoid connects it" },
    { need: "Editing office documents together", by: ["office"], with: [["Euro-Office", "https://github.com/Euro-Office/DocumentServer"], ["BetterOffice", "https://github.com/openooxml/betteroffice"]], state: "planned", note: "kernoid connects an editor of others, such as Euro-Office; a better one may establish itself, such as BetterOffice in Rust – if none does, we plan our own for 2028" },
    { need: "Chat", by: ["conversations"], with: [["Matrix", "https://matrix.org/"], ["Continuwuity", "https://continuwuity.org/"]], state: "planned", note: "konversacio, a project of our own above the protocols there are, Matrix among them", until: "a Matrix server such as Continuwuity" },
    { need: "Knowledge base", by: ["aktujo"], with: [["BookStack", "https://www.bookstackapp.com/"]], state: "planned", note: "part of aktujo, on its storage and sync", until: "BookStack" },
    { need: "Forms and surveys", by: [], with: [["LimeSurvey", "https://github.com/LimeSurvey/LimeSurvey"]], state: "planned", note: "one project of our own, together with automation", until: "LimeSurvey" },
    { need: "AI assistant", by: [], with: [["goose", "https://goose-docs.ai/"]], state: "open", note: "stays with others: there are many open ones, and they change too fast; goose is an example" },
  ] },
  { area: "Records and business", needs: [
    { need: "Moving in from another provider", by: ["migration"], state: "planned" },
    { need: "Document archive", by: ["documents"], state: "built", note: "with retention rules, locks and final deletion" },
    { need: "Legally valid signatures", by: ["pades", "approvals"], state: "planned" },
    { need: "Customers and sales (CRM)", by: [], state: "planned", note: "a project of our own", until: "the contacts in kernoid" },
    { need: "Automation of everyday work", by: [], with: [["Node-RED", "https://nodered.org/"]], state: "planned", note: "one project of our own, together with forms, on kernoid's jobs and webhooks", until: "Node-RED" },
    { need: "Accounting", by: ["books", "accounting-model"], state: "partial", note: "a preview; not for real tax returns yet" },
    { need: "Electronic invoices", by: ["en16931", "xrechnung", "zugferd"], state: "built" },
    { need: "Addresses and maps", by: ["geocoding", "map"], state: "partial", note: "early; Germany only" },
  ] },
  { area: "Building software", needs: [
    { need: "Source code and reviews", by: ["forge"], state: "partial", note: "first release; hardly tried in production yet" },
    { need: "Automatic builds", by: ["ci", "runners"], state: "partial", note: "first release; hardly tried in production yet" },
    { need: "Approved deployments", by: ["deployments"], state: "partial", note: "first release; hardly tried in production yet" },
    { need: "Virtual machines and networks", by: ["vms", "private-net", "hypervisor"], state: "partial", note: "tried on few machines so far", until: "those of the hosting provider" },
  ] },
  { area: "Security and law", needs: [
    { need: "End-to-end encryption", by: ["spaces", "openpgp"], state: "built" },
    { need: "Protection against quantum computers", by: ["tls", "x-wing", "hybrid-sig"], state: "partial", note: "kernoid yes, and with it the encrypted spaces of aktujo and spezado; the web servers of the others are still to be checked" },
    { need: "Evidence that lasts", by: ["evidence", "timestamps"], state: "partial" },
    { need: "Export, erasure, retention", by: ["privacy"], state: "built" },
    { need: "Independent security audit", by: [], state: "planned", note: "kernoid says so itself: none yet" },
  ] },
  { area: "Running it", needs: [
    { need: "From one machine to a cluster", by: ["oci", "kubernetes", "nix"], state: "built" },
    { need: "Moving between providers", by: ["cloud-moves", "cloud-adapters"], state: "planned" },
    { need: "Device management", by: ["uflosc", "omaflake"], with: [["NanoMDM", "https://github.com/micromdm/nanomdm"]], state: "planned", note: "grows out of uflosc and omaflake", until: "NanoMDM, for Apple devices only" },
    { need: "Monitoring", by: ["metrics", "otel", "uflosc"], state: "partial", note: "kernoid gives metrics today; uflosc gets a dashboard of its own, and an open interface for metrics and logs for whoever prefers other tools" },
    { need: "Limits and quotas", by: ["limits"], state: "partial", note: "storage, recipients and requests today" },
    { need: "Backup", by: ["uflosc"], with: [["pgBackRest", "https://pgbackrest.org/"], ["rclone", "https://rclone.org/"]], state: "planned", note: "part of uflosc and of device management", until: "pgBackRest for PostgreSQL, rclone for the object storage" },
  ] },
]);

// SPDX-License-Identifier: AGPL-3.0-or-later
// What an open cloud for organisations needs, and how far the bricks above cover it. The list is a proposal, not a
// decision; `none` means that no falkOSS project covers it.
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
    { need: "Tasks", by: ["tasks"], state: "planned" },
    { need: "Project management", by: [], state: "none", note: "issues in plektaro and tasks in kernoid are only parts of it" },
    { need: "Files", by: ["storage"], state: "built" },
    { need: "Video meetings", by: ["modules"], state: "built", note: "through Jitsi, not a project of ours" },
    { need: "Editing office documents together", by: ["office"], state: "planned", note: "with an outside editor" },
    { need: "Chat", by: [], state: "none" },
    { need: "Knowledge base", by: [], state: "none", note: "a wiki and notes for the whole organisation" },
    { need: "Forms and surveys", by: [], state: "none" },
    { need: "AI assistant", by: [], state: "none", note: "one that leaves the data where it is" },
  ] },
  { area: "Records and business", needs: [
    { need: "Moving in from another provider", by: ["migration"], state: "planned" },
    { need: "Document archive", by: ["documents"], state: "built", note: "with retention rules, locks and final deletion" },
    { need: "Legally valid signatures", by: ["pades", "approvals"], state: "planned" },
    { need: "Customers and sales (CRM)", by: [], state: "none", note: "kernoid keeps the contacts, not what is agreed with them" },
    { need: "Automation of everyday work", by: [], state: "none", note: "kernoid has jobs and plans webhooks; building workflows from them is missing" },
    { need: "Accounting", by: ["books", "accounting-model"], state: "partial", note: "a preview; not for real tax returns yet" },
    { need: "Electronic invoices", by: ["en16931", "xrechnung", "zugferd"], state: "built" },
    { need: "Addresses and maps", by: ["geocoding", "map"], state: "partial", note: "early; Germany only" },
  ] },
  { area: "Building software", needs: [
    { need: "Source code and reviews", by: ["forge"], state: "partial", note: "no release yet" },
    { need: "Automatic builds", by: ["ci", "runners"], state: "partial" },
    { need: "Approved deployments", by: ["deployments"], state: "partial" },
    { need: "Virtual machines and networks", by: ["vms", "private-net", "hypervisor"], state: "planned", note: "until then from the hosting provider" },
  ] },
  { area: "Security and law", needs: [
    { need: "End-to-end encryption", by: ["spaces", "openpgp"], state: "built" },
    { need: "Protection against quantum computers", by: ["tls", "x-wing", "hybrid-sig"], state: "partial", note: "kernoid yes; librotenado not yet" },
    { need: "Evidence that lasts", by: ["evidence", "timestamps"], state: "partial" },
    { need: "Export, erasure, retention", by: ["privacy"], state: "partial" },
    { need: "Independent security audit", by: [], state: "planned", note: "kernoid says so itself: none yet" },
  ] },
  { area: "Running it", needs: [
    { need: "From one machine to a cluster", by: ["oci", "kubernetes", "nix"], state: "built" },
    { need: "Moving between providers", by: ["cloud-moves", "cloud-adapters"], state: "planned" },
    { need: "Device management", by: [], state: "none", note: "phones and computers of the organisation" },
    { need: "Monitoring", by: ["metrics", "otel"], state: "built", note: "the data; dashboards come from others" },
    { need: "Limits and quotas", by: ["limits"], state: "planned", note: "storage quotas exist" },
    { need: "Backup", by: [], state: "none", note: "with the tools of PostgreSQL and S3" },
  ] },
]);

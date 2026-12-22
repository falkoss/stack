// SPDX-License-Identifier: AGPL-3.0-or-later
// When what is still open is meant to be done. This is the file to edit when the plan changes.
//
// PROPOSED, NOT DECIDED: the projects' own roadmaps name no dates (as of 2026-12-22). What is missing comes from them;
// the quarters are a first proposal. A brick is drawn as "being built" in the quarter before it is done.
//
//   done[<brick>] = [<quarter>, <what is still missing>]     every brick with a `state` in the other files needs one
//   moves         = when a project starts to stand on something new (its `plans`)
//   cloud[<need>] = <quarter>                                needs of cloud.js that have a `state` other than "none"
STACK.roadmap({
  quarters: [
    { id: "2026-4", label: "Q4 2026", title: "Zero point", text: "What exists today: read from the code on 22 December 2026." },
    { id: "2027-1", label: "Q1 2027", title: "Start", text: "The first quarter of the plan. What is half done gets finished, and plektaro has its first release." },
    { id: "2027-2", label: "Q2 2027", title: "Everyday use", text: "Signed apps, push to phones, and the ways to move in from elsewhere." },
    { id: "2027-3", label: "Q3 2027", title: "One suite", text: "spezado moves onto kernoid; the authorities and banks are connected." },
    { id: "2027-4", label: "Q4 2027", title: "Technically complete", text: "Every brick of the plan is in place. No new large parts after this." },
    { id: "2028-1", label: "Q1 2028 +", title: "Adoption", text: "No more building, but use: audits, real installations, corrections, stable releases." },
  ],
  done: {
    "service-accounts": ["2027-1", "calling the administration API; logging in with a key instead of a secret"],
    "mta-sts": ["2027-1", "publishing a policy for one's own domains"],
    "tasks": ["2027-1", "everything after the specification"],
    "webhooks": ["2027-1", "everything after the specification"],
    "deployments": ["2027-1", "the first release"],
    "ci": ["2027-1", "the first release"],
    "dmarc": ["2027-2", "sending reports to other domains"],
    "sieve": ["2027-2", "editing scripts from apps and mail programs"],
    "limits": ["2027-2", "everything after the specification"],
    "privacy": ["2027-2", "mail, files and calendars taking part in export and erasure"],
    "native-push": ["2027-2", "everything after the specification"],
    "notify": ["2027-2", "push to phones; the inbox in every app"],
    "device-search": ["2027-2", "use in kernoid's and aktujo's apps"],
    "migration": ["2027-2", "everything beyond mbox files"],
    "native-app": ["2027-2", "signed releases in the app stores"],
    "norms": ["2027-3", "cases that span a change of the law; who bears an obligation"],
    "sciaro": ["2027-4", "a whole lecture and a guide to a statute, written with people who teach and apply them"],
    "approvals": ["2027-3", "design and building"],
    "evidence": ["2027-3", "renewal before algorithms grow weak; qualified time stamps"],
    "office": ["2027-3", "the module and an editor to go with it"],
    "fints": ["2027-3", "registration, then fetching statements"],
    "bank-import": ["2027-3", "fetching statements directly"],
    "elster": ["2027-3", "the adapter around ERiC"],
    "filings": ["2027-3", "an adapter that reaches a real authority"],
    "gis-layers": ["2027-3", "land values, parcels and other layers"],
    "credentials": ["2027-4", "tests with real state wallets; reading a document nearby"],
    "p2p": ["2027-1", "the first release"],
    "pades": ["2027-4", "checking, signing, and connecting approved providers"],
    "forge-federation": ["2027-4", "design and building"],
    "xbrl": ["2027-4", "writing the E-Bilanz"],
    "reports": ["2027-4", "the E-Bilanz as a file"],
  },
  moves: [
    ["aktujo", "identity", "2027-2"],
    ["aktujo", "access", "2027-3"],
    ["aktujo", "evidence", "2027-3"],
    ["spezado", "identity", "2027-3"],
    ["spezado", "spaces", "2027-3"],
  ],
  cloud: {
    "EU identity wallet": "2027-4",
    "Fine-grained rights": "2027-3",
    "Tasks": "2027-1",
    "Editing office documents together": "2027-3",
    "Moving in from another provider": "2027-2",
    "Legally valid signatures": "2027-4",
    "Accounting": "2027-4",
    "Addresses and maps": "2027-3",
    "Source code and reviews": "2027-1",
    "Automatic builds": "2027-1",
    "Approved deployments": "2027-1",
    "Protection against quantum computers": "2027-3",
    "Evidence that lasts": "2027-3",
    "Export, erasure, retention": "2027-2",
    "Limits and quotas": "2027-2",
    "Independent security audit": "2028-1",
  },
});

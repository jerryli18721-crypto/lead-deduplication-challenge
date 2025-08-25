const fs = require("fs");

const rawLeads = JSON.parse(fs.readFileSync("leads.json", "utf-8"));

const deduplicated = [];
const seenIds = new Map();
const seenEmails = new Map();
const changeLog = [];

const isNewer = (a, b) => new Date(a.entryDate) > new Date(b.entryDate);

const logChange = (original, updated) => {
  const changes = {};
  for (let key of Object.keys(original)) {
    if (original[key] !== updated[key]) {
      changes[key] = {
        from: original[key],
        to: updated[key],
      };
    }
  }
  if (Object.keys(changes).length > 0) {
    changeLog.push({
      source: original,
      result: updated,
      changes,
    });
  }
};

for (let lead of rawLeads) {
  let existingIndex = null;

  if (seenIds.has(lead._id)) {
    existingIndex = seenIds.get(lead._id);
  } else if (seenEmails.has(lead.email)) {
    existingIndex = seenEmails.get(lead.email);
  }

  if (existingIndex !== null) {
    const existing = deduplicated[existingIndex];

    if (
      isNewer(lead, existing) ||
      lead.entryDate === existing.entryDate
    ) {
      logChange(existing, lead);
      deduplicated[existingIndex] = lead;
      seenIds.set(lead._id, existingIndex);
      seenEmails.set(lead.email, existingIndex);
    } else {
      logChange(lead, existing);
    }
  } else {
    deduplicated.push(lead);
    const index = deduplicated.length - 1;
    seenIds.set(lead._id, index);
    seenEmails.set(lead.email, index);
  }
}

fs.writeFileSync("output.json", JSON.stringify(deduplicated, null, 2));
fs.writeFileSync("change-log.json", JSON.stringify(changeLog, null, 2));

console.log(`✅ Done. Deduplicated ${rawLeads.length} records to ${deduplicated.length}`);
console.log(`📄 Log of changes written to change-log.json`);

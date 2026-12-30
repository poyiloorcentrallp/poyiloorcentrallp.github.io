/* Poyiloor Central LP School | Second Term progress card.
   The PDF is the school's original two-page model with fixed-length, uncompressed
   text slots. Updating only slot bytes preserves the PDF cross-reference offsets.
   Marks are taken from the result page's selected record, not a second marks list. */
(function (root) {
  "use strict";
  const templateURL = "assets/progress-card/term2-template.pdf";
  const fields = ["malayalam", "english", "math", "evs", "arabic", "it"];
  let templatePromise;
  function patch(template, student, standard) {
    if (![4,5].includes(standard) || !student || typeof student.name !== "string")
      throw new Error("Choose a valid student first.");
    const bytes = new Uint8Array(template.slice(0));
    const source = new TextDecoder("latin1").decode(bytes);
    const encoder = new TextEncoder();
    const marker = field => {
      const key = "%PC:" + field + "\n";
      const at = source.indexOf(key);
      if (at < 0 || source.indexOf(key, at + key.length) >= 0)
        throw new Error("Progress card template is invalid.");
      return at + key.length;
    };
    function fill(field, value) {
      const offset = marker(field);
      if (source[offset] !== "<") throw new Error("Progress card field is invalid.");
      const end = source.indexOf(">", offset + 1);
      const width = (end - offset - 1) / 2;
      const clean = String(value ?? "");
      if (!Number.isInteger(width) || width < clean.length || /[^\x20-\x7E]/.test(clean))
        throw new Error("Progress card field cannot be filled.");
      const hex = Array.from(clean.padEnd(width, " "), c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("").toUpperCase();
      bytes.set(encoder.encode(hex), offset + 1);
    }
    fill("name_front", student.name);
    fill("name_inner", student.name);
    fill("standard", standard === 4 ? "IV" : "V");
    const mode = marker("science_mode");
    if (source.slice(mode, mode+17) !== "1 0 0 1 1000 0 cm") throw new Error("Progress card subject label is invalid.");
    if (standard === 5) bytes.set(encoder.encode("0000"), mode+8);
    for (const field of fields) {
      const record = standard === 5 ? (field === "evs" ? student.science : field === "math" ? student.math : undefined) : student[field];
      if (record && Number.isFinite(record.score) && typeof record.grade === "string" && /^[A-D][+-]?$/.test(record.grade)) {
        fill(field+"_grade", record.grade);
        fill(field+"_score", record.score+"/"+(standard === 4 ? 25 : 30));
      }
    }
    if (bytes.length !== template.byteLength) throw new Error("Progress card length mismatch.");
    return bytes;
  }
  async function download(student, standard) {
    if (!templatePromise) {
      templatePromise = fetch(templateURL, {cache:"force-cache"}).then(response => {
        if (!response.ok) throw new Error("Could not load progress card.");
        return response.arrayBuffer();
      }).catch(error => {templatePromise = undefined; throw error;});
    }
    const pdf = patch(await templatePromise, student, standard);
    const url = URL.createObjectURL(new Blob([pdf], {type:"application/pdf"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "PCLPS_Class_"+standard+"_"+student.name.trim().replace(/[^A-Za-z0-9]+/g,"_")+"_Term2_2026.pdf";
    document.body.append(link);
    link.click();
    link.remove();
    // Allow mobile browsers time to complete the download.
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  root.PCLPSProgressCard = {patch, download};
  if (typeof module !== "undefined" && module.exports) module.exports = {patch};
})(typeof window !== "undefined" ? window : globalThis);

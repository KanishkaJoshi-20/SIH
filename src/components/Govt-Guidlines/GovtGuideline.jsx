import React, { useState, useMemo } from "react";

/**
 * GovtGuidline.jsx
 * Single-file React component that shows official Indian government (NDMA/MHA) disaster-management guidelines.
 *
 * Requirements:
 *  - Tailwind CSS must be configured in the parent project.
 *  - This file is self-contained and uses mock data + official links.
 *
 * Usage:
 *  import GovtGuidline from './govtguidline.jsx';
 *  <GovtGuidline />
 */

/* ---------- Mocked guideline data (with official links + short summaries) ---------- */
const GUIDELINES = [
  {
    id: "ndma-home",
    title: "NDMA — Role & National Policy",
    source: "NDMA (official)",
    url: "https://ndma.gov.in/",
    summary:
      "NDMA (National Disaster Management Authority) is the apex body to lay down policies, plans and guidelines for disaster management across India. Focus areas include prevention, mitigation, preparedness, response and recovery.",
    tags: ["policy", "overview"],
    citationKey: "turn0search1",
  },
  {
    id: "ndma-guidelines-list",
    title: "NDMA — Consolidated Guidelines list",
    source: "NDMA: Guidelines page",
    url: "https://ndma.gov.in/Governance/Guidelines",
    summary:
      "NDMA maintains a comprehensive list of subject-specific guidelines (earthquake, cyclone, chemical disasters, EOCs, school safety, medical preparedness etc.). Use this as the main index for official guideline PDFs.",
    tags: ["catalog", "reference"],
    citationKey: "turn0search0",
  },
  {
    id: "dmp-prep",
    title: "Guidelines for Preparation of Disaster Management Plan",
    source: "NDMA (DMP Guidance)",
    url:
      "https://ndma.gov.in/sites/default/files/PDF/Guidelines/Guidelines_for_Preparation_of_DMP_for_Ministry-Departments_of_Govt._of_India.pdf",
    summary:
      "Template and procedural guidance for ministries/departments and district/state authorities to prepare actionable Disaster Management Plans (DMPs). Includes roles, early warning, SOPs, and exercises.",
    tags: ["planning", "operational"],
    citationKey: "turn0search6",
  },
  {
    id: "eoc-2024",
    title: "EOC (Emergency Operations Centre) Guidelines — Oct 2024",
    source: "NDMA (EOC)",
    url:
      "https://ndma.gov.in/sites/default/files/PDF/Guidelines/EOC_Guidelines_Oct_2024.pdf",
    summary:
      "Guidance for setting up and operating Emergency Operations Centres — structure, functions, staffing, information flow and decision-support during incidents.",
    tags: ["operations", "EOC"],
    citationKey: "turn0search12",
  },
  {
    id: "mental-health-pss",
    title: "Mental Health & Psychosocial Support (MHPSS) in Disasters",
    source: "NDMA (MHPSS Guidelines)",
    url:
      "https://ndma.gov.in/sites/default/files/PDF/Guidelines/Guidelines_Mental_Health_Psychosocial_Support_Dec23.pdf",
    summary:
      "Guidelines for provision of mental health and psychosocial support during disasters: integrate MHPSS into preparedness, response and recovery; protect vulnerable groups and train responders.",
    tags: ["health", "psychosocial"],
    citationKey: "turn0search9",
  },
  {
    id: "hadr-2024",
    title: "Guidelines on Humanitarian Assistance & Disaster Relief (HADR) — Oct 2024",
    source: "NDMA (HADR)",
    url: "https://ndma.gov.in/sites/default/files/PDF/Guidelines/HADR_Guideline_Oct_2024.pdf",
    summary:
      "Guidelines outlining India's approach and protocols for humanitarian assistance and disaster relief operations, domestic and international cooperation, and coordination mechanisms.",
    tags: ["relief", "coordination"],
    citationKey: "turn0search16",
  },
  {
    id: "school-safety",
    title: "School Safety Policy — National Guidelines (2016)",
    source: "NDMA (School Safety Policy)",
    url:
      "https://dsel.education.gov.in/sites/default/files/rte/Guidelines_feb.pdf",
    summary:
      "Guidance for schools on disaster risk reduction: risk assessment, school disaster management plans, drills, infrastructure retrofitting and child-centred preparedness.",
    tags: ["education", "schools"],
    citationKey: "turn0search11",
  },
];

/* ---------- Small helper components ---------- */

function IconDocument() {
  return (
    <svg className="w-5 h-5 inline-block mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}

function Badge({ children }) {
  return <span className="text-xs px-2 py-1 bg-slate-100 rounded-full">{children}</span>;
}

/* ---------- Guideline Card (collapsible/accordion) ---------- */
function GuidelineCard({ g, openId, setOpenId }) {
  const isOpen = openId === g.id;
  return (
    <div className="bg-white shadow-sm rounded-lg border border-slate-100 overflow-hidden">
      <button
        onClick={() => setOpenId(isOpen ? null : g.id)}
        className="w-full text-left px-4 py-4 flex items-start gap-4 focus:outline-none"
      >
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{g.title}</h3>
            <div className="flex items-center gap-2">
              <Badge>{g.source}</Badge>
              <span className="text-xs text-slate-400">{g.tags.join(" • ")}</span>
            </div>
          </div>
          <p className="mt-2 text-sm text-slate-600 line-clamp-3">{g.summary}</p>
        </div>
        <div className="flex-shrink-0">
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-md border ${
              isOpen ? "bg-sky-50 border-sky-200" : "bg-white border-slate-100"
            }`}
          >
            <svg className={`w-5 h-5 transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-0 border-t border-slate-100">
          <div className="mt-3 text-sm text-slate-700 space-y-3">
            <p>{g.summary}</p>
            <p>
              <strong>Official PDF / Page: </strong>
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 hover:underline inline-flex items-center"
              >
                <IconDocument /> Open official guideline
              </a>
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => navigator.clipboard.writeText(`${g.title}\n\n${g.summary}\n\nSource: ${g.url}`)}
                className="px-3 py-2 text-sm rounded-md bg-sky-600 text-white hover:bg-sky-700"
              >
                Copy summary
              </button>
              <a
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-sm rounded-md border border-slate-200 inline-flex items-center"
              >
                View official PDF
              </a>
            </div>

            <div className="text-xs text-slate-400">
              Official citation id: <span className="font-mono">{g.citationKey}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function GovtGuidline() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);
  const [tagFilter, setTagFilter] = useState("all");

  const tags = useMemo(() => {
    const s = new Set();
    GUIDELINES.forEach((g) => g.tags.forEach((t) => s.add(t)));
    return ["all", ...Array.from(s)];
  }, []);

  const filtered = useMemo(() => {
    return GUIDELINES.filter((g) => {
      const matchesQuery =
        !query ||
        g.title.toLowerCase().includes(query.toLowerCase()) ||
        g.summary.toLowerCase().includes(query.toLowerCase()) ||
        g.tags.join(" ").toLowerCase().includes(query.toLowerCase());
      const matchesTag = tagFilter === "all" || g.tags.includes(tagFilter);
      return matchesQuery && matchesTag;
    });
  }, [query, tagFilter]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Official Indian Government — Disaster Management Guidelines</h1>
        <p className="text-sm text-slate-600 mt-2">
          Curated list & short summaries of key NDMA / MHA guideline documents. Click any card to expand and open official PDFs.
        </p>
        <div className="mt-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex gap-2 items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, summary or tags (e.g., 'EOC', 'schools', 'mental')"
              className="px-3 py-2 border rounded-md w-72 md:w-96 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-500">Filter:</label>
              <select
                className="px-2 py-2 border rounded-md text-sm"
                value={tagFilter}
                onChange={(e) => setTagFilter(e.target.value)}
              >
                {tags.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <a
              href="https://ndma.gov.in/Governance/Guidelines"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-3 py-2 rounded-md border inline-flex items-center gap-2"
            >
              Browse full NDMA guidelines
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 3h7v7" />
                <path d="M10 14L21 3" />
                <path d="M21 21H3V3" />
              </svg>
            </a>
            <button
              onClick={() => {
                // Expand all: toggle between all collapsed / first open
                if (openId === "ALL") setOpenId(null);
                else setOpenId("ALL");
              }}
              className="text-sm px-3 py-2 rounded-md bg-slate-100 border"
            >
              Toggle all (quick)
            </button>
          </div>
        </div>
      </header>

      <main className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-slate-500">No guideline matched your search.</div>
        ) : (
          filtered.map((g) => (
            <div key={g.id}>
              <GuidelineCard
                g={g}
                openId={openId === "ALL" ? g.id : openId}
                setOpenId={(id) => {
                  // If "ALL" is set, clicking will still behave normally — allow collapse
                  if (openId === "ALL") {
                    // If currently all-open and user clicks, set open to that id only
                    setOpenId(id === openId ? null : id);
                  } else {
                    setOpenId(id);
                  }
                }}
              />
            </div>
          ))
        )}
      </main>

      <footer className="mt-6 text-xs text-slate-500">
        <p>
          Note: This component provides **summaries** and direct links to official NDMA/MHA guideline PDFs and pages. For full legal and
          operational requirements, always read the original NDMA/MHA documents.
        </p>
      </footer>
    </div>
  );
}

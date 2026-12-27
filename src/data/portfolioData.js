// All the words, dates and images on the site and the resume live in this file.

import photo from "../assets/images/marmik-korat.webp";
import misDashboard from "../assets/images/mis-dashboard.webp";
import rGrade1 from "../assets/images/r-grade-dashboard.webp";
import rGrade2 from "../assets/images/r-grade-dashboard-2.webp";
import ctm1 from "../assets/images/ctm-dashboard.webp";
import ctm2 from "../assets/images/ctm-dashboard-2.webp";

import certLeadAuditor from "../assets/certificates/ims-9001-lead-auditor.webp";
import certSixSigma from "../assets/certificates/six-sigma-green-belt.webp";
import certInternalAuditor from "../assets/certificates/internal-ims-auditor.webp";

import awardGreenUrja from "../assets/achievements/green-urja-award-2025.webp";
import awardGreenUrjaThumb from "../assets/achievements/green-urja-award-2025-thumb.webp";
import awardNqcfi from "../assets/achievements/nqcfi-golden-award-2019.webp";
import awardNqcfiTeam from "../assets/achievements/nqcfi-2019-team.webp";

export const profile = {
  name: "Marmik Korat",
  title: "Manufacturing operations leader",
  headline: "I run gigawatt-scale solar module lines.",
  intro:
    "I manage operations on a 1.2 GW line at ACME Solar and contribute to a 3 GW expansion. I started as a graduate trainee in 2016, installing a gigawatt-scale line, and have worked at every level since.",
  photo,
  email: "marmikkorat@gmail.com",
  phone: "+91 96244 62184",
  location: "India",
  linkedin: "https://www.linkedin.com/in/marmik-korat",
  resume: `${import.meta.env.BASE_URL}marmik-korat-resume.pdf`
};

// Newest first. `start` and `end` are "YYYY-MM"; leave `end` null for the
// current job. They drive the solar module drawing, so each month should
// belong to one job. `period` is the text people read.
// `line.gw` sets the length of the capacity bar.
export const experience = [
  {
    id: "manager",
    role: "Manager",
    company: "ACME Solar",
    period: "Sep 2025 – present",
    start: "2025-09",
    end: null,
    line: { gw: 1.2, label: "1.2 GW", note: "line in operation" },
    summary: "Overseeing a 1.2 GW module line and contributing to a 3 GW expansion.",
    points: [
      "Oversee operations of a 1.2 GW solar module line, accountable for performance and production targets.",
      "Contribute the operations view to the 3 GW module line expansion project.",
      "Work on automation, digitization and capacity projects that raise output and efficiency."
    ]
  },
  {
    id: "associate-manager",
    role: "Associate Manager",
    company: "Adani Solar",
    period: "Apr 2024 – Sep 2025",
    start: "2024-04",
    end: "2025-08",
    line: { gw: 1, label: "1 GW", note: "line in operation" },
    summary: "Ran a 1 GW line with a team of 10 assistant managers and 430 trainees and associates.",
    points: [
      "Ran a 1 GW solar module line with 10 assistant managers and 430 diploma trainees and associates.",
      "Planned and coordinated production to meet targets, with procurement, logistics and warehouse teams keeping material moving.",
      "Developed and analysed efficiency, equipment utilization and daily OEE metrics.",
      "Led a Lean Six Sigma cost reduction project across functions.",
      "Drove automation initiatives on the line."
    ]
  },
  {
    id: "deputy-manager",
    role: "Deputy Manager",
    company: "Adani Solar",
    period: "Apr 2021 – Mar 2024",
    start: "2021-04",
    end: "2024-03",
    line: { gw: 2, label: "2 GW", note: "PERC line commissioned" },
    summary: "Helped install and commission a 2 GW PERC line, then led its scale-up.",
    points: [
      "Worked with the project team to install and commission a 2 GW PERC module line.",
      "Led the scale-up of operations and stabilized the processes that followed.",
      "Wrote ISO-compliant procedures, work instructions and check sheets.",
      "Introduced Kaizen and Poka-Yoke, and facilitated Quality Circle projects and 5S.",
      "Used data analysis to find root causes and cost-effective fixes."
    ]
  },
  {
    id: "assistant-manager",
    role: "Assistant Manager",
    company: "Adani Solar",
    period: "Apr 2020 – Mar 2021",
    start: "2020-04",
    end: "2021-03",
    line: { gw: 0.3, label: "300 MW", note: "line in operation" },
    summary: "Led a 300 MW line making multi, mono, mono PERC and bifacial modules.",
    points: [
      "Led a 300 MW line making multi, mono, mono PERC and bifacial modules.",
      "Kept production flowing by reducing performance bottlenecks.",
      "Completed throughput, yield, material consumption and wastage projects to reach manufacturing cost targets."
    ]
  },
  {
    id: "senior-engineer",
    role: "Senior Engineer",
    company: "Adani Solar",
    period: "Mar 2017 – Mar 2020",
    start: "2017-03",
    end: "2020-03",
    line: { gw: 1.2, label: "1.2 GW", note: "line commissioned" },
    summary: "Helped install, commission and stabilize a 1.2 GW line.",
    points: [
      "Worked with the project team to install and commission a 1.2 GW solar module line.",
      "Focused on process stabilization and production scale-up.",
      "Put corrective and preventive measures in place from stakeholder feedback.",
      "Mentored junior engineers and associates."
    ]
  },
  {
    id: "trainee",
    role: "Graduate Engineer Trainee",
    company: "Adani Solar",
    period: "Aug 2016 – Feb 2017",
    start: "2016-08",
    end: "2017-02",
    line: null,
    summary: "Trained for 26 weeks, then helped install India's first gigawatt-scale module plant.",
    points: [
      "Completed a 26-week training program in solar manufacturing processes.",
      "Worked with project and equipment supplier teams on installing India's first gigawatt-scale module plant."
    ]
  }
];

// `images`: one or more screenshots, each with a short caption.
// `liveUrl`: set it to show an "Open live demo" link.
export const projects = [
  {
    title: "R Grade dashboard",
    description:
      "Tracks rejected modules against a target rate, then shows which station and stage they came from.",
    features: [
      "Month-to-date and daily R Grade % against target",
      "Pareto and nested donut breakdowns of rejects",
      "Rejection by station and stage",
      "Four-month trend, light and dark themes, PDF export"
    ],
    tech: ["Python", "Dash", "Plotly", "Pandas"],
    images: [
      { src: rGrade1, width: 1200, height: 673, caption: "Trend and daily view" },
      { src: rGrade2, width: 1200, height: 543, caption: "Reject breakdown by station" }
    ],
    liveUrl: null
  },
  {
    title: "CTM and Pmax analysis",
    description:
      "Shows how much power is lost between cell and module, filtered by date, line, cell efficiency and cell make.",
    features: [
      "Cumulative CTM % and binning loss %",
      "Hourly CTM trend with Tdut, Rs, Pmax, Voc and Isc overlays",
      "Fresh, rework and string rework modules compared",
      "Binning loss histograms for 585, 590 and 595 W"
    ],
    tech: ["Python", "Dash", "Plotly", "NumPy", "SciPy"],
    images: [
      { src: ctm1, width: 1200, height: 508, caption: "Hourly CTM trend" },
      { src: ctm2, width: 1200, height: 547, caption: "Distribution and binning loss" }
    ],
    liveUrl: null
  },
  {
    title: "Manufacturing MIS dashboard",
    description:
      "Puts production, yield, quality and rejections on one screen for management decisions.",
    features: [
      "Hourly throughput",
      "Yield and rejection analytics",
      "Shift-wise production",
      "KPI summary for executives"
    ],
    tech: ["Power BI", "SAP", "MES"],
    images: [{ src: misDashboard, width: 1198, height: 682, caption: "Final quality check report" }],
    liveUrl: null
  }
];

// `thumb` is the picture on the page; `image` is what opens full size.
export const awards = [
  {
    title: "Green Urja and Energy Efficiency Award",
    date: "2025",
    detail:
      "Presented by the Indian Chamber of Commerce to Mundra Solar Energy Ltd., for our throughput improvement project.",
    image: awardGreenUrja,
    thumb: awardGreenUrjaThumb
  },
  {
    title: "NQCFI Golden Award",
    date: "2019",
    detail: "For best record book and Kaizen.",
    image: awardNqcfi,
    thumb: awardNqcfiTeam
  }
];

export const awardNote =
  "My team also won best team of the month four times in a row, for cost saving, rejection control, yield and EHS improvements.";

// Dates are the issue dates printed on the certificates.
export const certifications = [
  {
    title: "ISO 9001:2015 Lead Auditor",
    issuer: "Bureau Veritas, CQI and IRCA certified course",
    date: "August 2025",
    image: certLeadAuditor
  },
  {
    title: "Lean Six Sigma Green Belt",
    issuer: "ASQ South Asia",
    date: "January 2024",
    image: certSixSigma
  },
  {
    title: "Internal Auditor, integrated management systems",
    issuer: "Four-D Management Consulting. ISO 9001, 14001, 45001 and 50001",
    date: "August 2023",
    image: certInternalAuditor
  }
];

export const education = [
  {
    title: "B.E., Electrical Engineering",
    place: "Shantilal Shah Engineering College, Bhavnagar (Gujarat Technological University)",
    period: "2012 – 2016"
  },
  {
    title: "Young Leader's Program",
    place: "Indian Institute of Management, Udaipur, with Adani Group",
    period: "July 2024"
  },
  {
    title: "Solar PV Manufacturing Processes",
    place: "Adani Power Training & Research Institute",
    period: "2016 – 2017"
  }
];

export const skills = [
  { title: "Operations", items: ["Operations management", "Resource optimization", "Project management", "Greenfield commissioning and ramp-up"] },
  { title: "Improvement", items: ["Lean manufacturing", "Six Sigma", "Kaizen and Poka-Yoke", "OEE", "Root cause analysis, CAPA and SPC"] },
  { title: "Software", items: ["Power BI", "SAP", "MES", "Minitab", "MS Office (advanced)"] },
  { title: "Languages", items: ["English", "Hindi", "Gujarati"] }
];

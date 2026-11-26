// Single source of truth for site content. Edit here to update the website.
export const profile = {
  name: "Prof. Lalit Kumar",
  credentials: ["FNAE", "FIETE", "FVEDAS", "SMIEEE"],
  title: "Sr. Professor of Practice",
  department: "Department of Electrical and Electronics Engineering",
  institution: "Birla Institute of Technology and Science (BITS) Pilani, Hyderabad Campus",
  address: ["Office: H-235", "Department of Electrical and Electronics Engineering", "BITS Pilani, Hyderabad Campus", "Jawahar Nagar, Kapra Mandal, Medchal – 500 078", "Telangana, India"],
  officePhone: "+91 40 66303958",
  mobile: "+91 9483570719",
  email: "", // PLACEHOLDER: add professional email
  website: "https://drlalitkumar.com",
  linkedin: "https://linkedin.com/in/dr-lalitkumar",
  orcid: "https://orcid.org/0000-0002-7200-8613",
  roles: ["Editor, IEEE Transactions ED", "Ex-Chairman, CEPTAM-DRDO, Delhi", "Ex-Director, MTRDC-DRDO, Bangalore", "Ex-Scientist, CSIR-CEERI, Pilani"],
};

export const education = [
  { degree: "Ph.D. (Physics)", place: "Birla Institute of Technology & Science, Pilani" },
];

export const leadershipPrograms = [
  "National Institute of Advanced Studies, Bangalore",
  "Indian Institute of Management, Ahmedabad & Bangalore",
  "JF Kennedy School of Government, Harvard University, Cambridge, USA — Executive Education Program in Science",
];

export const experience = [
  { org: "Birla Institute of Technology and Science, Pilani – Hyderabad Campus", role: "Sr. Professor of Practice, EEE Department", period: "2024 – Present" },
  { org: "Centre for Personnel Talent Management (CEPTAM-DRDO), Delhi", role: "Chairman", period: "2016 – 2018" },
  { org: "Microwave Tube Research & Development Centre (MTRDC-DRDO), Bangalore", role: "Outstanding Scientist & Director (2009–15); Director; Associate Director (2002); Additional Director (1997)", period: "1997 – 2015" },
  { org: "Central Electronics Engineering Research Institute (CSIR-CEERI), Pilani", role: "Scientist, Microwave Tube Division", period: "" },
];

export const affiliations = [
  { org: "BITS Pilani, Hyderabad Campus", role: "Adjunct Professor, EEE Department", period: "2021 – 2024" },
  { org: "IIT (BHU) Varanasi", role: "Department of ECE", period: "" },
  { org: "IIT Roorkee", role: "Adjunct Professor, Department of ECE", period: "2016 – 2017" },
  { org: "Siddaganga Institute of Technology, Tumkur", role: "Hon. Distinguished Research Advisor (2021–23); Distinguished Research Advisor (2019–21)", period: "2019 – 2023" },
  { org: "Dayananda Sagar Academy of Technology & Management, Bangalore", role: "AICTE-INAE Distinguished Visiting Professor", period: "" },
];

export const fellowships = [
  { abbr: "FNAE", name: "Fellow, Indian National Academy of Engineering (INAE)" },
  { abbr: "FIETE", name: "Fellow, Institution of Electronics & Telecommunication Engineers (IETE)" },
  { abbr: "FVEDAS", name: "Founder President & Fellow, Vacuum Electron Devices & Applications Society (VEDA-S)" },
  { abbr: "SMIEEE", name: "Senior Member, Institute of Electrical & Electronics Engineers (IEEE)" },
];

export const memberships = ["Indian Physics Association (IPA)", "Indian Vacuum Society (IVS)", "Magnetic Society of India (MSI)"];

export const editorial = [
  { role: "Editor", journal: "IEEE Electron Device Letters", period: "2026 – Present" },
  { role: "Editor (Vacuum Electronics)", journal: "IEEE Transactions on Electron Devices", period: "2016 – 2025" },
];

export const awards = [
  { title: "VEDA-Society Lifetime Achievement Award", year: "2024", note: "" },
  { title: "DRDO Titanium Trophy for MTRDC", year: "2015", note: "For decades of R&D work under his leadership; received by his successor after superannuation." },
  { title: "DRDO Agni Award (as Team Leader)", year: "2013", note: "" },
  { title: "DRDO Agni Award (as Team Leader)", year: "2003", note: "" },
  { title: "IETE Ram Lal Wadhwa Award", year: "", note: "" },
  { title: "IETE-IRSI-83 Award", year: "", note: "" },
  { title: "IETE J.C. Bose Best Paper Award (as Co-author)", year: "", note: "" },
  { title: "CEERI Best Project Award (as Team Leader)", year: "", note: "" },
];

// Research areas inferred only from roles held (Microwave Tube Division, MTRDC, VEDA-S, IEEE ED editorship).
export const researchAreas = [
  { title: "Microwave & Vacuum Electron Devices", text: "Research and development of microwave tubes, from his work at CSIR-CEERI's Microwave Tube Division and as Director of MTRDC-DRDO." },
  { title: "Electron Devices", text: "Scholarly editorial service to IEEE Transactions on Electron Devices and IEEE Electron Device Letters." },
  { title: "Defence R&D Leadership", text: "Decades of leading strategic device development programmes within DRDO." },
];

export type Publication = { title: string; authors: string; venue: string; year: string; link: string; placeholder?: boolean };

// Add publications here. Remove `placeholder: true` entries once real ones are added.
export const publications: Publication[] = [
  { title: "[Publication title — to be added]", authors: "L. Kumar, et al.", venue: "[Journal / Conference]", year: "[Year]", link: "https://orcid.org/0000-0002-7200-8613", placeholder: true },
  { title: "[Publication title — to be added]", authors: "L. Kumar, et al.", venue: "[Journal / Conference]", year: "[Year]", link: "https://orcid.org/0000-0002-7200-8613", placeholder: true },
];

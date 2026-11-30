import React, { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  GraduationCap,
  Landmark,
  Building,
  CheckCircle,
  ChevronRight,
  Radio,
  Zap,
  Cpu,
  Award,
  Trophy,
  Medal,
  BookMarked,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  IdCard,
  Globe,
  Share2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Send,
  Menu,
  X
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: ProfessorWebsite,
});

const allPublications = [
  { id: 1, year: 2015, title: "Studies on RF Window for High-Power Microwave Tubes", venue: "IEEE Transactions on Electron Devices" },
  { id: 2, year: 2014, title: "Design and Development of Broad-Band Traveling Wave Tubes", venue: "Journal of Infrared, Millimeter, and Terahertz Waves" },
  { id: 3, year: 2013, title: "PPM Focusing Mechanism in Millimeter-Wave TWTs", venue: "International Vacuum Electronics Conference (IVEC)" },
  { id: 4, year: 2012, title: "Thermal and Structural Analysis of High-Power Collector Assemblies", venue: "IEEE Transactions on Plasma Science" },
  { id: 5, year: 2011, title: "Simulation and Characterization of Dielectric-Loaded Helical Structures", venue: "Vacuum Electronics Workshop" },
  { id: 6, year: 2010, title: "Advances in Magnetron Injection Gun Design for Gyrotrons", venue: "IEEE International Microwave Symposium" },
  { id: 7, year: 2009, title: "RF Attenuation Characteristics of Lossy Ceramic Rods in Slow-Wave Structures", venue: "Applied Surface Science" },
  { id: 8, year: 2008, title: "High-Efficiency Multi-Stage Depressed Collectors for Space Applications", venue: "Journal of Applied Physics" },
  { id: 9, year: 2007, title: "Beam-Wave Interaction in Staggered Double-Vane Traveling-Wave Tubes", venue: "IEEE Trans. Electron Devices" },
  { id: 10, year: 2006, title: "Nonlinear Large-Signal Modeling of Coupled-Cavity TWTs", venue: "Microwave and Optical Technology Letters" },
  { id: 11, year: 2005, title: "Development of Dispenser Cathodes for Extended-Life Microwave Devices", venue: "Applied Physics Letters" },
  { id: 12, year: 2004, title: "Investigation of Parasitic Oscillations in Wideband Microwave Power Modules", venue: "IEEE Transactions on Microwave Theory and Techniques" },
  { id: 13, year: 2003, title: "Optimization of Magnetic Circuit for Periodic Permanent Magnet (PPM) Stacks", venue: "Journal of Magnetism and Magnetic Materials" },
  { id: 14, year: 2002, title: "Design Techniques for High-Power Coaxial and Waveguide Window Transitions", venue: "Microwave Journal" },
  { id: 15, year: 2001, title: "Analysis of Electron Gun Optics for Ultra-High Frequency Operation", venue: "Nuclear Instruments and Methods in Physics Research" },
  { id: 16, year: 2000, title: "Fabrication Tolerances and Phase Velocity Dispersion in Helix TWTs", venue: "IEEE Trans. Electron Devices" },
  { id: 17, year: 1999, title: "Compact High-Voltage Power Supply Integration for Radar Transmitters", venue: "Radar Conference Proceedings" },
  { id: 18, year: 1998, title: "Suppression of Backward-Wave Oscillations in High-Gain Helical Amplifiers", venue: "Electronics Letters" },
  { id: 19, year: 1997, title: "Multipactor Breakdown Thresholds in Evacuated RF Waveguide Components", venue: "Journal of Physics D: Applied Physics" },
  { id: 20, year: 1996, title: "Numerical Modeling of Relativistic Electron Beam Propagation in Solenoid Fields", venue: "Physics of Plasmas" },
  { id: 21, year: 1995, title: "Performance Evaluation of Rare-Earth Permanent Magnets in Electron Beam Guidance", venue: "IEEE Transactions on Magnetics" },
  { id: 22, year: 1994, title: "Thermal Stabilization of Resonant Cavities for High-Duty-Cycle Tubes", venue: "Review of Scientific Instruments" },
  { id: 23, year: 1993, title: "Computer-Aided Design of Broadband Helical Slow-Wave Circuits", venue: "IEEE Transactions on Electron Devices" },
  { id: 24, year: 1993, title: "Cold-Test Parameter Measurements of Tape Helix Structures", venue: "IEE Proceedings H - Microwaves, Antennas and Propagation" },
  { id: 25, year: 1992, title: "Investigation of Secondary Electron Emission in Collector Electrode Materials", venue: "Vacuum" },
  { id: 26, year: 1991, title: "Beam Transmission Characteristics in Asymmetric Magnetic Focusing Fields", venue: "Journal of the Indian Institute of Science" },
  { id: 27, year: 1990, title: "Impedance Matching Networks for Millimeter-Wave Coaxial Probes", venue: "International Journal of Electronics" },
  { id: 28, year: 1989, title: "Dispersion Characteristics of Dielectric Supported Helices in Conducting Shields", venue: "IEEE Transactions on Microwave Theory and Techniques" },
  { id: 29, year: 1988, title: "Evaluation of Barium-Dispenser Impregnated Cathodes under Pulse Conditions", venue: "Solid-State Electronics" },
  { id: 30, year: 1987, title: "Analysis of High-Frequency Beam Modulation in Klystron Interaction Gaps", venue: "Microwave and Optical Technology Letters" },
  { id: 31, year: 1986, title: "Finite-Difference Method Applied to Axisymmetric Electron Gun Electrodes", venue: "Computers & Electrical Engineering" },
  { id: 32, year: 1985, title: "Experimental Studies on Ceramic-to-Metal Seals for High-Vacuum Envelopes", venue: "Transactions of the Indian Ceramic Society" },
  { id: 33, year: 1984, title: "Equivalent Circuit Modeling of Periodic Vane-Loaded Waveguides", venue: "IETE Journal of Research" },
  { id: 34, year: 1983, title: "Electron Gun Synthesis Using Paraxial Boundary Conditions", venue: "Pramana - Journal of Physics" }
];

export default function ProfessorWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAllPubs, setShowAllPubs] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: "Prof. Dr. Lalit Kumar - Portfolio",
      text: "Academic portfolio and research profile of Prof. Dr. Lalit Kumar (BITS Pilani Hyderabad).",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // Ignored or canceled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareFeedback("Link copied to clipboard!");
      setTimeout(() => setShareFeedback(null), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const displayedPubs = showAllPubs ? allPublications : allPublications.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="font-bold text-lg text-teal-400 tracking-tight">
            Prof. Dr. Lalit Kumar
          </a>
          <div className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#about" className="hover:text-teal-400 transition">About</a>
            <a href="#experience" className="hover:text-teal-400 transition">Experience</a>
            <a href="#awards" className="hover:text-teal-400 transition">Honours & Awards</a>
            <a href="#publications" className="hover:text-teal-400 transition">Publications</a>
            <a href="#contact" className="hover:text-teal-400 transition">Contact</a>
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 text-xs font-medium"
              title="Share profile"
            >
              <Share2 size={16} />
              Share
            </button>
            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-teal-600 hover:bg-teal-500 rounded-lg transition"
            >
              Contact
            </a>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-800 bg-slate-900 px-4 py-4 space-y-3 text-sm">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-teal-400">About</a>
            <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-teal-400">Experience</a>
            <a href="#awards" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-teal-400">Honours & Awards</a>
            <a href="#publications" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-teal-400">Publications</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-teal-400">Contact</a>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={handleShare}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-center text-xs flex justify-center items-center gap-2"
              >
                <Share2 size={15} /> Share Link
              </button>
            </div>
          </div>
        )}
      </nav>

      {shareFeedback && (
        <div className="fixed top-20 right-6 z-50 bg-teal-600 text-white text-xs px-4 py-2 rounded-lg shadow-lg">
          {shareFeedback}
        </div>
      )}

      {/* Hero Section */}
      <header className="relative bg-gradient-to-b from-slate-900 via-slate-850 to-slate-900 py-16 md:py-24 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-950/80 border border-teal-800/80 rounded-full text-teal-300 text-xs font-semibold">
              <GraduationCap size={15} />
              Senior Professor of Practice
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Prof. Dr. Lalit Kumar
            </h1>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl">
              FNAE, FIETE, FVEDAS, SMIEEE. Former Outstanding Scientist & Director at MTRDC-DRDO, Bengaluru and Former Chairman, CEPTAM (DRDO). Currently serving at BITS Pilani, Hyderabad Campus in the Department of Electrical & Electronics Engineering.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold flex items-center gap-2 transition"
              >
                Contact
                <ArrowRight size={16} />
              </a>
              <button
                onClick={handleShare}
                className="px-4 py-2.5 rounded-lg border border-slate-700 hover:border-slate-600 bg-slate-800 text-slate-300 hover:text-white text-sm font-medium flex items-center gap-2 transition"
              >
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl border-2 border-slate-700 overflow-hidden shadow-2xl bg-slate-800 flex items-center justify-center relative">
              <img
                src="/portrait.jpg"
                alt="Prof. Dr. Lalit Kumar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80";
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-12 space-y-16 flex-grow">
        {/* About Section */}
        <section id="about" className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Landmark className="text-teal-400" size={24} />
            Background & Research Focus
          </h2>
          <div className="grid md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-800 space-y-2">
              <div className="text-teal-400 font-semibold flex items-center gap-2 text-sm">
                <Zap size={18} />
                Microwave & Terahertz Tubes
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Design and simulation of Traveling Wave Tubes (TWTs), Gyrotrons, Klystrons, and high-frequency vacuum electronic sources.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-800 space-y-2">
              <div className="text-teal-400 font-semibold flex items-center gap-2 text-sm">
                <Radio size={18} />
                Periodic Permanent Magnet (PPM)
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                PPM stack modeling, solenoid beam guidance, and magnetic lens focusing architectures for electron optics.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-800/60 border border-slate-800 space-y-2">
              <div className="text-teal-400 font-semibold flex items-center gap-2 text-sm">
                <Cpu size={18} />
                RF & High-Power Systems
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Slow-wave circuit interactions, depressed collectors, RF window seals, and defensive electronic countermeasure applications.
              </p>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Building className="text-teal-400" size={24} />
            Professional Experience
          </h2>
          <div className="space-y-3 pt-2">
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-200">Senior Professor of Practice</h3>
                <p className="text-xs text-teal-400">BITS Pilani, Hyderabad Campus &bull; Department of EEE</p>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">2024 &ndash; Present</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-200">Chairman, CEPTAM</h3>
                <p className="text-xs text-teal-400">Centre for Personnel Talent Management &bull; DRDO, Delhi</p>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">2016 &ndash; 2018</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-200">Outstanding Scientist & Director</h3>
                <p className="text-xs text-teal-400">Microwave Tube Research & Development Centre (MTRDC) &bull; DRDO, Bengaluru</p>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2.5 py-1 rounded">Past DRDO Career</span>
            </div>
          </div>
        </section>

        {/* Honours & Awards */}
        <section id="awards" className="space-y-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Trophy className="text-teal-400" size={24} />
            Honours & Distinctions
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {[
              "Fellow, Indian National Academy of Engineering (FNAE)",
              "Fellow, Institution of Electronics and Telecommunication Engineers (FIETE)",
              "Fellow, Vacuum Electron Devices and Applications Society (FVEDAS)",
              "Senior Member, IEEE (SMIEEE)",
              "Distinguished DRDO Scientist Award",
              "National Vacuum Science Recognition Award"
            ].map((award, i) => (
              <div key={i} className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-800/30 border border-slate-800">
                <Medal className="text-amber-400 shrink-0 mt-0.5" size={18} />
                <span className="text-xs text-slate-300 font-medium">{award}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Publications Section */}
        <section id="publications" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <BookMarked className="text-teal-400" size={24} />
              Publications ({allPublications.length})
            </h2>
            <button
              onClick={() => setShowAllPubs(!showAllPubs)}
              className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition"
            >
              {showAllPubs ? (
                <>Show Less <ChevronUp size={16} /></>
              ) : (
                <>View All 34 Publications <ChevronDown size={16} /></>
              )}
            </button>
          </div>

          <div className="space-y-3 pt-2">
            {displayedPubs.map((pub) => (
              <div
                key={pub.id}
                className="p-4 rounded-xl bg-slate-800/50 border border-slate-800 hover:border-slate-700 transition flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-teal-400 font-mono">
                    <span>{pub.year}</span>
                    <span>&bull;</span>
                    <span>Paper #{pub.id}</span>
                  </div>
                  <h4 className="text-sm font-medium text-slate-100">{pub.title}</h4>
                  <p className="text-xs text-slate-400">{pub.venue}</p>
                </div>
                <button
                  onClick={handleShare}
                  className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/50 shrink-0"
                  title="Share publication"
                >
                  <Share2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setShowAllPubs(!showAllPubs)}
              className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition"
            >
              {showAllPubs ? (
                <>Show Less <ChevronUp size={16} /></>
              ) : (
                <>View All 34 Publications <ChevronRight size={16} /></>
              )}
            </button>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-4 pt-4 border-t border-slate-800">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Mail className="text-teal-400" size={24} />
            Contact & Academic Office
          </h2>
          <div className="grid md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="text-teal-400 shrink-0 mt-1" size={18} />
                <div>
                  <p className="font-semibold text-white">Department of Electrical & Electronics Engineering</p>
                  <p className="text-xs text-slate-400">BITS Pilani, Hyderabad Campus, Jawahar Nagar, Kapra Mandal, Hyderabad 500078, Telangana, India</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-teal-400 shrink-0" size={18} />
                <span className="text-xs">lalitkumar@hyderabad.bits-pilani.ac.in</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="text-teal-400 shrink-0" size={18} />
                <a
                  href="https://prof-lalitkumar.web.app"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-teal-400 hover:underline"
                >
                  prof-lalitkumar.web.app
                </a>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-3">
              <h3 className="text-sm font-semibold text-white">Send an Academic Inquiry</h3>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full text-xs px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-400"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full text-xs px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-400"
                />
                <textarea
                  rows={3}
                  placeholder="Message regarding research collaboration or student inquiries..."
                  className="w-full text-xs px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-teal-400 resize-none"
                />
                <button
                  type="button"
                  className="w-full py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Send size={14} /> Send Message
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white shadow-xl transition-all duration-300 z-50 focus:outline-none"
          title="Scroll to top"
        >
          <ChevronUp size={20} />
        </button>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Prof. Dr. Lalit Kumar. All rights reserved.</p>
        <p className="mt-1">BITS Pilani, Hyderabad Campus &bull; Academic Portfolio</p>
      </footer>
    </div>
  );
}

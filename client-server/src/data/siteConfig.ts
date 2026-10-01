export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description?: string;
}

export interface Testimonial {
  name: string;
  category: string;
  content: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  title: string;
  enrollmentNo: string;
  experienceYears: string;
  tagline: string;
  shortBio: string;
  education: Array<{ degree: string; institution: string; year: string }>;
  languages: string[];
  stats: StatItem[];
  practiceAreas: PracticeArea[];
  whyChooseMe: WhyChooseItem[];
  timeline: TimelineItem[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  contact: {
    address: string;
    phone: string;
    phoneRaw: string;
    email: string;
    whatsApp: string;
    whatsAppMessage: string;
    hours: string;
    googleMapsEmbedUrl: string;
  };
  socials: {
    linkedin: string;
    instagram: string;
  };
  disclaimer: string;
  heroImage: string;
}

export const siteConfig: SiteConfig = {
  name: "Adv. Rajesh Kumar Sharma",
  shortName: "Adv. Rajesh Sharma",
  title: "Advocate, High Court of Karnataka & District Courts, Bengaluru",
  enrollmentNo: "KAR/1234/2009",
  experienceYears: "15+",
  tagline: "Trusted legal counsel. Clear advice. Committed representation.",
  shortBio:
    "Adv. Rajesh Kumar Sharma is an advocate with over 15 years of experience across civil, criminal, family, and property matters. Practicing before the High Court of Karnataka and the District Courts of Bengaluru, he is known for careful preparation, honest advice, and clear communication at every stage of a case.",
  education: [
    {
      degree: "LL.B. (Bachelor of Laws)",
      institution: "Demo Law College, Bengaluru",
      year: "2008",
    },
    {
      degree: "B.A. (Bachelor of Arts)",
      institution: "Demo University",
      year: "2005",
    },
  ],
  languages: ["English", "Hindi", "Kannada"],
  stats: [
    { value: "15+", label: "Years of Practice" },
    { value: "1,200+", label: "Cases Handled" },
    { value: "3", label: "Courts Practiced In" },
    { value: "98%", label: "Client Satisfaction" },
  ],
  practiceAreas: [
    {
      id: "criminal-law",
      title: "Criminal Law",
      description:
        "Strategic defense in bail applications, trial court proceedings, revisions, and appeals. Focused on protecting client rights at every legal stage.",
      iconName: "ShieldAlert",
    },
    {
      id: "civil-litigation",
      title: "Civil Litigation",
      description:
        "Experienced representation in property disputes, contract enforcement, recovery suits, and injunction matters across trial and appellate courts.",
      iconName: "Scale",
    },
    {
      id: "family-matrimonial",
      title: "Family & Matrimonial",
      description:
        "Compassionate counsel in divorce proceedings, child custody, alimony disputes, and domestic violence matters with focus on resolution.",
      iconName: "HeartHandshake",
    },
    {
      id: "property-real-estate",
      title: "Property & Real Estate",
      description:
        "Comprehensive title verification, drafting sale deeds, property partition suits, and dispute resolution for land and housing.",
      iconName: "Building2",
    },
    {
      id: "corporate-commercial",
      title: "Corporate & Commercial",
      description:
        "Practical legal assistance for business contracts, partnership disputes, commercial arbitration, and regulatory compliance.",
      iconName: "Briefcase",
    },
    {
      id: "consumer-disputes",
      title: "Consumer Disputes",
      description:
        "Strong representation before Consumer Commissions for deficiency of service, product liability, and unfair trade practices.",
      iconName: "UserCheck",
    },
    {
      id: "cheque-bounce",
      title: "Cheque Bounce (NI Act 138)",
      description:
        "Expert prosecution and defense in dishonor of cheque matters, legal notice issuance, and criminal summary trials.",
      iconName: "FileCheck",
    },
    {
      id: "legal-notices",
      title: "Legal Notices & Documentation",
      description:
        "Precise drafting of legal notices, affidavits, agreements, power of attorney, and representation responses.",
      iconName: "FileText",
    },
  ],
  whyChooseMe: [
    {
      title: "Complete Confidentiality",
      description:
        "Absolute privacy and attorney-client privilege maintained for all consultations and case communications.",
      iconName: "Lock",
    },
    {
      title: "Honest & Practical Advice",
      description:
        "Direct, transparent assessment of case merits without exaggerated promises or outcome guarantees.",
      iconName: "Award",
    },
    {
      title: "Regular Case Updates",
      description:
        "Proactive communication regarding hearing dates, court proceedings, and document submission requirements.",
      iconName: "Clock",
    },
    {
      title: "Experienced Courtroom Advocacy",
      description:
        "Over 15 years of active trial and appellate court experience before trial courts and the High Court.",
      iconName: "Gavel",
    },
  ],
  timeline: [
    {
      year: "2009",
      title: "Enrolled with Bar Council of Karnataka",
      description: "Began judicial apprenticeship and court practice in Bengaluru.",
    },
    {
      year: "2012",
      title: "Began Independent Practice",
      description: "Established independent practice focusing on civil litigation and criminal defense.",
    },
    {
      year: "2016",
      title: "High Court Practice",
      description: "Started appearing regularly before the High Court of Karnataka in writ petitions and appeals.",
    },
    {
      year: "2020",
      title: "Opened Independent Chambers",
      description: "Expanded chambers at MG Road, Bengaluru with dedicated junior advocates and research staff.",
    },
    {
      year: "2024",
      title: "Handled 1,000+ Matters",
      description: "Crossed a significant milestone of successfully representing 1,200+ clients across courts.",
    },
  ],
  testimonials: [
    {
      name: "Priya M.",
      category: "Property Dispute",
      content:
        "Adv. Sharma provided clear, practical advice during our property partition suit. His methodical approach in court brought us immense clarity and peace of mind.",
    },
    {
      name: "Arun K.",
      category: "Cheque Bounce Case",
      content:
        "Professional and very thorough with documentation. He handled my NI Act Section 138 matter efficiently from start to finish.",
    },
    {
      name: "Sneha R.",
      category: "Family Matter",
      content:
        "Approached my family litigation with genuine empathy and legal sharpness. Communication was always prompt and transparent.",
    },
  ],
  faq: [
    {
      question: "How do I book a consultation?",
      answer:
        "You can schedule an appointment by filling out the consultation form on this website, calling our office directly during working hours, or reaching out via WhatsApp.",
    },
    {
      question: "What documents should I bring?",
      answer:
        "Please bring all original documents or legible copies relevant to your matter, including agreements, correspondence, notices, court pleadings, and official ID proof.",
    },
    {
      question: "What are your consultation fees?",
      answer:
        "Consultation fees depend on the nature and complexity of the legal matter. Specific fee details are provided upon initial inquiry prior to confirmation.",
    },
    {
      question: "Do you handle cases outside Bengaluru?",
      answer:
        "Our primary practice is before the High Court of Karnataka and Bengaluru District Courts, but select complex matters across Karnataka are accepted on a case-by-case basis.",
    },
    {
      question: "How long does a typical case take?",
      answer:
        "Timelines vary based on court litigation schedules, nature of the case, and procedural requirements. We provide a transparent evaluation during your consultation.",
    },
    {
      question: "Is my information kept confidential?",
      answer:
        "Yes, absolutely. All communications, documents, and case details shared with our chambers are strictly confidential under advocate-client privilege.",
    },
  ],
  contact: {
    address: "Chamber No. 12, 2nd Floor, Law Chambers, MG Road, Bengaluru, Karnataka 560001",
    phone: "+91 98765 43210",
    phoneRaw: "919876543210",
    email: "contact@advrajeshsharma.in",
    whatsApp: "919876543210",
    whatsAppMessage: "Hello Adv. Sharma, I would like to consult regarding a legal matter.",
    hours: "Mon–Sat, 10:00 AM – 7:00 PM",
    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.97967923485!2d77.6080352758832!3d12.973796815545226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167e42d7212d%3A0x6a0efb3f46f32899!2sM.G.%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },
  socials: {
    linkedin: "https://linkedin.com/in/advrajeshsharma-demo",
    instagram: "https://instagram.com/advrajeshsharma-demo",
  },
  disclaimer:
    "The information on this website is for general informational purposes only and does not constitute legal advice or solicitation. Contacting the advocate through this website does not create an advocate-client relationship.",
  heroImage: "/advocate-portrait.jpg",
};

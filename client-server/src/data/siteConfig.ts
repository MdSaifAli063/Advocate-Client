export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CourtForum {
  title: string;
  subtitle: string;
  description: string;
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

export interface PlatformPillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface LegalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  keyPoints: string[];
}

export interface CaseMilestone {
  date: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface SampleEnquiry {
  refId: string;
  clientName: string;
  matter: string;
  category: string;
  forum: string;
  filingDate: string;
  stage: string;
  stageNumber: number;
  totalStages: number;
  statusBadge: "Active" | "Scheduled" | "Completed" | "In Review";
  date: string;
  lastUpdate: string;
  nextHearingDate?: string;
  benchAssigned?: string;
  documentsVerified: string[];
  milestones: CaseMilestone[];
}

export interface SiteConfig {
  name: string;
  shortName: string;
  qualification: string;
  firmName: string;
  firmSubtitle: string;
  title: string;
  enrollmentNo: string;
  experienceYears: string;
  estYear: string;
  tagline: string;
  shortBio: string;
  courtsOfPractice: CourtForum[];
  education: Array<{ degree: string; institution: string; year: string }>;
  languages: string[];
  stats: StatItem[];
  practiceAreas: PracticeArea[];
  whyChooseMe: WhyChooseItem[];
  timeline: TimelineItem[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  platformPillars: PlatformPillar[];
  articles: LegalArticle[];
  sampleEnquiries: SampleEnquiry[];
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
    youtube: string;
    twitter: string;
    instagram: string;
    facebook: string;
    linkedin: string;
  };
  disclaimer: string;
  heroImage: string;
}

export const siteConfig: SiteConfig = {
  name: "Adv. R. Chidananda Murthy",
  shortName: "R. Chidananda Murthy",
  qualification: "B.A., LL.B.",
  firmName: "RCM LAW CHAMBERS",
  firmSubtitle: "Advocates & Legal Consultants",
  title: "B.A., LL.B. • Advocate High Court | RCM LAW CHAMBERS",
  enrollmentNo: "Karnataka State Bar Council",
  experienceYears: "6–7",
  estYear: "2019",
  tagline:
    "Specialist representation across all Trial Courts, Tribunals, KAT, and the High Court — grounded in diligence, clarity, and committed advocacy.",
  shortBio:
    "Adv. R. Chidananda Murthy (B.A., LL.B.) is an Advocate High Court and the Founder of RCM LAW CHAMBERS — Advocates & Legal Consultants, with 6–7 years of dedicated legal practice. A specialist handling all types of cases across Trial Courts, all Tribunals, KAT, and the High Court.",
  courtsOfPractice: [
    {
      title: "High Court",
      subtitle: "All Types of High Court Matters",
      description:
        "Writ Petitions (Arts. 226/227), Civil & Criminal Appeals, Quashing Petitions, Tax Writs & Revisions.",
    },
    {
      title: "KAT & Appellate Forums",
      subtitle: "Karnataka Administrative & Appellate Tribunal",
      description:
        "Government service disputes, disciplinary challenges, seniority & pension matters, and statutory appeals.",
    },
    {
      title: "All Tribunals",
      subtitle: "Specialized Statutory Forums",
      description:
        "DRT (Banking), Consumer Commissions, Labour Courts, MACT (MVC), GST & Income Tax Appellate Tribunals.",
    },
    {
      title: "All Trial Courts",
      subtitle: "District, Civil & Magistrate Courts",
      description:
        "Original Civil suits, Criminal trials & bail, NI Act Sec. 138 Cheque cases, Family Courts & Commercial suits.",
    },
  ],
  education: [
    {
      degree: "B.A., LL.B.",
      institution: "Bachelor of Arts & Bachelor of Laws",
      year: "2019",
    },
    {
      degree: "Advocate High Court",
      institution: "Karnataka State Bar Council",
      year: "6–7 Yrs Exp.",
    },
  ],
  languages: ["English", "Kannada", "Hindi"],
  stats: [
    { value: "6–7 Yrs", label: "Years Experience" },
    { value: "16+ Areas", label: "All Case Domains" },
    { value: "All Forums", label: "Trial, Tribunals, KAT & HC" },
    { value: "100%", label: "Client Confidentiality" },
  ],
  practiceAreas: [
    {
      id: "civil-law",
      title: "Civil Law",
      description:
        "Comprehensive civil suits for declaration, injunctions, partition, specific performance, money recovery, and execution decrees across Trial and Appellate Courts.",
      iconName: "Scale",
    },
    {
      id: "criminal-law",
      title: "Criminal Law",
      description:
        "Dedicated advocacy in regular and anticipatory bail petitions, magistrate and sessions trials, FIR quashing petitions, and white-collar defense.",
      iconName: "ShieldAlert",
    },
    {
      id: "cheque-cases",
      title: "Cheque Cases (NI Act)",
      description:
        "End-to-end representation in Section 138 Negotiable Instruments Act prosecutions and defense, demand notices, cross-examinations, and settlements.",
      iconName: "FileCheck",
    },
    {
      id: "consumer-matters",
      title: "Consumer Matters",
      description:
        "Representing consumers and businesses before District, State, and National Consumer Commissions for service deficiencies, medical, insurance, and RERA claims.",
      iconName: "UserCheck",
    },
    {
      id: "commercial-matters",
      title: "Commercial Matters",
      description:
        "Contractual enforcement, commercial court litigation, partnership disputes, recovery actions, MSME dues, and commercial arbitrations.",
      iconName: "Briefcase",
    },
    {
      id: "administrative-law",
      title: "Administrative Law",
      description:
        "Challenging arbitrary executive orders, departmental proceedings, public employment disputes, and statutory regulatory actions before KAT and High Court.",
      iconName: "Landmark",
    },
    {
      id: "labour-matters",
      title: "Labour Matters",
      description:
        "Representation before Labour Courts and Industrial Tribunals in wrongful termination, wage recovery, gratuity, PF/ESI, and employment disputes.",
      iconName: "Users",
    },
    {
      id: "family-matrimonial",
      title: "Family & Matrimonial Cases",
      description:
        "Sensitive and firm representation in mutual & contested divorce, maintenance, child custody, restitution of conjugal rights, and domestic violence matters.",
      iconName: "HeartHandshake",
    },
    {
      id: "cyber-crime",
      title: "Cyber Crime Cases",
      description:
        "Legal defense and victim advocacy in IT Act offences, online financial frauds, frozen bank account de-freezing applications, and digital evidence litigation.",
      iconName: "Laptop",
    },
    {
      id: "mvc-cases",
      title: "MVC Cases (Motor Claims)",
      description:
        "Focused representation before Motor Accident Claims Tribunals (MACT) for injury and fatal accident compensation, insurer disputes, and enhancement appeals.",
      iconName: "Car",
    },
    {
      id: "legal-opinion",
      title: "Legal Opinion",
      description:
        "Authoritative written legal opinions on litigation strategy, statutory risk assessment, property title soundness, regulatory compliance, and contracts.",
      iconName: "BookOpen",
    },
    {
      id: "document-verification",
      title: "Document Verification",
      description:
        "Meticulous title scrutiny, 30-year Encumbrance Certificate checks, Mother Deeds, Khata & RTC records, RERA filings, and conveyance agreement vetting.",
      iconName: "SearchCheck",
    },
    {
      id: "gst-income-tax",
      title: "GST & Income Tax Matters",
      description:
        "Drafting replies to show-cause notices, ITC mismatch litigation, assessment appeals, tax tribunal appearances, and writ petitions against tax demands.",
      iconName: "Receipt",
    },
    {
      id: "banking-matters",
      title: "Banking Matters",
      description:
        "DRT & DRAT representation, SARFAESI Act possession/auction challenges, NPA settlement negotiations, mortgage disputes, and financial institution advisory.",
      iconName: "Building2",
    },
    {
      id: "high-court-cases",
      title: "High Court Representation",
      description:
        "All types of High Court litigation including Writ Petitions (Arts. 226 & 227), RFA, MFA, Criminal Appeals, Revisions, and Contempt Petitions.",
      iconName: "Gavel",
    },
    {
      id: "trial-courts-kat-tribunals",
      title: "Trial Courts, KAT & Tribunals",
      description:
        "Complete courtroom appearance across all Trial Courts, Karnataka Administrative/Appellate Tribunal (KAT), and every specialized statutory Tribunal.",
      iconName: "FileText",
    },
  ],
  whyChooseMe: [
    {
      title: "6–7 Years Dedicated Experience",
      description:
        "Hands-on litigation, drafting, and trial advocacy across all Trial Courts, Tribunals, KAT, and the High Court.",
      iconName: "Award",
    },
    {
      title: "All-Round Case Specialization",
      description:
        "Unified counsel across Civil, Criminal, Tax (GST/IT), Banking, Cyber Crime, MVC, Family, Consumer, Labour & Administrative law.",
      iconName: "Gavel",
    },
    {
      title: "Thorough Legal Opinions & Vetting",
      description:
        "Rigorous document verification, title due diligence, and written legal opinions engineered to prevent disputes before they arise.",
      iconName: "Lock",
    },
    {
      title: "Transparent Progress & Privilege",
      description:
        "Strict client confidentiality paired with clear, timely procedural updates across every hearing and filing stage.",
      iconName: "Clock",
    },
  ],
  timeline: [
    {
      year: "2019",
      title: "Commenced Active Legal Practice",
      description:
        "Enrolled with the Karnataka State Bar Council and began rigorous trial advocacy across Civil, Criminal, and Magistrate Courts.",
    },
    {
      year: "2021",
      title: "Expanded to Tribunals & KAT",
      description:
        "Represented clients extensively before Consumer Commissions, Labour Courts, MACT (MVC), Banking DRT, and KAT.",
    },
    {
      year: "2023",
      title: "High Court, Tax & Cyber Litigation",
      description:
        "Broadened appellate practice before the High Court alongside specialized GST, Income Tax, Commercial, and Cyber Crime matters.",
    },
    {
      year: "Present",
      title: "Founder & Lead Counsel — RCM LAW CHAMBERS",
      description:
        "With 6–7 years of experience, leading RCM LAW CHAMBERS in all types of cases, Legal Opinions, and Document Verification across all courts.",
    },
  ],
  testimonials: [
    {
      name: "Priya M.",
      category: "Document Verification & Civil Suit",
      content:
        "Adv. R. Chidananda Murthy at RCM LAW CHAMBERS conducted a thorough document verification and provided an accurate legal opinion that saved us from a serious title dispute.",
    },
    {
      name: "Arun K.",
      category: "Cheque Bounce & Commercial Matter",
      content:
        "Sharp, structured, and responsive throughout our Section 138 NI Act and commercial recovery proceedings in court. Every date and step was communicated clearly.",
    },
    {
      name: "Sneha R.",
      category: "Family & Matrimonial Matter",
      content:
        "RCM LAW CHAMBERS handled my family matter with calm professionalism, complete confidentiality, and clear strategic guidance from start to finish.",
    },
  ],
  faq: [
    {
      question: "Which courts and tribunals does RCM LAW CHAMBERS appear before?",
      answer:
        "Adv. R. Chidananda Murthy and RCM LAW CHAMBERS handle all types of cases across all Trial Courts (City Civil, Magistrate, Sessions, Family & Commercial Courts), all Tribunals (Consumer Commissions, Labour Courts, MACT/MVC, DRT, Tax Tribunals), KAT (Karnataka Administrative & Appellate Tribunal), and the High Court.",
    },
    {
      question: "Do you handle specialized matters like GST, Income Tax, Cyber Crime & Banking?",
      answer:
        "Yes. Along with core Civil, Criminal, Family, and Cheque (NI Act Sec. 138) litigation, our chambers actively handle GST & Income Tax disputes, Cyber Crime & frozen bank account remedies, Banking/DRT/SARFAESI matters, MVC accident claims, Administrative & Labour law.",
    },
    {
      question: "Can I approach RCM LAW CHAMBERS solely for Legal Opinion or Document Verification?",
      answer:
        "Yes. We provide standalone written Legal Opinions and comprehensive property or commercial Document Verification (Mother Deeds, 30-year EC, Khata, RTC, RERA & agreement scrutiny) prior to purchase or investment.",
    },
    {
      question: "How do I book a consultation?",
      answer:
        "You can schedule an appointment by selecting your preferred matter category and time slot using our online booking form, calling our chambers directly, or messaging us on WhatsApp.",
    },
    {
      question: "What documents should I bring for the initial review?",
      answer:
        "Please carry legible copies or originals relevant to your case—such as agreements, statutory notices, GST/Tax orders, bank memos, FIRs/plaints, or property title deeds—along with ID proof.",
    },
    {
      question: "Is my case information kept confidential?",
      answer:
        "Yes, strictly. All facts, financial/tax records, personal documents, and legal strategies shared with RCM LAW CHAMBERS are protected under advocate-client privilege.",
    },
  ],
  platformPillars: [
    {
      id: "website",
      title: "Premium Professional Website",
      description:
        "High-speed, mobile-responsive digital platform representing RCM LAW CHAMBERS with clear statutory compliance.",
      iconName: "Globe",
      badge: "Digital Identity",
    },
    {
      id: "profiles",
      title: "Dedicated Lawyer & Firm Profile",
      description:
        "Complete professional credentials for Adv. R. Chidananda Murthy (6–7 years experience) and multi-forum admissions.",
      iconName: "UserCheck",
      badge: "Credibility",
    },
    {
      id: "showcase",
      title: "All-Case Practice Showcase",
      description:
        "Structured overview across Civil, Criminal, Tax, Banking, Cyber, MVC, Family, Consumer, Labour, Legal Opinion & Verification.",
      iconName: "Briefcase",
      badge: "16+ Domains",
    },
    {
      id: "consultation",
      title: "Online Consultation Requests",
      description:
        "Direct intake portal enabling prospective clients to submit their matter summary with instant tracking reference generation.",
      iconName: "Send",
      badge: "Client Intake",
    },
    {
      id: "appointments",
      title: "Appointment Request Management",
      description:
        "Structured scheduling for in-chamber appointments at RCM LAW CHAMBERS and virtual consultations.",
      iconName: "CalendarClock",
      badge: "Scheduling",
    },
    {
      id: "tracking",
      title: "Enquiry Tracking & Follow-ups",
      description:
        "Real-time case lookup tool providing transparent visibility on document vetting, notices, and court hearing stages.",
      iconName: "SearchCheck",
      badge: "Transparency",
    },
    {
      id: "articles",
      title: "Legal Articles & Blog Section",
      description:
        "Curated legal briefings on GST/Tax notices, Cyber Crime remedies, NI Act cheques, property due diligence, KAT & High Court writs.",
      iconName: "BookOpen",
      badge: "Insights",
    },
    {
      id: "faq",
      title: "Frequently Asked Questions",
      description:
        "Clear answers covering Trial Courts, KAT, Tribunals, High Court jurisdiction, confidentiality, and required records.",
      iconName: "HelpCircle",
      badge: "Client Clarity",
    },
    {
      id: "whatsapp",
      title: "WhatsApp & Contact Integration",
      description:
        "Direct WhatsApp chamber desk, phone & correspondence links, and Google Maps chamber location.",
      iconName: "MessageSquare",
      badge: "Instant Access",
    },
  ],
  articles: [
    {
      id: "property-due-diligence",
      title: "Document Verification & Legal Opinion Checklist Before Real Estate Purchase",
      category: "Document Verification",
      readTime: "5 min read",
      date: "Nov 2026",
      summary:
        "Essential title scrutiny steps conducted at RCM LAW CHAMBERS before buying property, including Mother Deed lineage, 30-year Encumbrance Certificate, Khata, RTC/Pahani, and RERA compliance.",
      keyPoints: [
        "Verifying the 30-year Encumbrance Certificate (EC) for mortgages or court attachments.",
        "Confirming A-Khata / e-Swathu revenue authenticity and tax-paid continuity.",
        "Tracing unbroken Mother Deed devolution and family partition releases.",
        "Issuing a structured Legal Opinion before paying earnest money or executing agreements.",
      ],
    },
    {
      id: "cheque-bounce-138",
      title: "Navigating Cheque Cases & Banking Recovery Under Section 138 NI Act",
      category: "Commercial & Banking",
      readTime: "6 min read",
      date: "Oct 2026",
      summary:
        "A procedural guide to bank dishonour memos, mandatory 30-day statutory notices, 15-day cure periods, and Magistrate Trial Court complaints.",
      keyPoints: [
        "Issuing the mandatory Section 138 demand notice within 30 days of return memo.",
        "Computing the statutory 15-day drawer payment window and limitation period.",
        "Jurisdiction rules before ACMM / Magistrate Trial Courts based on payee branch.",
        "Interim compensation (up to 20%) under Section 143A NI Act during trial.",
      ],
    },
    {
      id: "gst-income-tax-notices",
      title: "Handling GST & Income Tax Show-Cause Notices: Appeals & High Court Writ Remedies",
      category: "Taxation Law",
      readTime: "6 min read",
      date: "Nov 2026",
      summary:
        "Strategic roadmap for taxpayers and businesses responding to GST DRC-01 notices, Input Tax Credit (ITC) mismatches, Section 148 Income Tax reassessments, and appellate remedies.",
      keyPoints: [
        "Drafting reasoned factual and statutory replies with reconciled GSTR-2B/3B ledgers.",
        "Asserting natural justice rights to personal hearing prior to adjudication orders.",
        "Filing statutory appeals before Appellate Authorities and Tax Tribunals within limitation.",
        "Invoking High Court Writ jurisdiction under Article 226 in jurisdictional error cases.",
      ],
    },
    {
      id: "cyber-crime-bank-freeze",
      title: "Cyber Crime Defense & Bank Account De-Freezing Remedies Under IT Act & BNSS",
      category: "Cyber Crime",
      readTime: "5 min read",
      date: "Oct 2026",
      summary:
        "Immediate legal steps when bank accounts face lien or freeze orders due to cyber crime complaints, along with defense strategies against wrongful digital transaction allegations.",
      keyPoints: [
        "Obtaining statutory freeze details and cyber complaint acknowledgement references.",
        "Demonstrating bona fide commercial/P2P consideration with KYC & invoice proof.",
        "Filing applications before jurisdictional Magistrate Courts for account de-freezing.",
        "Safeguarding digital evidence under Section 63 BSA / Section 65B Evidence Act.",
      ],
    },
    {
      id: "administrative-kat-service",
      title: "Administrative Law & KAT Proceedings: Service Disputes, Transfers & Inquiries",
      category: "Administrative Law",
      readTime: "7 min read",
      date: "Sep 2026",
      summary:
        "Procedural insights into challenging arbitrary transfer orders, departmental disciplinary penalties, promotion supersession, and pension withholdings before KAT and the High Court.",
      keyPoints: [
        "Strict adherence to limitation timelines for filing Original Applications before KAT.",
        "Scrutinizing procedural fairness and proportionality in departmental inquiries.",
        "Seeking interim stay orders against premature transfers or recovery notices.",
        "High Court judicial review against KAT orders under Articles 226 & 227.",
      ],
    },
    {
      id: "anticipatory-bail-guidelines",
      title: "Criminal Law Safeguards: Anticipatory & Regular Bail Strategy in Trial & High Courts",
      category: "Criminal Law",
      readTime: "7 min read",
      date: "Sep 2026",
      summary:
        "Understanding pre-arrest and regular bail protections under BNSS / CrPC, quashing petitions for civil-turned-criminal disputes, and safeguarding personal liberty.",
      keyPoints: [
        "Demonstrating reasonable apprehension of arrest and cooperation with investigation.",
        "Distinguishing commercial/matrimonial disputes improperly given criminal colour.",
        "Complying with Sessions and High Court bail bond & surety conditions.",
        "Seeking FIR quashing under Section 528 BNSS / Section 482 CrPC.",
      ],
    },
    {
      id: "mutual-consent-divorce",
      title: "Family & Matrimonial Cases: Mutual Consent Divorce, Custody & Maintenance Rights",
      category: "Family Law",
      readTime: "5 min read",
      date: "Aug 2026",
      summary:
        "Structured guidance on Family Court proceedings covering Section 13B mutual divorce, alimony settlements, child custody, and protection in contested matrimonial cases.",
      keyPoints: [
        "Drafting comprehensive Memoranda of Settlement covering alimony and custody.",
        "Applying Supreme Court guidelines to seek waiver of the 6-month cooling-off period.",
        "Presenting fair income & asset affidavits in maintenance proceedings.",
        "Prioritizing mediation and child welfare in visitation arrangements.",
      ],
    },
    {
      id: "mvc-labour-tribunal-claims",
      title: "MVC Motor Accident Compensation & Labour Court Claims: Protecting Statutory Entitlements",
      category: "Tribunals & MVC",
      readTime: "6 min read",
      date: "Jul 2026",
      summary:
        "How injured claimants and employees pursue fair compensation before Motor Accident Claims Tribunals (MACT) and Labour Courts, plus High Court enhancement appeals.",
      keyPoints: [
        "Calculating multiplier-based loss of future income, medical bills & disability ratings.",
        "Challenging insurer defenses on policy breach or contributory negligence.",
        "Filing wrongful termination, back-wages, and gratuity claims before Labour Tribunals.",
        "Pursuing Miscellaneous First Appeals (MFA) in High Court for enhanced awards.",
      ],
    },
    {
      id: "consumer-rights-rera",
      title: "Consumer Disputes & Banking/DRT Remedies: Protecting Homebuyers & Borrowers",
      category: "Consumer Law",
      readTime: "6 min read",
      date: "Jun 2026",
      summary:
        "Practical legal remedies before Consumer Commissions, RERA, and Debt Recovery Tribunals (DRT) against deficient services, developer delays, and coercive SARFAESI actions.",
      keyPoints: [
        "Claiming compensation and interest for deficient services and delayed possession.",
        "Challenging defective SARFAESI Rule 8(1)/13(2) notices before the DRT within 45 days.",
        "Distinguishing pecuniary jurisdiction across District, State & National Commissions.",
        "Enforcing Consumer Commission orders through execution petitions.",
      ],
    },
  ],
  sampleEnquiries: [
    {
      refId: "RCM-2026-119",
      clientName: "Meera & Associates (M/s GreenTech)",
      matter: "Commercial Contract Breach & GST Input Credit Dispute",
      category: "Commercial & Tax Litigation",
      forum: "Commercial Trial Court & High Court Jurisdiction",
      filingDate: "15 Nov 2026",
      stage: "Statutory Legal Notice Dispatched",
      stageNumber: 3,
      totalStages: 5,
      statusBadge: "Active",
      date: "26 Nov 2026",
      lastUpdate: "Notice served via registered post. Awaiting 15-day response window.",
      nextHearingDate: "12 Dec 2026 (Statutory Cure Expiry)",
      benchAssigned: "RCM LAW CHAMBERS — Pre-Institution Commercial Action",
      documentsVerified: [
        "Master Services Agreement & Purchase Orders",
        "Unpaid Deliverable Invoices & GSTR-2B Ledger",
        "Pre-litigation Correspondence Audit Trail",
        "Audited Statement of Accounts",
      ],
      milestones: [
        {
          date: "15 Nov 2026",
          title: "Intake & Retainer Conference",
          description: "Consultation completed at RCM LAW CHAMBERS. Claim quantum verified.",
          completed: true,
        },
        {
          date: "19 Nov 2026",
          title: "Document Verification & Legal Opinion",
          description: "Contractual breach clauses and GST ledger compliance reviewed.",
          completed: true,
        },
        {
          date: "26 Nov 2026",
          title: "Statutory Demand Notice Dispatched",
          description: "Comprehensive 15-day notice dispatched via Registered Post A/D & Speed Post.",
          completed: true,
        },
        {
          date: "12 Dec 2026",
          title: "Pre-Institution Mediation / Suit Filing",
          description: "Institution of commercial recovery suit upon expiry of cure period.",
          completed: false,
        },
        {
          date: "Pending",
          title: "Commercial Court Summons & Relief",
          description: "Court summons & application for interim attachment.",
          completed: false,
        },
      ],
    },
    {
      refId: "RCM-2026-104",
      clientName: "S. Venkatesh & Family",
      matter: "Property Document Verification & Written Legal Opinion",
      category: "Legal Opinion & Document Verification",
      forum: "Sub-Registrar Archive & Revenue Records",
      filingDate: "04 Nov 2026",
      stage: "Final Legal Opinion & Search Certificate Dispatched",
      stageNumber: 5,
      totalStages: 5,
      statusBadge: "Completed",
      date: "28 Nov 2026",
      lastUpdate: "30-year EC, Mother Deeds & Khata examined. Final signed Legal Opinion delivered.",
      nextHearingDate: "Completed & Archived at RCM LAW CHAMBERS",
      benchAssigned: "Document Verification Wing — RCM LAW CHAMBERS",
      documentsVerified: [
        "30-Year Encumbrance Certificate (EC Form 15)",
        "Certified Parent / Mother Deeds Chain",
        "A-Khata Extract & Tax Paid Receipts",
        "Approved Layout Sanction & RTC/Pahani",
      ],
      milestones: [
        {
          date: "04 Nov 2026",
          title: "Document Submission",
          description: "Client submitted property deed set for comprehensive verification.",
          completed: true,
        },
        {
          date: "12 Nov 2026",
          title: "Sub-Registrar Index Verification",
          description: "Verified encumbrances and registration flow across index volumes.",
          completed: true,
        },
        {
          date: "20 Nov 2026",
          title: "Revenue & Municipal Audit",
          description: "Verified genuine Khata and revenue mutation records.",
          completed: true,
        },
        {
          date: "28 Nov 2026",
          title: "Signed Legal Opinion Issued",
          description: "Adv. R. Chidananda Murthy issued formal written Search & Title Opinion.",
          completed: true,
        },
        {
          date: "28 Nov 2026",
          title: "Verification Complete",
          description: "Sale Agreement vetted and transaction cleared safely.",
          completed: true,
        },
      ],
    },
    {
      refId: "RCM-2026-132",
      clientName: "Rohan K.",
      matter: "Cheque Bounce (Sec. 138 NI Act) & Cyber Bank Lien Relief",
      category: "Cheque Cases & Banking / Cyber Law",
      forum: "Magistrate Trial Court (ACMM)",
      filingDate: "08 Oct 2026",
      stage: "Court Hearing Listed & Summons Served",
      stageNumber: 4,
      totalStages: 5,
      statusBadge: "Scheduled",
      date: "24 Nov 2026",
      lastUpdate: "Summons served on accused. Listed before Magistrate Trial Court on 08 Dec.",
      nextHearingDate: "08 Dec 2026, 11:30 AM",
      benchAssigned: "Trial Court — Additional Chief Metropolitan Magistrate",
      documentsVerified: [
        "Original Dishonoured Cheque & Bank Return Memo",
        "Section 138 Statutory Demand Notice & Postal A/D",
        "Account Statement & Transaction KYC Proof",
        "Sworn Evidence by way of Affidavit",
      ],
      milestones: [
        {
          date: "08 Oct 2026",
          title: "Statutory Notice Served",
          description: "Demand notice issued strictly within 30 days of bank memo.",
          completed: true,
        },
        {
          date: "28 Oct 2026",
          title: "Complaint Registered in Trial Court",
          description: "Private complaint drafted and filed before Magistrate Court.",
          completed: true,
        },
        {
          date: "10 Nov 2026",
          title: "Cognizance & Process Issued",
          description: "Adv. R. Chidananda Murthy presented preliminary evidence; summons ordered.",
          completed: true,
        },
        {
          date: "24 Nov 2026",
          title: "Summons Executed",
          description: "Summons served and return report filed with court registry.",
          completed: true,
        },
        {
          date: "08 Dec 2026",
          title: "Accused Appearance & Plea",
          description: "Listed for plea recording, Section 143A application & cross-examination.",
          completed: false,
        },
      ],
    },
    {
      refId: "RCM-2026-145",
      clientName: "Ananya S.",
      matter: "Family Settlement, Matrimonial Partition & MVC Compensation",
      category: "Family, Civil & MACT Tribunal",
      forum: "City Civil / Family Court & MACT Tribunal",
      filingDate: "20 Nov 2026",
      stage: "Document Review & Pleading Drafting",
      stageNumber: 2,
      totalStages: 5,
      statusBadge: "In Review",
      date: "29 Nov 2026",
      lastUpdate: "Chamber conference held. Genealogical & tribunal records compiled.",
      nextHearingDate: "05 Dec 2026 (Chamber Conference)",
      benchAssigned: "Pre-Filing Stage — RCM LAW CHAMBERS",
      documentsVerified: [
        "Certified Genealogical Tree & RTC Extracts",
        "Marriage & Financial Disclosure Statements",
        "Mediation Proposal Draft",
      ],
      milestones: [
        {
          date: "20 Nov 2026",
          title: "Chamber Consultation",
          description: "Coparcenary and family entitlements evaluated carefully.",
          completed: true,
        },
        {
          date: "29 Nov 2026",
          title: "Revenue & Statutory Records Vetted",
          description: "Certified extracts and factual annexures verified.",
          completed: true,
        },
        {
          date: "05 Dec 2026",
          title: "Petition & Interim Application Drafting",
          description: "Finalizing pleadings for Family / Civil Trial Court presentation.",
          completed: false,
        },
        {
          date: "Pending",
          title: "Court Filing & Notice",
          description: "Filing petition and caveat check before Trial Court.",
          completed: false,
        },
        {
          date: "Pending",
          title: "Interim Hearing",
          description: "Pressing interim application for protection & maintenance.",
          completed: false,
        },
      ],
    },
    {
      refId: "RCM-2026-160",
      clientName: "Aditya Narayan",
      matter: "Administrative Service Challenge (KAT) & High Court Writ (Art. 226)",
      category: "Administrative Law, KAT & High Court",
      forum: "High Court & Karnataka Administrative Tribunal (KAT)",
      filingDate: "25 Nov 2026",
      stage: "Petition E-Filed & Listed for Preliminary Motion",
      stageNumber: 4,
      totalStages: 5,
      statusBadge: "Scheduled",
      date: "30 Nov 2026",
      lastUpdate: "Registry objections cleared. Listed for urgent interim stay motion.",
      nextHearingDate: "04 Dec 2026, 10:30 AM",
      benchAssigned: "High Court Bench / KAT Representation",
      documentsVerified: [
        "Impugned Administrative / Department Order",
        "Service Record & Representation Acknowledgements",
        "Urgent Interim Stay Application & Affidavit",
      ],
      milestones: [
        {
          date: "25 Nov 2026",
          title: "Urgent Instructions Received",
          description: "Impugned administrative action examined for natural justice violation.",
          completed: true,
        },
        {
          date: "27 Nov 2026",
          title: "Writ / KAT Application Formulated",
          description: "Grounds settled under Administrative Law & Article 226 principles.",
          completed: true,
        },
        {
          date: "30 Nov 2026",
          title: "Registry Clearance & Numbering",
          description: "Office objections cleared and docket number assigned.",
          completed: true,
        },
        {
          date: "04 Dec 2026",
          title: "Motion Hearing for Stay",
          description: "Adv. R. Chidananda Murthy to argue interim stay before the Bench.",
          completed: false,
        },
        {
          date: "Pending",
          title: "Final Hearing & Disposal",
          description: "Consideration of state statement of objections and final orders.",
          completed: false,
        },
      ],
    },
  ],
  contact: {
    address: "2nd Floor, Opp. Shrike Bus Stop, K.S. Town, Bengaluru – 560060",
    phone: "+91 90352 11338",
    phoneRaw: "919035211338",
    email: "rclawchambers33@gmail.com",
    whatsApp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919035211338",
    whatsAppMessage:
      "Hello Adv. R. Chidananda Murthy (RCM LAW CHAMBERS), I would like to consult regarding a legal matter.",
    hours: "Mon–Sat, 10:00 AM – 7:00 PM",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=K.S.+Town,+Bengaluru+560060&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  socials: {
    youtube: "https://youtube.com/@rcmlawchambers",
    twitter: "https://x.com/rcmlawchambers",
    instagram: "https://instagram.com/rcmlawchambers",
    facebook: "https://facebook.com/rcmlawchambers",
    linkedin: "https://linkedin.com/in/rcm-law-chambers",
  },
  disclaimer:
    "Under the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising. This digital platform of RCM LAW CHAMBERS (Adv. R. Chidananda Murthy) is intended solely for informational purposes to provide professional background to existing clients or persons seeking legal representation on their own accord.",
  heroImage: "/advocate-portrait.jpg",
};

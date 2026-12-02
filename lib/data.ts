// ================================================================
// SCHOOL DATA — replace placeholders with real content
// ================================================================

export const SCHOOL_INFO = {
  name: "Rana Pratap Hr Sec School",
  fullName: "Rana Pratap Higher Secondary School",
  medium: "English Medium",
  shortName: "RPHSS",
  city: "Ghaziabad",
  tagline: "Building Bright Minds, Strong Values & Better Futures.",
  established: "2005",
  affiliation: "Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP)",
  address: "[School Address], Ghaziabad, Uttar Pradesh — [PIN Code]",
  phone: "+91 [Contact Number]",
  whatsapp: "+91 [WhatsApp Number]",
  email: "info@ranapratapschool.edu.in",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d placeholder",
  timings: "Mon – Sat: 8:00 AM to 2:30 PM",
  socialMedia: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    twitter: "#",
  },
};

export const NOTICES = [
  {
    id: "1",
    title: "Annual Examination Schedule 2026",
    category: "examination",
    date: "2026-11-25",
    description:
      "The annual examination for all classes will commence from [Date]. Students are advised to check their time tables carefully.",
    pinned: true,
    hasAttachment: true,
    attachmentUrl: "#",
  },
  {
    id: "2",
    title: "Admission Open for Session 2026–27",
    category: "admission",
    date: "2026-11-20",
    description:
      "Applications are invited for admission to Classes 1 to 12 for the academic session 2026–27. Last date to apply: [Date].",
    pinned: true,
    hasAttachment: false,
    attachmentUrl: null,
  },
  {
    id: "3",
    title: "Winter Break Holiday Notice",
    category: "holiday",
    date: "2026-11-18",
    description:
      "The school will remain closed from [Date] to [Date] on account of Winter Break. School will reopen on [Date].",
    pinned: false,
    hasAttachment: false,
    attachmentUrl: null,
  },
  {
    id: "4",
    title: "Annual Sports Day – Registration Open",
    category: "event",
    date: "2026-11-15",
    description:
      "Annual Sports Day will be held on [Date]. Students wishing to participate must register with their respective class teachers by [Date].",
    pinned: false,
    hasAttachment: true,
    attachmentUrl: "#",
  },
  {
    id: "5",
    title: "Parent–Teacher Meeting Schedule",
    category: "academic",
    date: "2026-11-10",
    description:
      "Parent–Teacher Meeting for Classes 9 to 12 will be held on [Date] from 10:00 AM to 1:00 PM. Parents are requested to attend.",
    pinned: false,
    hasAttachment: false,
    attachmentUrl: null,
  },
  {
    id: "6",
    title: "Fee Submission Reminder – Last Date",
    category: "academic",
    date: "2026-11-05",
    description:
      "This is a reminder that the last date for fee submission for the current term is [Date]. Late fees will be applicable thereafter.",
    pinned: false,
    hasAttachment: false,
    attachmentUrl: null,
  },
  {
    id: "7",
    title: "Republic Day Programme – Rehearsal Schedule",
    category: "event",
    date: "2026-11-02",
    description:
      "Rehearsals for the Republic Day Cultural Programme will begin from [Date]. Selected students will be informed by their teachers.",
    pinned: false,
    hasAttachment: false,
    attachmentUrl: null,
  },
  {
    id: "8",
    title: "Inter-School Science Competition",
    category: "event",
    date: "2026-10-28",
    description:
      "Rana Pratap Higher Secondary School will host an inter-school science competition on [Date]. Interested students may contact the Science Department.",
    pinned: false,
    hasAttachment: true,
    attachmentUrl: "#",
  },
];

export const NOTICE_CATEGORIES = [
  { value: "all", label: "All Notices" },
  { value: "examination", label: "Examinations" },
  { value: "admission", label: "Admissions" },
  { value: "holiday", label: "Holidays" },
  { value: "event", label: "Events" },
  { value: "academic", label: "Academic" },
];

export const FEE_STRUCTURE = [
  {
    class: "Class 1 – 2",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
  {
    class: "Class 3 – 5",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
  {
    class: "Class 6 – 8",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
  {
    class: "Class 9 – 10",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
  {
    class: "Class 11 – 12 (Arts)",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
  {
    class: "Class 11 – 12 (Science)",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
  {
    class: "Class 11 – 12 (Commerce)",
    admissionFee: "[₹ Amount]",
    tuitionFee: "[₹ Per Month]",
    annualCharges: "[₹ Amount]",
    examFee: "[₹ Amount]",
    total: "[₹ Amount]",
  },
];

export const FACILITIES = [
  {
    id: "smart-classrooms",
    title: "Smart Classrooms",
    description:
      "Modern interactive smart boards, digital learning aids and well-lit, ventilated classrooms designed to enhance engagement and understanding.",
    icon: "Monitor",
    color: "navy",
  },
  {
    id: "library",
    title: "Library",
    description:
      "A well-stocked library with thousands of books, reference materials, periodicals and digital resources for students and teachers.",
    icon: "BookOpen",
    color: "green",
  },
  {
    id: "science-lab",
    title: "Science Laboratories",
    description:
      "Fully equipped Physics, Chemistry and Biology laboratories where students gain practical, hands-on scientific experience.",
    icon: "Flask",
    color: "navy",
  },
  {
    id: "computer-lab",
    title: "Computer Laboratory",
    description:
      "A state-of-the-art computer lab with high-speed internet, modern hardware and comprehensive software for digital literacy.",
    icon: "Laptop",
    color: "green",
  },
  {
    id: "sports",
    title: "Sports Facilities",
    description:
      "Indoor and outdoor sports facilities including cricket, volleyball, kabaddi and athletics tracks that promote physical fitness.",
    icon: "Trophy",
    color: "navy",
  },
  {
    id: "playground",
    title: "Playground",
    description:
      "Spacious and safe playground areas allowing students to participate in recreational activities and outdoor play.",
    icon: "Trees",
    color: "green",
  },
  {
    id: "transport",
    title: "Transportation",
    description:
      "Safe and reliable school bus service covering major routes, ensuring secure commuting for students every day.",
    icon: "Bus",
    color: "navy",
  },
  {
    id: "water",
    title: "Clean Drinking Water",
    description:
      "Purified and safe drinking water facilities available throughout the school campus for all students and staff.",
    icon: "Droplets",
    color: "green",
  },
  {
    id: "meditation",
    title: "Meditation Centre",
    description:
      "A peaceful, dedicated meditation centre where students practice mindfulness, breathing exercises and concentration activities.",
    icon: "Sparkles",
    color: "navy",
  },
  {
    id: "cultural",
    title: "Cultural Activity Space",
    description:
      "A multipurpose cultural hall for annual functions, drama, dance, Ramayana programmes and other creative performances.",
    icon: "Music",
    color: "green",
  },
  {
    id: "campus",
    title: "Safe Campus",
    description:
      "CCTV-monitored, secure campus with trained staff ensuring a safe, respectful and positive environment for every student.",
    icon: "Shield",
    color: "navy",
  },
];

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "annual-functions", label: "Annual Functions" },
  { id: "cultural-events", label: "Cultural Programmes" },
  { id: "independence-day", label: "Independence Day" },
  { id: "republic-day", label: "Republic Day" },
  { id: "festivals", label: "Festivals" },
  { id: "school-events", label: "School Events" },
  { id: "meditation", label: "Meditation & Yoga" },
  { id: "sports", label: "Sports Day" },
  { id: "achievements", label: "Achievements" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "classroom", label: "Classroom Activities" },
];

export const TESTIMONIALS = [
  {
    id: "1",
    name: "[Parent Name]",
    role: "Parent of Class 10 Student",
    text:
      "Rana Pratap Higher Secondary School has transformed my child. The focus on character building, meditation and academic excellence is truly unique. We are proud parents.",
    image: null,
  },
  {
    id: "2",
    name: "[Parent Name]",
    role: "Parent of Class 8 Student",
    text:
      "The school's approach to holistic education, combining academics with Indian cultural values and mindfulness, has had a remarkable positive impact on our child's development.",
    image: null,
  },
  {
    id: "3",
    name: "[Parent Name]",
    role: "Parent of Class 12 Student",
    text:
      "Excellent teachers, a disciplined environment and genuine care for students' emotional well-being. Our child has grown tremendously in confidence and academic performance.",
    image: null,
  },
];

export const SCHOOL_TIMELINE = [
  {
    year: "2005",
    title: "School Founded",
    description:
      "Rana Pratap Higher Secondary School was established with a vision to provide quality education rooted in Indian values.",
  },
  {
    year: "2008",
    title: "UP Board Affiliation",
    description:
      "Received full affiliation from the Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP), enabling Classes 9 to 12.",
  },
  {
    year: "2012",
    title: "Meditation Centre Inauguration",
    description:
      "Launched one of the region's first dedicated student meditation and wellness centres in a school setting.",
  },
  {
    year: "2015",
    title: "Smart Classroom Initiative",
    description:
      "Introduced smart classrooms with interactive boards and digital learning tools across all senior classes.",
  },
  {
    year: "2018",
    title: "Ramayana Cultural Programme",
    description:
      "Formally launched the Ramayana Cultural Learning Initiative, integrating values education into the curriculum.",
  },
  {
    year: "2022",
    title: "Sports Excellence Award",
    description:
      "Recognised for outstanding contribution to sports education at the district level.",
  },
  {
    year: "2024",
    title: "Holistic Education Charter",
    description:
      "Adopted a comprehensive Holistic Education Charter reaffirming commitment to academics, wellness and character.",
  },
];

import { AIAgent, Building, FacultyMember, ClassItem, CampusEvent, BusRoute, HostelInfo, EmergencyContact } from '../types';

export const AI_AGENTS: AIAgent[] = [
  {
    id: 'master',
    name: 'Master OS Core',
    role: 'Central Dispatcher & Master Neural Core',
    description: 'Master AI Operating System that orchestrates all sub-agents (Hostel AI, Transport AI, Nav AI, etc.), routes user queries, and manages inter-agent workflow pipelines.',
    status: 'Online',
    responseTime: '4ms',
    tasksCompleted: 42890,
    health: 99.8,
    icon: 'Cpu',
    color: 'from-cyan-500 to-blue-600',
    accent: '#06B6D4',
    capabilities: ['Query Synthesis', 'Agent Delegation', 'Global Context Aware', 'Predictive Pre-fetch', 'Multi-Agent Workflow Chain'],
    modelVersion: 'v4.2-Orchestrator-FT',
    epochsTrained: 50,
    accuracyScore: 99.8,
    systemPrompt: 'You are Master OS Core. Deconstruct input intent, synthesize telemetry from Hostel AI, Transport AI, Navigation AI, and dispatch unified multi-agent responses.',
    knowledgeDataset: 'CampusKnights Core Neural Pipeline v4.2',
    isCustomTrained: true
  },
  {
    id: 'nav',
    name: 'Navigation AI',
    role: 'Spatial Pathfinding & 3D Radar',
    description: 'Calculates micro-elevation walking routes, shuttle routing, and indoor building wayfinding in real-time.',
    status: 'Working...',
    responseTime: '12ms',
    tasksCompleted: 18450,
    health: 98.9,
    icon: 'Compass',
    color: 'from-blue-500 to-indigo-600',
    accent: '#3B82F6',
    capabilities: ['3D Indoor Navigation', 'Crowd Heatmaps', 'Elevation Optimization', 'ADA Accessible Paths'],
    modelVersion: 'v3.8-SpatialNet',
    epochsTrained: 35,
    accuracyScore: 98.9,
    systemPrompt: 'Optimize 3D indoor and outdoor walking paths based on elevation maps, real-time foot-traffic density, and weather conditions.',
    knowledgeDataset: 'LiDAR Spatial Map Data & Building Schematics 2026',
    isCustomTrained: true
  },
  {
    id: 'faculty',
    name: 'Faculty AI',
    role: 'Academic Directory & Office Hours',
    description: 'Tracks professor live location status, syllabus sync, publication digests, and automated meeting slots.',
    status: 'Online',
    responseTime: '18ms',
    tasksCompleted: 9320,
    health: 99.4,
    icon: 'GraduationCap',
    color: 'from-purple-500 to-pink-600',
    accent: '#8B5CF6',
    capabilities: ['Office Hour Matcher', 'Research Paper QA', 'Professor Availability Predictor'],
    modelVersion: 'v2.9-AcademicRAG',
    epochsTrained: 28,
    accuracyScore: 99.1,
    systemPrompt: 'Provide instant access to faculty office hours, research domain insights, and automated slot reservation management.',
    knowledgeDataset: 'University Faculty Directory & Publication Corpus v2',
    isCustomTrained: false
  },
  {
    id: 'schedule',
    name: 'Schedule AI',
    role: 'Calendar Sync & Attendance Ring',
    description: 'Manages class timetables, exam countdowns, attendance threshold safety, and study slot optimization.',
    status: 'Thinking...',
    responseTime: '9ms',
    tasksCompleted: 31200,
    health: 100,
    icon: 'Calendar',
    color: 'from-emerald-400 to-teal-600',
    accent: '#10B981',
    capabilities: ['Bunk Safety Predictor', 'Exam Study Planner', 'Cross-Calendar Sync'],
    modelVersion: 'v3.5-ChronoSync',
    epochsTrained: 40,
    accuracyScore: 99.7,
    systemPrompt: 'Track course attendance safety buffers, issue low-attendance alerts, and calculate optimized revision schedules.',
    knowledgeDataset: 'Academic Timetable & Attendance Telemetry v3',
    isCustomTrained: true
  },
  {
    id: 'event',
    name: 'Event AI',
    role: 'Campus Life & AI Compatibility',
    description: 'Discovers hackathons, workshops, and esports tournaments matching your skills with percentage confidence.',
    status: 'Online',
    responseTime: '15ms',
    tasksCompleted: 12400,
    health: 97.5,
    icon: 'Sparkles',
    color: 'from-amber-400 to-orange-600',
    accent: '#F59E0B',
    capabilities: ['Skill Match Algorithm', 'Team Formation Agent', 'Automated Ticket RSVP'],
    modelVersion: 'v2.1-RecSys',
    epochsTrained: 24,
    accuracyScore: 97.5,
    systemPrompt: 'Recommend high-impact campus events, hackathons, and tech talks aligned with student skill vectors.',
    knowledgeDataset: 'Campus Life Event Stream & Skill Vectors 2026',
    isCustomTrained: false
  },
  {
    id: 'transport',
    name: 'Transport AI',
    role: 'Live Shuttle Radar & EV Fleet Agent',
    description: 'Predicts shuttle bus arrival times down to the second and monitors seat capacity via visual sensors.',
    status: 'Working...',
    responseTime: '8ms',
    tasksCompleted: 24100,
    health: 99.1,
    icon: 'Bus',
    color: 'from-cyan-400 to-blue-500',
    accent: '#06B6D4',
    capabilities: ['Live GPS Telemetry', 'Seat Occupancy Sensor', 'On-Demand Shuttle Request', 'Route ETA Prediction'],
    modelVersion: 'v4.0-FleetRadar',
    epochsTrained: 45,
    accuracyScore: 99.4,
    systemPrompt: 'Monitor campus shuttle telemetry, seat occupancy vision models, and dispatch on-demand EV shuttles.',
    knowledgeDataset: 'EV Fleet GPS Telemetry & Sensor Stream v4',
    isCustomTrained: true
  },
  {
    id: 'hostel',
    name: 'Hostel AI (Gostel AI)',
    role: 'Smart Living & Mess Nutri-Radar',
    description: 'Manages hostel living, laundry machine availability timers, room maintenance tickets, and mess nutritional macros.',
    status: 'Online',
    responseTime: '22ms',
    tasksCompleted: 15600,
    health: 98.2,
    icon: 'Home',
    color: 'from-pink-500 to-rose-600',
    accent: '#EC4899',
    capabilities: ['Washer Live Timer', 'Macro Nutrient Tracker', 'Roommate Match Index', 'Maintenance SOS'],
    modelVersion: 'v3.4-GostelSmartLiving',
    epochsTrained: 32,
    accuracyScore: 98.6,
    systemPrompt: 'Provide real-time updates on hostel washers/dryers, daily mess nutrition macros, and log maintenance tickets.',
    knowledgeDataset: 'Hostel Smart Living Telemetry & Mess Menu Data v3',
    isCustomTrained: true
  },
  {
    id: 'emergency',
    name: 'Emergency AI',
    role: '24/7 Campus Guardian & SOS Sentinel',
    description: 'Instantly dispatches security & medical assistance with precise 3D indoor GPS coordinates upon SOS trigger.',
    status: 'Online',
    responseTime: '2 realm-ms',
    tasksCompleted: 450,
    health: 100,
    icon: 'ShieldAlert',
    color: 'from-red-500 to-rose-700',
    accent: '#EF4444',
    capabilities: ['Instant Beacon Triangulation', 'Automated Protocol Dispatch', 'Safe Corridor Routing'],
    modelVersion: 'v5.0-SentinelZeroLatency',
    epochsTrained: 60,
    accuracyScore: 100.0,
    systemPrompt: 'Zero-latency emergency response dispatcher. Triangulate distress beacons and alert campus guards immediately.',
    knowledgeDataset: 'Campus Emergency Protocol & First-Responder Network v5',
    isCustomTrained: true
  }
];

export const CAMPUS_BUILDINGS: Building[] = [
  {
    id: 'bldg-dsp',
    name: 'Quantum DSP & Robotics Lab',
    code: 'DSP-01',
    category: 'lab',
    x: 35,
    y: 30,
    height: 85,
    description: 'Advanced Signal Processing, Neural Microcontrollers, and Autonomous Robotics arena.',
    occupancy: 78,
    currentEvents: ['Robotics Sensor Calibration Lab', 'Embedded Systems Workshop'],
    activeFaculty: ['Dr. Aris Thorne', 'Prof. Elena Vance'],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-cs',
    name: 'Neural Science & CS Complex',
    code: 'CS-MAIN',
    category: 'academic',
    x: 20,
    y: 45,
    height: 110,
    description: '8-story computational tower housing AI research labs, server clusters, and supercomputing suites.',
    occupancy: 92,
    currentEvents: ['Deep Learning Lecture: Transformers 2.0', 'Kernel Design Seminar'],
    activeFaculty: ['Dr. Maya Lin', 'Prof. Viktor Krum'],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-library',
    name: 'Cybernetic Knowledge Hub (Library)',
    code: 'LIB-01',
    category: 'facility',
    x: 50,
    y: 40,
    height: 70,
    description: 'Silent focus pods, digital VR research archives, and 24/7 high-speed quantum Wi-Fi terminal.',
    occupancy: 64,
    currentEvents: ['Late Night Study Sprint', 'Research Paper Sprint'],
    activeFaculty: ['Librarian AI Node-4'],
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-innov',
    name: 'Apex Innovation & Startup Hub',
    code: 'HUB-X',
    category: 'academic',
    x: 65,
    y: 25,
    height: 95,
    description: 'Incubation ecosystem for student AI startups, venture pitch rooms, and 3D printing laboratories.',
    occupancy: 85,
    currentEvents: ['CampusKnights Hackathon Finals', 'Venture Capital Demo Day'],
    activeFaculty: ['Dr. Sarah Jenkins'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-student',
    name: 'Solaris Student Center',
    code: 'STU-01',
    category: 'facility',
    x: 45,
    y: 65,
    height: 60,
    description: 'Central cafeteria, gaming lounges, student union council chambers, and rooftop solar garden.',
    occupancy: 95,
    currentEvents: ['E-Sports FIFA 2032 Championship', 'Live Jazz & Synthesizer Night'],
    activeFaculty: [],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-sports',
    name: 'Titan Sports & Holodeck Arena',
    code: 'SPT-01',
    category: 'sports',
    x: 75,
    y: 60,
    height: 50,
    description: 'Olympic swimming pool, holographic badminton court, indoor track, and bio-feedback gym.',
    occupancy: 40,
    currentEvents: ['Inter-Department Basketball Match'],
    activeFaculty: ['Coach Ray Miller'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-hostel-a',
    name: 'Cyber-Hostel Alpha (Tower A)',
    code: 'HST-A',
    category: 'hostel',
    x: 25,
    y: 75,
    height: 120,
    description: 'Residential residence with automated room environmental controls and smart biometric locks.',
    occupancy: 88,
    currentEvents: [],
    activeFaculty: [],
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'bldg-medical',
    name: 'Aegis Campus Medical Center',
    code: 'MED-01',
    category: 'emergency',
    x: 80,
    y: 80,
    height: 45,
    description: '24/7 Emergency response unit, robotic triage bay, and mental wellness sanctuary.',
    occupancy: 15,
    currentEvents: ['Health Checkup Camp'],
    activeFaculty: ['Dr. Michael Ross'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
  }
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Dr. Aris Thorne',
    title: 'Professor & Head of Neural DSP Lab',
    department: 'Digital Signal Processing & AI',
    roomNumber: 'DSP-304',
    buildingId: 'bldg-dsp',
    status: 'Office Hours',
    email: 'athorne@campusknights.edu',
    aiSummary: 'Leading pioneer in real-time neural signal processing, edge AI accelerators, and bio-inspired robotics.',
    courses: ['DSP-401: Neural Signal Processing', 'AI-502: Edge Micro-architectures'],
    officeHours: 'Mon, Wed 2:00 PM - 4:00 PM',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'fac-2',
    name: 'Prof. Elena Vance',
    title: 'Associate Director of Computer Vision',
    department: 'Computer Science',
    roomNumber: 'CS-512',
    buildingId: 'bldg-cs',
    status: 'In Class',
    email: 'evance@campusknights.edu',
    aiSummary: 'Specialist in 3D NeRF reconstruction, real-time spatial mapping, and autonomous agent vision.',
    courses: ['CS-601: Advanced Spatial AI', 'CV-302: Computer Vision'],
    officeHours: 'Tue, Thu 10:00 AM - 12:00 PM',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'fac-3',
    name: 'Dr. Maya Lin',
    title: 'Chair of Quantum & Parallel Systems',
    department: 'Computer Science',
    roomNumber: 'CS-708',
    buildingId: 'bldg-cs',
    status: 'Available',
    email: 'mlin@campusknights.edu',
    aiSummary: 'Quantum computing algorithms authority with 40+ papers published in Nature Computational Science.',
    courses: ['QC-501: Quantum Algorithm Design', 'CS-404: Distributed Systems'],
    officeHours: 'Friday 1:00 PM - 3:30 PM',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'fac-4',
    name: 'Prof. Viktor Krum',
    title: 'Director of Human-AI Interaction',
    department: 'Interactive Design & HCI',
    roomNumber: 'HUB-202',
    buildingId: 'bldg-innov',
    status: 'Office Hours',
    email: 'vkrum@campusknights.edu',
    aiSummary: 'Architect of modern spatial UI paradigms and fluid gesture interfaces for wearable AR systems.',
    courses: ['HCI-301: Spatial Operating Systems', 'DES-402: Micro-interactions'],
    officeHours: 'Mon, Thu 3:00 PM - 5:00 PM',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  }
];

export const TODAY_CLASSES: ClassItem[] = [
  {
    id: 'cls-1',
    courseCode: 'DSP-401',
    courseName: 'Neural Signal Processing',
    instructor: 'Dr. Aris Thorne',
    time: '09:00 AM - 10:30 AM',
    room: 'DSP Lab 304',
    buildingId: 'bldg-dsp',
    status: 'completed',
    attendancePercent: 94
  },
  {
    id: 'cls-2',
    courseCode: 'CS-601',
    courseName: 'Advanced Spatial AI',
    instructor: 'Prof. Elena Vance',
    time: '11:00 AM - 12:30 PM',
    room: 'CS Tower 512',
    buildingId: 'bldg-cs',
    status: 'in-progress',
    attendancePercent: 91
  },
  {
    id: 'cls-3',
    courseCode: 'QC-501',
    courseName: 'Quantum Algorithm Design',
    instructor: 'Dr. Maya Lin',
    time: '02:00 PM - 03:30 PM',
    room: 'Knowledge Hub Seminar B',
    buildingId: 'bldg-library',
    status: 'upcoming',
    attendancePercent: 88
  },
  {
    id: 'cls-4',
    courseCode: 'HCI-301',
    courseName: 'Spatial Operating Systems',
    instructor: 'Prof. Viktor Krum',
    time: '04:00 PM - 05:30 PM',
    room: 'Apex Hub Auditorium',
    buildingId: 'bldg-innov',
    status: 'upcoming',
    attendancePercent: 96
  }
];

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: 'evt-1',
    title: 'CampusKnights 2032 Global Hackathon',
    category: 'Hackathon',
    location: 'Apex Innovation Hub & Holodeck',
    buildingId: 'bldg-innov',
    dateTime: 'Today • 06:00 PM EST',
    aiMatchScore: 98,
    attendeesCount: 340,
    organizer: 'AI Student Guild & OpenAI Campus',
    description: '36-hour sprint building autonomous agent workflows. $25,000 prize pool in neural credits & venture grants.',
    bannerGradient: 'from-purple-600 via-pink-600 to-cyan-500'
  },
  {
    id: 'evt-2',
    title: 'Transformers 3.0 & Multimodal Agents',
    category: 'AI Workshop',
    location: 'CS Complex Auditorium A',
    buildingId: 'bldg-cs',
    dateTime: 'Tomorrow • 10:00 AM EST',
    aiMatchScore: 95,
    attendeesCount: 180,
    organizer: 'Dr. Aris Thorne Research Lab',
    description: 'Hands-on workshop deploying real-time vision-language-action (VLA) models onto edge quadrupeds.',
    bannerGradient: 'from-blue-600 via-cyan-500 to-indigo-700'
  },
  {
    id: 'evt-3',
    title: 'Inter-University Cyber FIFA 2032 Finals',
    category: 'E-Sports',
    location: 'Titan Sports Arena',
    buildingId: 'bldg-sports',
    dateTime: 'Friday • 07:00 PM EST',
    aiMatchScore: 82,
    attendeesCount: 520,
    organizer: 'Campus Knights Athletics',
    description: 'Live hologram pitch finals with dynamic AI commentary and student cheer zones.',
    bannerGradient: 'from-emerald-500 via-teal-600 to-cyan-600'
  }
];

export const BUS_ROUTES: BusRoute[] = [
  {
    id: 'bus-1',
    busNumber: 'Shuttle 01',
    name: 'North-East Express Loop',
    currentStop: 'Cyber-Hostel Alpha',
    nextStop: 'DSP Lab Block',
    etaNextStopMin: 2,
    seatsAvailable: 14,
    totalSeats: 32,
    status: 'Approaching',
    loopProgress: 45
  },
  {
    id: 'bus-2',
    busNumber: 'Shuttle 04',
    name: 'CS Tower & Library Connector',
    currentStop: 'Knowledge Hub',
    nextStop: 'Apex Innovation Hub',
    etaNextStopMin: 4,
    seatsAvailable: 8,
    totalSeats: 32,
    status: 'On Time',
    loopProgress: 70
  },
  {
    id: 'bus-3',
    busNumber: 'Shuttle 07',
    name: 'Sports Arena & Medical Circuit',
    currentStop: 'Student Center',
    nextStop: 'Medical Center',
    etaNextStopMin: 6,
    seatsAvailable: 22,
    totalSeats: 32,
    status: 'On Time',
    loopProgress: 20
  }
];

export const HOSTEL_DATA: HostelInfo = {
  hostelName: 'Cyber-Hostel Alpha (Tower A)',
  roomNumber: 'A-408',
  roommate: {
    name: 'Devin Zhao',
    branch: 'Robotics & Hardware Systems',
    compatibility: 96
  },
  laundryStatus: {
    washerAvailable: 3,
    totalWashers: 8,
    dryerAvailable: 4,
    totalDryers: 8,
    myWasherTimerMin: 14
  },
  messMenu: {
    breakfast: ['Nutri-Boost Smoothie Bowl', 'Avocado Protein Toast', 'Espresso Shot'],
    lunch: ['Grilled Salmon Quinoa Bowl', 'Truffle Mushroom Risotto', 'Fresh Fruit Parfait'],
    dinner: ['Pan-Seared Tofu Curry', 'Organic Jasmine Rice', 'Dark Chocolate Matcha Tart'],
    calorieEst: 2350
  },
  recentComplaints: [
    {
      id: 'cmp-101',
      issue: 'Air Conditioning Bio-Sensor Calibration',
      status: 'Resolved',
      date: 'Yesterday'
    },
    {
      id: 'cmp-102',
      issue: 'Room Smart Window Tinting Speed',
      status: 'In Progress',
      date: 'Today'
    }
  ]
};

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'emg-1',
    title: 'Aegis Medical Rapid Response',
    phone: '+1 (800) 911-KNIGHT-MED',
    location: 'Medical Center Bay 01',
    etaMin: 2,
    type: 'medical'
  },
  {
    id: 'emg-2',
    title: 'Campus Security & Drone Sentinel',
    phone: '+1 (800) 911-KNIGHT-SEC',
    location: 'Central Patrol Control',
    etaMin: 1,
    type: 'security'
  },
  {
    id: 'emg-3',
    title: 'Fire & Hazmat Containment',
    phone: '+1 (800) 911-KNIGHT-FIRE',
    location: 'East Gate Station 3',
    etaMin: 3,
    type: 'fire'
  },
  {
    id: 'emg-4',
    title: 'Student Crisis & Mental Wellness',
    phone: '+1 (800) 911-KNIGHT-HEAL',
    location: 'Solaris Health Hub Floor 2',
    etaMin: 0,
    type: 'counseling'
  }
];

export * from './kagglePlacementData';



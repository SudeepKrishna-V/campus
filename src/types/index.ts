export type ViewType = 
  | 'landing'
  | 'dashboard'
  | 'map'
  | 'agents'
  | 'faculty'
  | 'schedule'
  | 'events'
  | 'transport'
  | 'hostel'
  | 'emergency'
  | 'analytics';


export type AgentStatus = 'Thinking...' | 'Working...' | 'Idle' | 'Online';

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  description: string;
  status: AgentStatus;
  responseTime: string;
  tasksCompleted: number;
  health: number; // 0-100%
  icon: string; // Lucide icon identifier
  color: string; // Tailwind color class or hex
  accent: string;
  capabilities: string[];
  modelVersion?: string;
  epochsTrained?: number;
  accuracyScore?: number;
  systemPrompt?: string;
  knowledgeDataset?: string;
  isCustomTrained?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  activeAgents?: string[]; // IDs of agents triggered
  agentWorkflow?: {
    step: string;
    agentName: string;
    status: 'pending' | 'active' | 'completed';
    details: string;
  }[];
  attachments?: {
    name: string;
    type: 'image' | 'document';
    size: string;
  }[];
}

export interface Building {
  id: string;
  name: string;
  code: string;
  category: 'academic' | 'lab' | 'facility' | 'hostel' | 'sports' | 'emergency';
  x: number; // grid percentage X
  y: number; // grid percentage Y
  height: number;
  description: string;
  occupancy: number; // %
  currentEvents?: string[];
  activeFaculty?: string[];
  image: string;
}

export interface RoutePath {
  fromId: string;
  toId: string;
  distanceMeter: number;
  walkTimeMin: number;
  shuttleTimeMin: number;
  pathPoints: { x: number; y: number }[];
}

export interface FacultyMember {
  id: string;
  name: string;
  title: string;
  department: string;
  roomNumber: string;
  buildingId: string;
  status: 'Available' | 'In Class' | 'Office Hours' | 'Away';
  email: string;
  aiSummary: string;
  courses: string[];
  officeHours: string;
  avatar: string;
}

export interface ClassItem {
  id: string;
  courseCode: string;
  courseName: string;
  instructor: string;
  time: string;
  room: string;
  buildingId: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  attendancePercent: number;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Hackathon' | 'AI Workshop' | 'Guest Lecture' | 'E-Sports' | 'Cultural';
  location: string;
  buildingId: string;
  dateTime: string;
  aiMatchScore: number; // percentage e.g. 98%
  attendeesCount: number;
  organizer: string;
  description: string;
  bannerGradient: string;
}

export interface BusRoute {
  id: string;
  busNumber: string;
  name: string;
  currentStop: string;
  nextStop: string;
  etaNextStopMin: number;
  seatsAvailable: number;
  totalSeats: number;
  status: 'On Time' | 'Delayed' | 'Approaching';
  loopProgress: number; // 0 - 100%
}

export interface HostelInfo {
  hostelName: string;
  roomNumber: string;
  roommate: {
    name: string;
    branch: string;
    compatibility: number; // %
  };
  laundryStatus: {
    washerAvailable: number;
    totalWashers: number;
    dryerAvailable: number;
    totalDryers: number;
    myWasherTimerMin?: number;
  };
  messMenu: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
    calorieEst: number;
  };
  recentComplaints: {
    id: string;
    issue: string;
    status: 'Resolved' | 'In Progress' | 'Open';
    date: string;
  }[];
}

export interface EmergencyContact {
  id: string;
  title: string;
  phone: string;
  location: string;
  etaMin: number;
  type: 'medical' | 'security' | 'fire' | 'counseling';
}

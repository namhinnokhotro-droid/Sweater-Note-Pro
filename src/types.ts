export interface Style {
  id: string;
  styleName: string;
  styleCode: string;
  buyer: string;
  quantity: number;
  orderDate: string;
  status: "In Progress" | "Completed" | "Pending";
  imageUrl?: string;
  factoryName?: string;
  completeCost?: number;
  stitchCost?: number;
  shoulderCost?: number;
  armholeCost?: number;
  sidejointCost?: number;
  neckCost?: number;
  hoodCost?: number;
  paipingCost?: number;
  placketCost?: number;
  ribCuffCost?: number;
  bottomCost?: number;
  vJointCost?: number;
  pottyJointCost?: number;
  sampleCost?: number;
  pocketCost?: number;
  bodyCost?: number;
  newOptionCost?: number;
  customCosts?: Array<{ name: string; value: number }>;
  totalPrice?: number;
}

export interface LewardNote {
  id: string;
  layNo: string;
  rollNo: string;
  cuttingRatio: string;
  fabricConsumption: number; // kg
  totalBundles: number;
  date: string;
}

export interface CompleteNote {
  id: string;
  lotNo: string;
  packedQuantity: number;
  cartoonCount: number;
  qualityPassedStatus: "Passed" | "Partial" | "Pending";
  date: string;
  overtimeHours?: number[]; // 31 days overtime tracker
  cardNumber?: string;
  lineNumber?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderId?: string;
  text: string;
  timestamp: string;
  isMe: boolean;
  mobileNumber?: string;
  cardNumber?: string;
  lineNumber?: string;
  avatarUrl?: string;
  createdAt?: number;
}

export interface ProblemReport {
  id: string;
  category: "Machine Breakdown" | "Yarn Shortage" | "Electric Issue" | "Operator Absent" | "Other";
  categoryBn: string;
  desc: string;
  status: "Pending" | "Resolved";
  reportedBy: string;
  timestamp: string;
  imageUrl?: string;
}

export interface QILog {
  id: string;
  lotNo?: string;
  inspectionType?: string;
  majorDefects?: string;
  minorDefectsCount?: number;
  status?: "Qualified" | "Defected" | string;
  lineNo?: string;

  cardNumber: string;
  qty: string;
  tcNo: string;
  mNo: string;
  inspectorName: string;
  timestamp: string;
  avatarUrl?: string;
}

export interface CalcRecord {
  id: string;
  type: string;
  inputValues: string;
  result: string;
  timestamp: string;
}

export interface SalarySlip {
  id: string;
  workerName: string;
  cardNo: string;
  pieceCount: number;
  ratePerPiece: number;
  totalSalary: number;
  date: string;
}

export interface Worker {
  id: string;
  name: string;
  cardNo: string;
  grade: "A" | "B" | "C";
  phone: string;
  shift: "Day" | "Night";
  isPresent: boolean;
}

export interface ProductionHour {
  id: string;
  hour: string;
  target: number;
  actual: number;
  rejected: number;
  lineNo: string;
}

export interface VipNote {
  id: string;
  title: string;
  content: string;
  priority: "High" | "Medium" | "Low";
  date: string;
}

export interface SupervisorHandover {
  id: string;
  supervisorName: string;
  targetLine: string;
  remarks: string;
  activeStatus: "On Shift" | "Handed Over";
  timestamp: string;
}

export interface UserProfile {
  id: string;
  avatarUrl: string;
  name: string;
  factoryName: string;
  mobileNumber: string;
  cardNumber: string;
  lineNumber: string;
}

export interface LewardWorker {
  id: string;
  creatorUserId: string; // Owners of the profile (one creator can manage their worker list)
  name: string;
  cardNo: string;
  lineNo: string;
  designation: string;
}

export interface LewardWorkRecord {
  id: string;
  workerId: string;
  creatorUserId: string;
  styleNumber: string;
  pocket: number;
  stitch: number;
  shoulder: number;
  armhole: number;
  sidejoint: number;
  neck: number;
  body: number;
  hood: number;
  paiping: number;
  placket: number;
  ribCuff: number;
  bottom: number;
  vJoint: number;
  pottyJoint: number;
  sample: number;
  complete: number;
  newOption: number;
  date: string;
}

export interface TimesheetConfig {
  id: string;
  tsOperatorName: string;
  tsCardNo: string;
  tsMonth: string;
  tsSection: string;
  tsSupervisor: string;
  tsLineNo: string;
  tsYear: string;
  tsStyles: Array<{ id: string; name: string }>;
}

export interface TimesheetGridData {
  id: string;
  tsGrid: Record<string, string>;
}

export interface ManpowerReportData {
  id: string;
  date: string;
  pm: string;
  inCharge: string;
  linkingSupervisor: string;
  technician: string;
  disIncharge: string;
  distributor: string;
  assistantDistributorOperator: string;
  totalLinkingOperator: string;
  totalPresentOperator: string;
  absentLinking: string;
  linkingQi: string;
  alterationMan: string;
  autoBertakSup: string;
  bartakOperator: string;
  overlockOperator: string;
  autoLinkingOperator: string;
  autoBarAssistant: string;
  
  totalTrimmingOperator: string;
  totalPresentTrimmingOperator: string;
  absentTrimming: string;
  trimmingQi: string;
  trimmingSupervisor: string;
  
  totalMendingOperator: string;
  totalPresentMendingOperator: string;
  absentMending: string;
  mendingQi: string;
  mendingSupervisor: string;
  lightCheckOperator: string;
}

export interface SponsoredAd {
  id: string;
  title: string;
  text: string;
  buttonText: string;
  buttonUrl: string;
  imageUrl?: string;
  gradientFrom: string;
  gradientTo: string;
  textColor: string;
  isActive: boolean;
}



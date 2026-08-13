import { NextResponse } from 'next/server';

// இன்ஜினியரிங் போர்ட்டலுக்கான ஆரம்ப டேட்டா (In-memory storage for runtime)
let portalData = {
  metrics: {
    newInquiries: 20,
    pendingFollowUp: 20,
    convertedProjects: 20,
  },
  inquiriesList: [
    { id: 1, client: 'Sophie Garcia', type: 'Rebar Detailing Partnership', date: '2026-08-12', status: 'New' },
    { id: 2, client: 'Rajesh Kumar', type: 'Structural CAD Drawing', date: '2026-08-11', status: 'Follow-up' },
    { id: 3, client: 'Anita Sharma', type: 'BIM Modeling Services', date: '2026-08-10', status: 'New' },
    { id: 4, client: 'Michael Brown', type: 'Steel Framing Estimation', date: '2026-08-09', status: 'Converted' },
    { id: 5, client: 'Karthik Raja', type: 'Pre-cast Concrete Layout', date: '2026-08-08', status: 'New' },
    { id: 6, client: 'David Miller', type: 'Foundation Detail Plan', date: '2026-08-07', status: 'Follow-up' },
    { id: 7, client: 'Priya Sundar', type: 'MEP Coordination', date: '2026-08-06', status: 'New' },
    { id: 8, client: 'Robert Fox', type: 'Industrial Shed Design', date: '2026-08-05', status: 'Converted' },
    { id: 9, client: 'Sneha Gupta', type: 'Staircase Detailing', date: '2026-08-04', status: 'New' },
    { id: 10, client: 'William Turner', type: 'Bridge Girder Detailing', date: '2026-08-03', status: 'Follow-up' },
    { id: 11, client: 'Divya Ramesh', type: 'Commercial Complex 3D Model', date: '2026-08-02', status: 'New' },
    { id: 12, client: 'John Cooper', type: 'Rebar Shop Drawings', date: '2026-08-01', status: 'Converted' },
    { id: 13, client: 'Meena Iyer', type: 'Foundation Layout', date: '2026-07-31', status: 'New' },
    { id: 14, client: 'Alex Turner', type: 'Steel Truss Estimation', date: '2026-07-30', status: 'Follow-up' },
    { id: 15, client: 'Kavitha Nair', type: 'Architectural Drafting', date: '2026-07-29', status: 'New' },
    { id: 16, client: 'Chris Evans', type: 'Retaining Wall Detailing', date: '2026-07-28', status: 'Converted' },
    { id: 17, client: 'Vigneshwaran', type: 'Warehouse Steel Design', date: '2026-07-27', status: 'New' },
    { id: 18, client: 'Samantha Ruth', type: 'Villa Structural Audit', date: '2026-07-26', status: 'Follow-up' },
    { id: 19, client: 'Arun Prakash', type: 'BIM Clash Detection', date: '2026-07-25', status: 'New' },
    { id: 20, client: 'Jessica Alba', type: 'Prestressed Concrete Plan', date: '2026-07-24', status: 'Converted' }
  ],
  quotationsList: [
    { id: 1, quoteNo: 'QT-101', client: 'Structural Client A', amount: '₹1,50,000', status: 'Pending Submission' },
    { id: 2, quoteNo: 'QT-102', client: 'Northstar Labs', amount: '₹2,40,000', status: 'Approved' },
    { id: 3, quoteNo: 'QT-103', client: 'Cove Studio', amount: '₹95,000', status: 'Pending Submission' },
    { id: 4, quoteNo: 'QT-104', client: 'Ridgeway Group', amount: '₹4,20,000', status: 'Approved' },
    { id: 5, quoteNo: 'QT-105', client: 'Meridian Infra', amount: '₹1,80,000', status: 'Rejected' },
    { id: 6, quoteNo: 'QT-106', client: 'Apex Builders', amount: '₹3,10,000', status: 'Approved' },
    { id: 7, quoteNo: 'QT-107', client: 'Titan Structures', amount: '₹5,50,000', status: 'Pending Submission' },
    { id: 8, quoteNo: 'QT-108', client: 'Zenith Engineers', amount: '₹1,25,000', status: 'Approved' },
    { id: 9, quoteNo: 'QT-109', client: 'Vanguard Corp', amount: '₹2,90,000', status: 'Pending Submission' },
    { id: 10, quoteNo: 'QT-110', client: 'Sonder & Co.', amount: '₹1,10,000', status: 'Approved' },
    { id: 11, quoteNo: 'QT-111', client: 'Kovur Constructions', amount: '₹3,75,000', status: 'Pending Submission' },
    { id: 12, quoteNo: 'QT-112', client: 'Alpha Tech', amount: '₹2,15,000', status: 'Approved' },
    { id: 13, quoteNo: 'QT-113', client: 'Beta Engineering', amount: '₹1,90,000', status: 'Rejected' },
    { id: 14, quoteNo: 'QT-114', client: 'Delta Developers', amount: '₹4,50,000', status: 'Approved' },
    { id: 15, quoteNo: 'QT-115', client: 'Omega Solutions', amount: '₹2,80,000', status: 'Pending Submission' },
    { id: 16, quoteNo: 'QT-116', client: 'Gamma Projects', amount: '₹3,30,000', status: 'Approved' },
    { id: 17, quoteNo: 'QT-117', client: 'Sigma Works', amount: '₹1,65,000', status: 'Pending Submission' },
    { id: 18, quoteNo: 'QT-118', client: 'Epsilon Group', amount: '₹5,00,000', status: 'Approved' },
    { id: 19, quoteNo: 'QT-119', client: 'Zeta Corp', amount: '₹2,25,000', status: 'Pending Submission' },
    { id: 20, quoteNo: 'QT-120', client: 'Lambda Industries', amount: '₹3,90,000', status: 'Approved' }
  ],
  clientsList: [
    { id: 1, name: 'Sophie Garcia', email: 'sophie@example.com', project: 'Rebar Detailing' },
    { id: 2, name: 'SYSUIT Info Tech', email: 'contact@sysuit.com', project: 'POS Website' },
    { id: 3, name: 'Rajesh Kumar', email: 'rajesh@northstar.com', project: 'Structural CAD' },
    { id: 4, name: 'Anita Sharma', email: 'anita@covestudio.com', project: 'BIM Modeling' },
    { id: 5, name: 'Michael Brown', email: 'michael@ridgeway.com', project: 'Steel Estimation' },
    { id: 6, name: 'Karthik Raja', email: 'karthik@meridian.com', project: 'Pre-cast Layout' },
    { id: 7, name: 'David Miller', email: 'david@apexbuild.com', project: 'Foundation Plan' },
    { id: 8, name: 'Priya Sundar', email: 'priya@titanstruct.com', project: 'MEP Coordination' },
    { id: 9, name: 'Robert Fox', email: 'robert@zenith.com', project: 'Industrial Shed' },
    { id: 10, name: 'Sneha Gupta', email: 'sneha@vanguard.com', project: 'Staircase Detailing' },
    { id: 11, name: 'William Turner', email: 'william@kovurconst.com', project: 'Bridge Girder' },
    { id: 12, name: 'Divya Ramesh', email: 'divya@alphatech.com', project: 'Commercial 3D' },
    { id: 13, name: 'John Cooper', email: 'john@betaeng.com', project: 'Shop Drawings' },
    { id: 14, name: 'Meena Iyer', email: 'meena@deltadev.com', project: 'Foundation Layout' },
    { id: 15, name: 'Alex Turner', email: 'alex@omega.com', project: 'Truss Estimation' },
    { id: 16, name: 'Kavitha Nair', email: 'kavitha@gamma.com', project: 'Architectural Draft' },
    { id: 17, name: 'Chris Evans', email: 'chris@sigma.com', project: 'Retaining Wall' },
    { id: 18, name: 'Vigneshwaran', email: 'vignesh@epsilon.com', project: 'Warehouse Design' },
    { id: 19, name: 'Samantha Ruth', email: 'samantha@zeta.com', project: 'Structural Audit' },
    { id: 20, name: 'Arun Prakash', email: 'arun@lambda.com', project: 'BIM Clash Detection' }
  ],
  convertedProjects: [
    { id: 1, name: 'SYSUIT Info Tech POS', status: 'Live on Staging', review: 'Awaiting final review' },
    { id: 2, name: 'Northstar Structural CAD', status: 'Completed', review: 'Excellent precision' },
    { id: 3, name: 'Cove Studio BIM Phase 1', status: 'In Progress', review: 'On track' },
    { id: 4, name: 'Ridgeway Steel Estimation', status: 'Completed', review: 'Approved by client' },
    { id: 5, name: 'Meridian Pre-cast Layout', status: 'In Progress', review: 'Minor adjustments pending' },
    { id: 6, name: 'Apex Foundation Plan', status: 'Completed', review: 'High quality output' },
    { id: 7, name: 'Titan MEP Coordination', status: 'In Progress', review: 'Reviewing clashes' },
    { id: 8, name: 'Zenith Industrial Shed', status: 'Completed', review: 'Delivered successfully' },
    { id: 9, name: 'Vanguard Staircase Details', status: 'In Progress', review: 'Drafting in progress' },
    { id: 10, name: 'Kovur Bridge Girders', status: 'Completed', review: 'Passed structural checks' },
    { id: 11, name: 'Alpha Commercial 3D', status: 'In Progress', review: 'Rendering phase' },
    { id: 12, name: 'Beta Shop Drawings', status: 'Completed', review: 'Accepted without changes' },
    { id: 13, name: 'Delta Foundation Layout', status: 'In Progress', review: 'Site data matching' },
    { id: 14, name: 'Omega Truss Estimation', status: 'Completed', review: 'Accurate pricing' },
    { id: 15, name: 'Gamma Arch Drafting', status: 'In Progress', review: 'Awaiting dimensions' },
    { id: 16, name: 'Sigma Retaining Wall', status: 'Completed', review: 'Solid design' },
    { id: 17, name: 'Epsilon Warehouse Design', status: 'In Progress', review: 'Drafting roof truss' },
    { id: 18, name: 'Zeta Structural Audit', status: 'Completed', review: 'Report submitted' },
    { id: 19, name: 'Lambda BIM Clash Detection', status: 'In Progress', review: 'Solving MEP issues' },
    { id: 20, name: 'Global Concrete Plan', status: 'Completed', review: 'Approved' }
  ],
  pendingFollowUp: [
    { id: 1, task: 'Lenovo ThinkPad P16s Workstation', category: 'Procurement', status: 'Awaiting Approval' },
    { id: 2, task: 'AutoCAD 2026 License Renewal', category: 'Software', status: 'Pending Payment' },
    { id: 3, task: 'Tekla Structures Cloud Setup', category: 'IT Support', status: 'In Progress' },
    { id: 4, task: 'Client A Revision Feedback Review', category: 'Operations', status: 'Needs Attention' },
    { id: 5, task: 'HP Plotter Maintenance Service', category: 'Hardware', status: 'Scheduled' },
    { id: 6, task: 'BIM Server Backup Verification', category: 'IT Support', status: 'Pending' },
    { id: 7, task: 'Subcontractor Agreement Draft', category: 'Legal', status: 'In Progress' },
    { id: 8, task: 'Office Internet Bandwidth Upgrade', category: 'Infrastructure', status: 'Awaiting Approval' },
    { id: 9, task: 'Q3 Financial Audit Preparation', category: 'Finance', status: 'Pending' },
    { id: 10, task: 'New CAD Workstation Assembly', category: 'Hardware', status: 'In Progress' },
    { id: 11, task: 'Rebar Standard Code Update', category: 'Engineering', status: 'Needs Attention' },
    { id: 12, task: 'Client B Payment Follow-up', category: 'Finance', status: 'Pending' },
    { id: 13, task: 'Staff Training on Revit 2026', category: 'HR', status: 'Scheduled' },
    { id: 14, task: 'Server Security Patching', category: 'IT Support', status: 'Pending' },
    { id: 15, task: 'Project Proposal Template Redesign', category: 'Marketing', status: 'In Progress' },
    { id: 16, task: 'A3 Printing Paper Stock Refill', category: 'Procurement', status: 'Pending' },
    { id: 17, task: 'Client C Site Visit Coordination', category: 'Operations', status: 'Scheduled' },
    { id: 18, task: 'Firewall Security Audit', category: 'IT Support', status: 'Pending' },
    { id: 19, task: 'Internship Evaluation Reports', category: 'HR', status: 'Needs Attention' },
    { id: 20, task: 'Annual Maintenance Contract Renewal', category: 'Legal', status: 'Pending' }
  ]
};

// GET Request: டேட்டாவைப் பெற
export async function GET() {
  return NextResponse.json({
    success: true,
    data: portalData
  });
}

// POST Request: புதிய டேட்டாவைச் சேர்க்க
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, payload } = body; // type: 'inquiry' | 'quotation' | 'client' | 'project'

    if (type === 'inquiry') {
      const newItem = { id: Date.now(), ...payload, status: 'New' };
      portalData.inquiriesList.unshift(newItem);
      portalData.metrics.newInquiries += 1;
    } else if (type === 'quotation') {
      const newItem = { id: Date.now(), ...payload };
      portalData.quotationsList.unshift(newItem);
    } else if (type === 'client') {
      const newItem = { id: Date.now(), ...payload };
      portalData.clientsList.unshift(newItem);
    } else if (type === 'project') {
      const newItem = { id: Date.now(), ...payload };
      portalData.convertedProjects.unshift(newItem);
      portalData.metrics.convertedProjects += 1;
    }

    return NextResponse.json({ success: true, data: portalData });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to save data' }, { status: 500 });
  }
}
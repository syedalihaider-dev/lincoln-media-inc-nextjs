import { CREW_LEDGER_PATH } from "./crew-ledger-path";
import { NEXTAPP_PATH } from "./companies";

/*
 * /nextapp/crew-ledger: NextApp's fifth project, on its own page.
 *
 * Copy: the client's description (brief of 2026-12-10), refined for the web. It covers four roles,
 * project tracking with detailed reporting, technician check-in and check-out feeding timesheets and
 * payroll, status set through resource assignment and task allocation, and client visibility. Nothing
 * beyond that is claimed. The screens show more (chat, leave, certifications, procedures), but the copy
 * never describes it.
 *
 * Screens: real frames from the client's design file (CrewLedger.pdf), rendered at 2x (880 px wide) to
 * public/images/nextapp/crew-ledger/screens/<key>.webp. Each one is shown whole, at its own length.
 * Only working screens are used: the file's splash, login, About and group-chat frames still carry an
 * earlier brand, so none of them appear here.
 * Photography: turbines.webp (wind turbines) and silk.webp (the app's own background texture) are both
 * embedded in the same file.
 * Brand: the CrewLedger logo from the supplied artwork (public/images/nextapp/crew-ledger.png), redrawn
 * as a vector mark plus a live wordmark (CrewLedger/Mark.jsx). Its blue #0067C6 and charcoal #3A3D42, and
 * the app's cobalt #035096, set the page's palette.
 */
export { CREW_LEDGER_PATH };

const S = (key, h) => ({ src: `/images/nextapp/crew-ledger/screens/${key}.webp`, width: 880, height: h });

export const SCREENS = {
  techHome: { ...S("tech-home", 2614), alt: "Field technician home: today's summary, shortcuts to check-ins, procedures, projects and updates, and the weekly timesheet" },
  techVerify: { ...S("tech-verify", 1918), alt: "Check-in: verifying the technician's location against the project site on a map" },
  techCheckin: { ...S("tech-checkin", 1912), alt: "Check-in successful: timestamp, project site and on-time status, and the work session that has started" },
  techCheckout: { ...S("tech-checkout", 1912), alt: "Checked out successfully: the date, location and status of the check-out, and the hours of the work session" },
  techProjects: { ...S("tech-projects", 1918), alt: "A technician's projects: each task with its priority, status, assignee and task progress" },
  techTimesheet: { ...S("tech-timesheet", 2424), alt: "Weekly timesheet: total hours, days worked and late arrivals, and each day's check-in time and hours" },
  techReports: { ...S("tech-reports", 1914), alt: "Reports: totals for the week, ongoing, completed and pending tasks by project" },
  mgrDashboard: { ...S("mgr-dashboard", 2552), alt: "Manager dashboard: today's summary of employees and check-ins (late, on time, on leave), timesheets, leave requests and project assignments" },
  mgrCheckins: { ...S("mgr-checkins", 3378), alt: "Check-in status: who is checked in, checked out, on leave or absent, site by site" },
  mgrTimesheets: { ...S("mgr-timesheets", 3156), alt: "Timesheets for review: each technician's regular and standby hours with approve and decline" },
  mgrAssign: { ...S("mgr-assign", 1912), alt: "Assign projects: choosing managers, technicians or clients for a project" },
  mgrProject: { ...S("mgr-project", 1926), alt: "Create new project, step one: name, location, due date, priority and project status" },
  mgrAllocate: { ...S("mgr-allocate", 2144), alt: "Create new project, step two: participants, tasks and task breakdowns" },
  mgrWeek: { ...S("mgr-week", 2340), alt: "A week's timesheet: total, regular and overtime hours, the daily breakdown and each person's hours" },
  adminOverview: { ...S("admin-overview", 2872), alt: "Super administrator dashboard: pending approvals, active projects, pending timesheets, quick actions, system alerts and recent activity" },
  adminUsers: { ...S("admin-users", 1912), alt: "Users: every account with its role and approval status" },
  adminRoles: { ...S("admin-roles", 1912), alt: "Role management: super admins, managers and other roles, each with its permissions and access control" },
  adminUser: { ...S("admin-user", 2078), alt: "User details: contact details, approve or reject, and the user's projects and permissions" },
  adminActivity: { ...S("admin-activity", 1912), alt: "Activity log: sign-ins, profile updates, timesheet submissions and project status changes" },
  clientProject: { ...S("client-project", 1912), alt: "A client's project details: due date, priority, task status and task progress" },
  clientApproval: { ...S("client-approval", 1912), alt: "A technician's weekly summary for the client to review: check-in and check-out times and total hours" },
  clientReports: { ...S("client-reports", 1912), alt: "A client's project reports, filtered by complete and pending, each ready to download" },
  clientInspection: { ...S("client-inspection", 3610), alt: "A weekly safety inspection report as the client sees it" },
  clientWeek: { ...S("client-week", 2442), alt: "A project's week for the client: total, regular and overtime hours and the daily breakdown" },
};

export const CREW_LEDGER = {
  path: CREW_LEDGER_PATH,
  name: "Crew Ledger",
  number: "05",
  portfolio: `${NEXTAPP_PATH}#nx-work`,
  share: { url: "/images/nextapp/crew-ledger/share.jpg", width: 1600, height: 878, alt: "The CrewLedger logo and the line “Every project at a glance.” beside the Projects screen on a phone" },
  photo: { src: "/images/nextapp/crew-ledger/turbines.webp", width: 1280, height: 960 },
  silk: "/images/nextapp/crew-ledger/silk.webp",
  seo: {
    title: "Crew Ledger: Renewable Energy Operations Platform | NextApp | The Lincoln Media",
    description:
      "Crew Ledger is a multi-role enterprise platform for renewable energy projects. It covers technician check-in and check-out for timesheets and payroll, resource assignment, real-time project reporting and client visibility. Built by NextApp.",
  },

  hero: {
    eyebrow: "NextApp · Project 05",
    lines: ["Every crew.", "Every site.", "One ledger."],
    intro:
      "A multi-role enterprise operational system for renewable energy project management and execution, from a technician's check-in on site to a client's view of progress.",
    meta: [
      { k: "Sector", v: "Renewable energy" },
      { k: "Platform", v: "Multi-role enterprise system" },
      { k: "Roles", v: "Technicians · Managers · Clients · Super admins" },
      { k: "Built by", v: "NextApp" },
    ],
    screens: ["techCheckin", "mgrDashboard", "clientProject"],
  },

  overview: {
    kicker: "The platform",
    statement:
      "Renewable energy work happens in the field. Crew Ledger puts it on one record: who is on site, what each team is working on, and how every project is moving.",
    body: [
      "Managers and stakeholders follow progress in real time through detailed project reporting.",
      "Every role has defined responsibilities in the system, so work runs as a structured workflow across the whole organization.",
    ],
    outcomes: [
      { k: "Operational efficiency", v: "Structured workflows, executed role by role across the organization." },
      { k: "Workforce tracking", v: "Check-in and check-out records that feed timesheets and payroll directly." },
      { k: "Project accountability", v: "Status set by assigned resources and allocated tasks, visible to every stakeholder." },
    ],
  },

  roles: {
    kicker: "Four roles, one system",
    title: "Everyone sees the work from where they stand.",
    items: [
      {
        name: "Field Technicians",
        line: "Check in when work starts and check out when it ends. Each record goes straight into timesheet tracking and payroll processing.",
        tags: ["Check-in", "Check-out", "Timesheets"],
        screen: "techCheckin",
      },
      {
        name: "Managers",
        line: "Assign resources, allocate tasks and follow every project in real time with detailed reporting.",
        tags: ["Resource assignment", "Task allocation", "Reporting"],
        screen: "mgrDashboard",
      },
      {
        name: "Clients",
        line: "Follow their projects' progress directly, for transparent communication across every stakeholder.",
        tags: ["Project progress", "Reports"],
        screen: "clientReports",
      },
      {
        name: "Super Administrators",
        line: "Oversee the system itself: the people in it and the role each of them holds.",
        tags: ["Users", "Roles", "Access"],
        screen: "adminRoles",
      },
    ],
  },

  capabilities: {
    kicker: "What it does",
    title: "Six capabilities, one ledger.",
    items: [
      { name: "Project tracking & reporting", text: "Managers and stakeholders monitor progress in real time, backed by detailed reports for every project.", screen: "techReports" },
      { name: "Technician check-in & check-out", text: "Field technicians check in on site when work begins and check out when it ends, so attendance is recorded as it happens.", screen: "techCheckout" },
      { name: "Timesheets & payroll", text: "Check-in and check-out times become timesheet data, which is used directly for payroll processing.", screen: "techTimesheet" },
      { name: "Resource assignment & task allocation", text: "People are assigned to projects and tasks are allocated to them, so work is distributed and monitored accurately.", screen: "mgrAllocate" },
      { name: "Project status management", text: "Each project's status is defined and updated through the resources and tasks assigned to it.", screen: "mgrProject" },
      { name: "Client project visibility", text: "Clients see how their own projects are progressing, alongside the team doing the work.", screen: "clientProject" },
    ],
  },

  showcase: {
    kicker: "The interface",
    title: "Real screens, role by role.",
    lead: "Frames from Crew Ledger's own design, one column for each of the four roles.",
    columns: [
      { role: "Field Technicians", screens: ["techHome", "techVerify", "techCheckin", "techTimesheet", "techProjects"] },
      { role: "Managers", screens: ["mgrCheckins", "mgrTimesheets", "mgrWeek", "mgrAssign"] },
      { role: "Clients", screens: ["clientReports", "clientInspection", "clientApproval", "clientWeek"] },
      { role: "Super Administrators", screens: ["adminOverview", "adminUsers", "adminUser", "adminActivity"] },
    ],
  },

  close: {
    kicker: "Crew Ledger · by NextApp",
    title: ["Built for the field.", "Accountable to everyone."],
    line: "Operational efficiency, workforce tracking and project accountability across renewable energy deployments.",
  },
};

export type FeaturedProject = {
  title: string;
  context: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github?: string;
};

export const featured: FeaturedProject[] = [
  {
    title: "E-Commerce Platform",
    context: "Professional",
    summary: "Online shopping platform for multiple fashion brands.",
    highlights: [
      "Cart, wishlist and checkout",
      "Vouchers, reward points and order tracking",
      "Server-side price validation at checkout",
      "Admin panel for products, orders, stock and sales reports",
    ],
    tech: ["Next.js", "ASP.NET Core", "SQL Server"],
  },
  {
    title: "BMS API with bKash Bill Payment",
    context: "Professional",
    summary: "Multi-tenant backend that lets residents pay service charges through bKash.",
    highlights: [
      "Bill lookup, payment and verification by transaction ID",
      "Rejects wrong amounts and already paid bills",
      "Creates the accounting voucher automatically",
      "Sends an SMS confirmation",
    ],
    tech: ["ASP.NET Core 8", "SQL Server", "EF Core", "Dapper", "JWT"],
  },
  {
    title: "FTHR, HR and Attendance System",
    context: "Professional",
    summary: "HR portal for employee records, attendance and leave.",
    highlights: [
      "Attendance sync from ZKTeco biometric devices",
      "Multi-level leave approval and holiday management",
      "Role permissions",
      "PDF and Excel reports",
    ],
    tech: ["Next.js", "ASP.NET Core", "SQL Server", "Chart.js"],
  },
  {
    title: "Mess Management System",
    context: "Personal",
    summary: "Mobile app for running shared-housing operations.",
    highlights: [
      "36-table SQL Server database with stored procedures",
      "Role and permission checks, with each mess's data isolated",
      "Automated meal rate and settlement, guarded against duplicate transactions",
      "Real-time group chat, push notifications, PDF and Excel export",
    ],
    tech: ["React Native", "ASP.NET Core (.NET 10)", "Dapper", "SignalR"],
    github: "https://github.com/habibnstu/MessManagement",
  },
];

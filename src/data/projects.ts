// projects.ts
export type ProjectType =
  | "personal project"
  | "professional contribution"
  | "other";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  type: ProjectType;
  github?: string; // Optional GitHub link
  demo?: string;   // Optional demo link
};

export const projects: Project[] = [
  // ================= PERSONAL PROJECTS =================
  {
    title: "Mess Management System",
    description:
      "A full-stack mobile app for shared-housing (mess) operations: members, seat rent, utility bills, daily meals, market expenses, payments and monthly settlement. Built on a layered Clean Architecture REST API and a 36-table SQL Server database with stored procedures and Dapper. JWT authentication with role and permission checks keeps each mess's data isolated. Meal-rate calculation, partial and advance payment allocation and settlement are automated, with safeguards against duplicate transactions. Also includes real-time group chat, push notifications, PDF receipts and Excel report export.",
    tech: ["React Native (Expo)", "ASP.NET Core (.NET 10)", "SQL Server", "Dapper", "SignalR", "JWT"],
    type: "personal project",
    github: "https://github.com/habibnstu/MessManagement",
  },
 
  {
    "title": "TechJobs Web and Mobile Application",
    "description": "A full-stack job portal built with ASP.NET Core Web API and Angular. Features role-based dashboards for Admin, Employer, and JobSeeker, JWT authentication, job posting, applications, profile management, and CV upload with search, filter, and pagination.",
    "tech": [
      "ASP.NET Core Web API",
      "Angular",
      "TypeScript",
      "EF Core",
      "SQL Server",
      "JWT",
      "AutoMapper",
      "FluentValidation"
    ],
    "type": "personal project",
    "github": "https://github.com/habibnstu/TechJobs-Web-and-Mobile-Application-"
  },
  {
    "title": "IT Skill Development & Campus Ambassador Management System",
    "description": "ASP.NET Core MVC web application for managing IT training center operations, including course enrollment, campus ambassador referrals, commission tracking, withdrawals, and admin dashboard with analytics.",
    "tech": [
      "ASP.NET Core MVC",
      "SQL Server",
      "Identity Framework",
      "Bootstrap",
      "JavaScript"
    ],
    "type": "personal project",
    "github": "https://github.com/habibnstu/SkillDev-Course-Referral-System"
  },
  {
    "title": "AmarCart ASP.NET Core eCommerce Website",
    "description": "A fully functional eCommerce web application built with ASP.NET Core MVC featuring product catalog, shopping cart, order management, role-based admin access, EF Core Code-First, and session-based cart.",
    "tech": [
      "ASP.NET Core MVC",
      "EF Core",
      "SQL Server",
      "Identity Framework",
      "Bootstrap 5",
      "Font Awesome"
    ],
    "type": "personal project",
    "github": "https://github.com/habibnstu/AmarCart-Ecommerce"
  },
  {
    "title": "FishBazaar Node.js eCommerce",
    "description": "Full-featured eCommerce application built with Node.js, Express, and MongoDB featuring product catalog with image upload, dynamic cart system, user registration/login, admin dashboard, and category/subcategory management.",
    "tech": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "raz (Razor for Node)",
      "jQuery",
      "AJAX"
    ],
    "type": "personal project",
    "github": "https://github.com/habibnstu/fishbazaar-ecommerce-node-mongo"
  },

  // ================= PROFESSIONAL CONTRIBUTIONS =================
  {
    title: "E-Commerce Platform",
    description:
      "A full online shopping platform for multiple fashion brands. Customers can browse, search, save to wishlist, pay online or by cash, apply vouchers, earn and redeem reward points and follow their orders. The admin panel covers products, orders, invoices, discounts, stock, banners, blogs and SEO.",
    tech: ["Next.js 16", "React", "Tailwind CSS", "ASP.NET Core", "SQL Server"],
    type: "professional contribution",
  },
  {
    title: "Mingle InStyle App",
    description:
      "The mobile shopping app for the Mingle fashion store. It includes product discovery, offers, cart, checkout, order tracking and a community area where users post, comment and chat, with admin approval and moderation tools.",
    tech: ["React Native", "Expo Router", "Push Notifications", "i18next"],
    type: "professional contribution",
  },
  {
    title: "PropHub Mobile App",
    description:
      "A property management app that connects owners, tenants and residents. Owners manage buildings, units, bills and collections. Tenants send connection requests, track expenses and file complaints. It also has to-let search and prayer times.",
    tech: ["React Native", "Expo"],
    type: "professional contribution",
  },
  {
    title: "PropHub Web",
    description:
      "The web version of PropHub, with separate dashboards for owners, tenants and society members, plus a public property listing page.",
    tech: ["Next.js", "React", "Tailwind CSS"],
    type: "professional contribution",
  },
  {
    title: "VMS, Building Management System",
    description:
      "Software for building committees to handle owners, monthly service charges, gas purchase and usage, suppliers, staff, complaints and accounts, with online payment and automatic SMS and email messages.",
    tech: ["Next.js", "Tailwind CSS", "Chart.js", "ASP.NET Core", "SQL Server"],
    type: "professional contribution",
  },
  {
    title: "FTHR, HR Management System",
    description:
      "An HR portal for employee records, daily and monthly attendance, leave applications and approvals, holidays and role permissions. Attendance data syncs from ZKTeco devices.",
    tech: ["Next.js", "Tailwind CSS", "Chart.js", "ASP.NET Core", "SQL Server"],
    type: "professional contribution",
  },
  {
    title: "FtSoftwareAPI",
    description:
      "The central backend used by business applications for POS, e-commerce, inventory, accounts, HR, billing and building management, organised in separate API and service layers.",
    tech: ["ASP.NET Core 6", "C#", "SQL Server", "EF Core", "Dapper", "JWT", "Swagger"],
    type: "professional contribution",
  },
  {
    title: "FTPOS, Point of Sale System",
    description:
      "A retail system for sales, purchase, item transfer and return, discounts, stock, barcode and thermal label printing, sales reports and accounting.",
    tech: ["ASP.NET Core 6 MVC", "SQL Server", "ReportViewer", "ZXing", "ASP.NET Core Web API"],
    type: "professional contribution",
  },
  {
    title: "FT Accounts (FTMVCCoreUI)",
    description:
      "An accounting web application for chart of accounts, voucher entry, group and ledger reports, and module and role based access.",
    tech: ["ASP.NET Core 6 MVC", "SQL Server"],
    type: "professional contribution",
  },
  {
    title: "FT Dashboard",
    description:
      "A management dashboard for a garment business with modules for merchandising, sourcing, planning, inspection, shipping, assets and KPI reports.",
    tech: ["ASP.NET MVC 5", ".NET Framework 4.8", "Entity Framework", "Dapper", "RDLC Reports", "ASP.NET Web Forms"],
    type: "professional contribution",
  },
  {
    title: "FtSoftware ERP",
    description:
      "A web-based ERP covering accounts, commercial, compliance, HR, admin and IT operations.",
    tech: ["ASP.NET Web Forms", "C#", "SQL Server", "AWS S3"],
    type: "professional contribution",
  },
  {
    title: "BMS API with bKash Bill Payment",
    description:
      "A multi-tenant backend for building management that lets residents pay service charges through bKash. bKash looks up a flat's monthly bill, sends the payment details and can verify it later by transaction ID. The API rejects wrong amounts and already paid bills, then marks the bill as paid, records the payment, creates the accounting voucher and sends an SMS confirmation. The same project also contains the PropHub APIs for properties, tenants, bills, expenses and complaints.",
    tech: ["ASP.NET Core 8", "C#", "SQL Server", "EF Core", "Dapper", "JWT", "Swagger"],
    type: "professional contribution",
  },
  {
    title: "Exam Management Platform",
    description:
      "Contributed to internal exam management system including workflows and reporting modules.",
    tech: ["ASP.NET Core", "SQL Server"],
    type: "professional contribution",
  },

  // ================= OTHER PROJECTS =================
  
  {
    "title": "Fisheries Farm Management System (FFMS)",
    "description": "Comprehensive SQL Server database solution for fisheries farm management including fish stock, feeding schedules, sales transactions, employee records with advanced SQL features like indexing, triggers, views, stored procedures, and complex queries with aggregations, CTEs, and ranking functions.",
    "tech": [
      "SQL Server",
      "T-SQL",
      "DDL",
      "DML",
      "Stored Procedures",
      "Triggers",
      "Views",
      "Indexes"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/Fisheries-Farm-Management-System-SQL"
  },
  {
    "title": "JobSeeker Skill Master-Detail App (Angular)",
    "description": "Full-stack master-detail application for managing JobSeekers and their Skills using ASP.NET Core Web API and Angular with reactive forms, image upload, real-time form updates, and clean responsive UI.",
    "tech": [
      "Angular",
      "TypeScript",
      "ASP.NET Core Web API",
      "EF Core",
      "SQL Server",
      "RxJS",
      "Bootstrap"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/jobseeker-skill-master-details-angular"
  },
  {
    "title": "Product Master-Details ASP.NET MVC",
    "description": "ASP.NET MVC project showcasing master-detail relationships for Products and Colors with full CRUD operations, image upload and preview, AJAX-powered dynamic color addition, and responsive UI using Bootstrap 5.",
    "tech": [
      "ASP.NET MVC",
      "C#",
      "jQuery",
      "AJAX",
      "Bootstrap 5",
      "Font Awesome",
      "SQL Server"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/ProductMasterDetails-ASPNetMVC"
  },
  {
    "title": "C# Generic Repository Pattern with Factory & DI",
    "description": "C# console application demonstrating Generic Repository Pattern combined with Factory Pattern and Dependency Injection principles, performing CRUD operations on entities like Brand, Category, and Product using in-memory data store.",
    "tech": ["C#", ".NET Console Application", "OOP", "Design Patterns", "DI"],
    "type": "other",
    "github": "https://github.com/habibnstu/CSharp-Generic-Repository-Pattern"
  },
  {
    "title": "CustomerHub ASP.NET Core CRUD with Master-Detail",
    "description": "Complete ASP.NET Core MVC project demonstrating CRUD operations using Entity Framework Core Code-First approach with Customer and Delivery Address management, image upload with storage, master-detail form handling, and AJAX-based editing.",
    "tech": [
      "ASP.NET Core MVC",
      "EF Core",
      "SQL Server",
      "Bootstrap 5",
      "AJAX",
      "C#"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/CustomerHub-EFCore-ASP.NET-MasterDetail"
  },
  {
    "title": "Company Management System (ADO.NET, XML & Reporting)",
    "description": "Desktop-based Company Management System built using ADO.NET, XML, and Crystal Reports with essential CRUD operations, XML-based data import/export, and printable reports for managing company, employee, and department data.",
    "tech": [
      "C#",
      ".NET Framework",
      "Windows Forms",
      "ADO.NET",
      "SQL Server",
      "XML",
      "Crystal Reports"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/CompanyManagement-ADO-XML-Report"
  },
  {
    "title": "PatientCare Management App",
    "description": "Robust ASP.NET Core MVC web application for managing patient records and medical tests with dynamic test association, data aggregation summaries (total, max, min, average fees), image upload, and responsive UI with Bootstrap 5.",
    "tech": [
      "ASP.NET Core MVC",
      "C#",
      "SQL Server",
      "Bootstrap 5",
      "jQuery",
      "AJAX",
      "Font Awesome"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/PatientCare-Management-App"
  },
  {
    "title": "JobSeeker Skill Master-Detail App (React)",
    "description": "Full-stack application for managing JobSeekers and their Skills using ASP.NET Core Web API and React with master-detail structure, real-time form handling, file upload, and clean responsive UI.",
    "tech": [
      "React",
      "ASP.NET Core Web API",
      "EF Core",
      "SQL Server",
      "Axios",
      "React-Bootstrap"
    ],
    "type": "other",
    "github": "https://github.com/habibnstu/jobseeker-skill-master-details-react"
  },
  {
    "title": "Frontend Portfolio Website",
    "description": "Responsive HTML5/CSS3 website demonstrating frontend fundamentals with clean design and modern layout techniques.",
    "tech": ["HTML5", "CSS3"],
    "type": "other",
    "github": "https://github.com/habibnstu/html-css-webdev-project"
  }

];
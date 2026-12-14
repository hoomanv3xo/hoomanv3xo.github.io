/* ==========================================================
   CONTENT: edit your text here. You rarely need other files.
   - Text in quotes can include <b>bold</b> and other simple HTML.
   - Keep the commas and quotes. Each block is { ... },
   ========================================================== */

const GH = "https://github.com/hoomanv3xo";

window.SITE = {

  /* Header shown at the top of the page */
  name: "Hooman Vahdat",
  tagline: "Software Developer · Data Analyst · Toronto",
  githubButton: GH,
  /* Resume files (put the PDFs in this folder). Use "" to hide a button. */
  resume: "Hooman.Vahdat.Software.Developer.pdf",
  resumeLabel: "Resume · Software Developer",
  resume2: "Hooman.Vahdat.Data.Analyst.pdf",
  resume2Label: "Resume · Data Analyst",
  photo: "hooman.gif",   /* your picture, shown beside your name */
  hint: "tap a node to explore, or switch to list view",   /* small line on the graphics page; "" to hide */

  /* The intro shown in "View as list" */
  intro: {
    greeting: "Hi, I'm Hooman",
    summary: "Software developer and data analyst in the Greater Toronto Area. I build full-stack apps backed by SQL, and I test and measure them.",
    sections: [
      { title: "What I work with", items: [
        "<b>Software:</b> C#/.NET (ASP.NET Core, Blazor), Java (Spring Boot), Python (Flask, Django), JavaScript/TypeScript, React, and Angular.",
        "<b>Data:</b> SQL, pandas, scikit-learn, XGBoost, Streamlit. Projects include SaaS churn, payment funnel, and healthcare risk analysis."
      ]},
      { title: "Currently", items: [
        "Building Subtract, a free, privacy-first subscription tracker that doesn't need a bank login",
        "Completing a B.Sc. in Computing Science (BCS) Open Learning at Thompson Rivers University",
        "Volunteering as a data analyst with Data for Good Toronto"
      ]},
      { title: "Education", items: [
        "Certificate in Computer Programming Applications, Toronto Metropolitan University",
        "Computer Networking Technician Diploma (MCSE specialization), CDI College"
      ]}
    ],
    /* Add a "url" to any of these to make it a link */
    more: [
      { label: "GitHub",        url: GH },
      { label: "LinkedIn",      url: "https://www.linkedin.com/in/hoomanvahdat" },
      { label: "Blog",          url: "http://hoomanvahdat0.github.io" },
      { label: "Indie Hackers", url: "https://www.indiehackers.com/hoomanxo" },
      { label: "Upwork",        url: "https://www.upwork.com/freelancers/~01296bbcc2396a072c?mp_source=share" }
    ],
    email: "hoomanv3@gmail.com",
    buttons: [
      /* "icon" is optional: put the image file in this folder. If it is missing, the button shows text only. */
      { label: "Email",     url: "mailto:hoomanv3@gmail.com",                 icon: "email.gif" },
      { label: "GitHub",    url: GH,                                          icon: "github.webp" },
      { label: "LinkedIn",  url: "https://www.linkedin.com/in/hoomanvahdat",  icon: "linkedin.webp" },
      { label: "Instagram", url: "https://www.instagram.com/hooman_the_coder", icon: "instagram.jpg" }
    ]
  },

  /* ------------------------------------------------------
     NODES: the circles in the 3D graphic and the rows in the list.
     kind:  "me" | "skill" | "done" | "prog" | "contact"
            ("done" = green, "prog" = amber)
     tag:   the small status label
     desc:  the description
     links: optional buttons, e.g. links: [{ text: "GitHub", url: "..." }, { text: "Live demo", url: "..." }]
     To ADD A PROJECT: copy one project block, change the words,
     and keep it between "Skills" and "Contact".
     Projects are placed in the 3D scene automatically, in the order listed.
     (Advanced: add  pos: [x, y, z]  to place one by hand.)
     ------------------------------------------------------ */
  nodes: [
    { id: "me", title: "Hooman", kind: "me", tag: "about me",
      pos: [-7, 0, 0],
      desc: "Software developer in the Toronto area. I'm studying for an M.Sc. in Data Science and a B.Sc. in Computer Science, part-time, and building a portfolio across data and full-stack work. I'm looking for junior to mid full-stack, backend or data analyst roles.",
      link: GH, linkText: "github.com/hoomanv3xo" },

    { id: "skills", title: "Skills", kind: "skill", tag: "stack",
      pos: [-3.8, 0, 0],
      desc: "Languages: C#, Python, Java, JavaScript, T-SQL. Frameworks: ASP.NET Core, Blazor, Entity Framework Core, Spring Boot, Flask. Data and tools: SQL Server, MySQL, SQLite, xUnit, REST APIs, GitHub Actions, Git." },

    /* ---- Projects ---- */

     { title: "Pocket Forecast A React Native weather app for iPhone", kind: "done", tag: "in progress",
      desc: "Search for a city and see current conditions and a 7-day forecast. I built it to learn mobile development after creating the web version of the same idea, porting the API layer and writing the navigation and touch UI from scratch.
      City search with region and country, up to 5 matches
      Current temperature, feels-like, humidity, wind, and conditions
      7-day forecast with highs and lows, plus a °C/°F toggle
      Loading, "not found", and network-error states with a retry button
      Built with: React Native · Expo (SDK 58) · TypeScript · Expo Router · Open-Meteo API
      links: [{ text: "GitHub", url: GH + "/mobileforecast" }] },
     
    { title: "Ticket Tracker", kind: "done", tag: "completed",
      desc: "Support-ticket app in Blazor with EF Core and SQL Server: status workflow, filtering, comments, T-SQL stored procedures and a view, and xUnit tests.",
      links: [{ text: "GitHub", url: GH + "/TicketTracker" }] },

    { title: "CSV Analytics Dashboard", kind: "done", tag: "completed",
      desc: "Spring Boot + MySQL. Upload a CSV and get descriptive statistics and charts back. Rows are saved with batched JDBC inserts (batch size 1,000, rewriteBatchedStatements=true), and a built-in timing panel shows where the time goes. A 50,000-row file uploads and charts in about 3.1 s (average of 3 runs).",
      links: [{ text: "GitHub", url: GH + "/spring-data-dashboard" }] },

    { title: "Dept Data Assistant", kind: "done", tag: "completed",
      desc: "A Flask app where an LLM agent answers natural-language questions by calling SQLite query tools. Passed a 15-question eval (15/15) at 3.5 s average response.",
      links: [{ text: "GitHub", url: GH + "/dept-data-agent" }] },

    { title: "Subscription Analysis", kind: "done", tag: "completed",
      desc: "MySQL cleaning and analysis of nine raw CSV datasets (customers, subscriptions, payments, cancellations, frontend events), with a schema, cleaning scripts, 13 analysis queries and a reporting view.",
      links: [{ text: "GitHub", url: GH + "/Subscription-Data-Cleaning-Analysis-Project" }] },

    { title: "Payment Funnel Analysis", kind: "done", tag: "completed",
      desc: "Funnel analysis of payment data, built on a synthetic dataset.",
      links: [{ text: "GitHub", url: GH + "/Payment-Funnel-Analysis-SaaS-FinTech" }] },

    { title: "React Weather Dashboard", kind: "done", tag: "completed",
      desc: "React and Vite dashboard using Open-Meteo data and Recharts, deployed on Vercel.",
      links: [{ text: "GitHub", url: GH + "/React-Weather-Dashboard" }, { text: "Live Site", url: "https://hooman-weather.vercel.app/" }] },

    { title: "Subtract", kind: "prog", tag: "in progress",
      desc: "A subscription tracker that needs no bank linking. Flask and SQLite, with receipt forwarding and reminders.",
      links: [{ text: "GitHub", url: GH + "/Subtract" }, { text: "Live Site", url: "https://hoomanxo.github.io/subtract" }] },

    /* ---- Contact (keep last) ---- */
    { id: "contact", title: "Contact", kind: "contact", tag: "get in touch",
      pos: [6.6, 0, 0],
      desc: "Open to freelance work and full-time roles. The fastest way to reach me is through GitHub.",
      link: GH, linkText: "github.com/hoomanv3xo" }
  ]
};

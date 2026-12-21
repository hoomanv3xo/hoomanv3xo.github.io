

const GH = "https://github.com/hoomanv3xo";

window.SITE = {

  /* Header shown at the top of the page */
  name: "Hooman Vahdat",
  tagline: "Software Developer · Data Analyst · Toronto",
  githubButton: GH,
  /* Resume files (put the PDFs in this folder). Use "" to hide a button. */
  resume: "Hooman.Vahdat.Software.Developer.pdf",
  resumeLabel: "Dev Resume",
  resume2: "Hooman.Vahdat.Data.Analyst.pdf",
  resume2Label: "Data Resume",
  photo: "hooman.gif",   /* your picture, shown beside your name */
  hint: "tap a node to explore, or switch to list view",   /* small line on the graphics page; "" to hide */

  /* The intro shown in "View as list" */
  intro: {
    greeting: "Hi, I'm Hooman",
    summary: "Software developer and data analyst in the Greater Toronto Area. I build full-stack apps backed by SQL, and I test and measure them.",
    sections: [
      { title: "What I work with", items: [
        "<b>Software:</b> React Native, TypeScript, Expo,  C#/.NET (ASP.NET Core, Blazor), Java (Spring Boot), Python (Flask, Django), JavaScript/TypeScript, React, and Angular.",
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
      desc: "Software developer in the Toronto area. I'm studying for a B.Sc. in Computer Science and building a portfolio across data and full-stack work. I'm looking for junior to mid full-stack, backend or data analyst roles.",
      links: [{ text: "GitHub", url: GH }] },

    { id: "skills", title: "Skills", kind: "skill", tag: "stack",
      pos: [-3.8, 0, 0],
      desc: "Languages: React Native, TypeScript, Expo, C#, Python, Java, JavaScript, T-SQL. Frameworks: ASP.NET Core, Blazor, Entity Framework Core, Spring Boot, Flask. Data and tools: SQL Server, MySQL, SQLite, xUnit, REST APIs, GitHub Actions, Git." },

    /* ---- Projects ---- */
    
       { title: "Weather Dashboard on Azure", kind: "done", tag: "completed",
         desc: "React and TypeScript weather dashboard deployed on Azure Static Web Apps. Search any city for current conditions, a 24-hour temperature chart and a daily forecast. A serverless Azure Functions API in Node.js and TypeScript saves favourite cities to Azure Table Storage, and GitHub Actions runs 74 Jest tests before every deploy.",
         links: [{ text: "Live demo", url: "https://lemon-field-06b26b110.6.azurestaticapps.net" },
          { text: "GitHub", url: GH + "/azure-weather-dashboard" }] },

{ title: "Ticket Tracker", kind: "done", tag: "completed",
  desc: "C# and .NET support ticket tracker built with Blazor and Entity Framework Core over SQL Server. Users create, update and track tickets, with T-SQL queries behind the views and xUnit tests covering the core logic.",
  links: [{ text: "GitHub", url: GH + "/ticket-tracker" }] },

{ title: "Department Data Assistant", kind: "done", tag: "completed",
  desc: "Flask AI agent that answers plain-English questions about a synthetic university database. The Cohere API picks which SQL tool to call over SQLite, then writes the answer. Passed 15 of 15 evaluation questions with a 3.5 second average response time.",
  links: [{ text: "GitHub", url: GH + "/dept-data-agent" }] },

{ title: "CSV Analytics Dashboard", kind: "done", tag: "completed",
  desc: "Spring Boot and MySQL dashboard in Java 21 that loads CSV files through JPA and shows the results in Chart.js charts. Batched JDBC inserts of 1,000 rows load 50,000 rows in about 3.1 seconds.",
  links: [{ text: "GitHub", url: GH + "/spring-data-dashboard" }] },

{ title: "GPU Inference Bench", kind: "done", tag: "completed",
  desc: "CUDA C++ and LLM inference benchmarks run on a Google Colab T4 GPU. A tiled matrix multiply kernel ran about 2.1x faster than the naive version at 4096, measured against cuBLAS. vLLM served Qwen2.5 0.5B 4.8x faster than Hugging Face Transformers at batch 1 and 2.2x faster at batch 64.",
  links: [{ text: "GitHub", url: GH + "/gpu-inference-bench" }] },

{ title: "Train Signal Simulator", kind: "done", tag: "completed",
  desc: "C++17 railway signalling simulator with a fail-safe sensor rule and 29 automated tests. Trains run on a one-way line split into track blocks, each protected by a RED, YELLOW or GREEN signal. Every tick, an interlocking reads the block sensors, sets the signals and moves the trains forward, stopping any train at a red signal.",
  links: [{ text: "GitHub", url: GH + "/train-signal-sim" }] },

{ title: "Laptop Dashboard", kind: "done", tag: "completed",
  desc: "iPhone app built with Expo and TypeScript that shows live stats from a Windows laptop over Wi-Fi. A read-only Flask server uses psutil to report CPU, memory and running processes as JSON.",
  links: [{ text: "GitHub", url: GH + "/laptop-dashboard" }] },

{ title: "Subtract", kind: "done", tag: "completed",
  desc: "Subscription tracker that needs no bank linking. Add subscriptions to see monthly and yearly totals, categories and renewal dates, with cancel links, calendar reminders and backup and restore. Data stays in the browser, with no account needed.",
  links: [{ text: "Live demo", url: "https://hoomanxo.github.io/subtract/" }] },

{ title: "Dataset Explorer", kind: "done", tag: "completed",
  desc: "Vue 3 front end with a Flask and pandas back end. Upload a CSV to preview it as a table, see stats for each column and check correlations between columns.",
  links: [{ text: "GitHub", url: GH + "/dataset-explorer" }] },

{ title: "Diabetes Prediction System", kind: "done", tag: "completed",
  desc: "Streamlit web app with a scikit-learn Random Forest trained on the Pima dataset of 768 patients, plus a live BMI calculator. Balanced class weights raised cross-validated recall from about 59% to 68%, with 76.9% accuracy.",
  links: [{ text: "Live demo", url: "https://hooman-diabetes-prediction-system.streamlit.app" },
          { text: "GitHub", url: GH + "/diabetes-prediction-system" }] },

    /* ---- Contact (keep last) ---- */
    { id: "contact", title: "Contact", kind: "contact", tag: "get in touch",
      pos: [6.6, 0, 0],
      desc: "Open to freelance work and full-time roles. The fastest way to reach me is through GitHub.",
      links: [{ text: "GitHub", url: GH }] }
  ]
};

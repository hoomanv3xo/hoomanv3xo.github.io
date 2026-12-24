/* ============================================================
   content.js: all the text and links on the site.
   Edit this file to change your details or projects.
   ============================================================ */

const PROFILE={
  name:"Hooman Vahdat",
  firstName:"Hooman",
  tagline:"Software Developer · Data Analyst · Toronto",
  photo:"hooman.gif",
  bio:"Software developer and data analyst in the Greater Toronto Area. I build full-stack apps backed by SQL, and I test and measure them.",
  dataNote:"Projects include SaaS churn, payment funnel, and healthcare risk analysis.",
  currently:[
    "Building Subtract, a free, privacy-first subscription tracker that doesn’t need a bank login",
    "Completing a B.Sc. in Computing Science (BCS) Open Learning at Thompson Rivers University",
    "Volunteering as a data analyst with Data for Good Toronto"
  ],
  education:[
    "Certificate in Computer Programming Applications, Toronto Metropolitan University",
    "Computer Networking Technician Diploma (MCSE specialization), CDI College"
  ],
  email:"hoomanv3@gmail.com",
  github:"https://github.com/hoomanv3xo",
  resumes:[["Dev Resume","Hooman.Vahdat.Software.Developer.pdf"],["Data Resume","Hooman.Vahdat.Data.Analyst.pdf"]]
};

/* Projects. s = "completed" or "in progress"; k = filter groups (web, data, systems, mobile);
   x = stack tags; l = [label, link] buttons. */
const P=[
 {t:"Weather Dashboard on Azure",s:"completed",k:["web"],x:["React","TypeScript","Azure Functions","Jest"],d:"React and TypeScript weather dashboard deployed on Azure Static Web Apps. Search any city for current conditions, a 24-hour temperature chart and a daily forecast. A serverless Azure Functions API in Node.js and TypeScript saves favourite cities to Azure Table Storage, and GitHub Actions runs 74 Jest tests before every deploy.",l:[["Live demo","https://lemon-field-06b26b110.6.azurestaticapps.net"],["GitHub","https://github.com/hoomanv3xo/azure-weather-dashboard"]]},
 {t:"Ticket Tracker",s:"completed",k:["web"],x:["C#",".NET","Blazor","SQL Server"],d:"C# and .NET support ticket tracker built with Blazor and Entity Framework Core over SQL Server. Users create, update and track tickets, with T-SQL queries behind the views and xUnit tests covering the core logic.",l:[["GitHub","https://github.com/hoomanv3xo/ticket-tracker"]]},
 {t:"Department Data Assistant",s:"completed",k:["data"],x:["Flask","Cohere API","SQLite"],d:"Flask AI agent that answers plain-English questions about a synthetic university database. The Cohere API picks which SQL tool to call over SQLite, then writes the answer. Passed 15 of 15 evaluation questions with a 3.5 second average response time.",l:[["GitHub","https://github.com/hoomanv3xo/dept-data-agent"]]},
 {t:"CSV Analytics Dashboard",s:"completed",k:["web","data"],x:["Java 21","Spring Boot","MySQL","Chart.js"],d:"Spring Boot and MySQL dashboard in Java 21 that loads CSV files through JPA and shows the results in Chart.js charts. Batched JDBC inserts of 1,000 rows load 50,000 rows in about 3.1 seconds.",l:[["GitHub","https://github.com/hoomanv3xo/spring-data-dashboard"]]},
 {t:"GPU Inference Bench",s:"completed",k:["systems","data"],x:["CUDA C++","vLLM","Colab T4"],d:"CUDA C++ and LLM inference benchmarks run on a Google Colab T4 GPU. A tiled matrix multiply kernel ran about 2.1x faster than the naive version at 4096, measured against cuBLAS. vLLM served Qwen2.5 0.5B 4.8x faster than Hugging Face Transformers at batch 1 and 2.2x faster at batch 64.",l:[["GitHub","https://github.com/hoomanv3xo/gpu-inference-bench"]]},
 {t:"Train Signal Simulator",s:"completed",k:["systems"],x:["C++17","29 tests"],d:"C++17 railway signalling simulator with a fail-safe sensor rule and 29 automated tests. Trains run on a one-way line split into track blocks, each protected by a RED, YELLOW or GREEN signal. Every tick, an interlocking reads the block sensors, sets the signals and moves the trains forward, stopping any train at a red signal.",l:[["GitHub","https://github.com/hoomanv3xo/train-signal-sim"]]},
 {t:"Laptop Dashboard",s:"completed",k:["mobile"],x:["Expo","TypeScript","Flask","psutil"],d:"iPhone app built with Expo and TypeScript that shows live stats from a Windows laptop over Wi-Fi. A read-only Flask server uses psutil to report CPU, memory and running processes as JSON.",l:[["GitHub","https://github.com/hoomanv3xo/laptop-dashboard"]]},
 {t:"Subtract",s:"completed",k:["web"],x:["JavaScript","Browser storage"],d:"Subscription tracker that needs no bank linking. Add subscriptions to see monthly and yearly totals, categories and renewal dates, with cancel links, calendar reminders and backup and restore. Data stays in the browser, with no account needed.",l:[["Live demo","https://hoomanxo.github.io/subtract/"]]},
 {t:"Dataset Explorer",s:"completed",k:["web","data"],x:["Vue 3","Flask","pandas"],d:"Vue 3 front end with a Flask and pandas back end. Upload a CSV to preview it as a table, see stats for each column and check correlations between columns.",l:[["GitHub","https://github.com/hoomanv3xo/dataset-explorer"]]},
 {t:"Diabetes Prediction System",s:"completed",k:["data"],x:["Streamlit","scikit-learn"],d:"Streamlit web app with a scikit-learn Random Forest trained on the Pima dataset of 768 patients, plus a live BMI calculator. Balanced class weights raised cross-validated recall from about 59% to 68%, with 76.9% accuracy.",l:[["Live demo","https://hooman-diabetes-prediction-system.streamlit.app"],["GitHub","https://github.com/hoomanv3xo/diabetes-prediction-system"]]}
];
const SW=["React Native","TypeScript","Expo","C#/.NET","ASP.NET Core","Blazor","Java (Spring Boot)","Python (Flask, Django)","JavaScript","React","Angular"];
const DATA=["SQL","pandas","scikit-learn","XGBoost","Streamlit"];
const MORE=[["Blog","http://hoomanvahdat0.github.io"],["Indie Hackers","https://www.indiehackers.com/hoomanxo"],["Upwork","https://www.upwork.com/freelancers/~01296bbcc2396a072c?mp_source=share"]];
const CONTACT=[["Dev Resume","Hooman.Vahdat.Software.Developer.pdf",1],["Data Resume","Hooman.Vahdat.Data.Analyst.pdf"],["Email","mailto:hoomanv3@gmail.com"],["GitHub","https://github.com/hoomanv3xo"],["LinkedIn","https://www.linkedin.com/in/hoomanvahdat"],["Instagram","https://www.instagram.com/hooman_the_coder"]];
/* Big numbers at the top of the list page */
const STATS=[["10","projects shipped"],["74","Jest tests before each deploy"],["15/15","agent eval questions passed"],["3.1 s","to load 50,000 rows"]];
/* Filter chips above the projects */
const FILTERS=[["all","All"],["web","Web"],["data","Data & AI"],["systems","Systems"],["mobile","Mobile"]];
/* Hover colour for each filter group */
const HC={web:"#f87171",data:"#6ee7b7",systems:"#7cc4f2",mobile:"#c4a1ff"};

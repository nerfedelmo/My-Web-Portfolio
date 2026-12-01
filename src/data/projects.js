export const projects = [

  {
    title: "Capstone Project - SmileCheck Dental Clinic Web Application",
    description:
      "A full-stack, enterprise-grade dental practice management platform. Designed specifically for modern dental practices, it bridges clinical operations and patient engagement into a single secure, intuitive ecosystem.",
    stack: "React | TypeScript | Tailwind CSS | Express | PostgreSQL | Groq SDK",
    tags: ["React", "TypeScript", "Tailwind CSS", "Express", "PostgreSQL", "Groq SDK"],
    githubUrl: "https://github.com/nerfedelmo/SmileCheck-System",
    liveUrl: "https://smile-check-system-rouge.vercel.app/",
    isCarousel: true,
    carouselImages: [
      "/images/SmileCheck_LandingPage.png",
      "/images/SmileCheck_About.png",
      "/images/SmileCheck_Booking.png",
      "/images/SmileCheck_Dashboard.png",
      "/images/SmileCheck_AddServices.png",
      "/images/SmileCheck_AddDental.png",
      "/images/SmileCheck_AddTreatment.png",
      "/images/IMG_2847.jpg",
      "/images/IMG_2850.jpg",
      "/images/IMG_2865.jpg",
    ],
  },
  {
    title: "Home SIEM & Detection Lab",
    description:
      "Multi-VM VMware Workstation security lab connecting an Ubuntu Splunk Enterprise server, a Windows 10 endpoint (Sysmon + Splunk Universal Forwarder), and a Kali Linux attacker machine. Simulated Hydra/SMB brute-force attacks and built EventCode=4625 detection alerts across winlog and sysmon indexes.",
    stack: "Splunk Enterprise | Sysmon | VMware Workstation | Kali Linux",
    tags: ["Splunk", "Sysmon", "VMware", "Kali Linux", "Threat Detection", "MITRE T1110"],
    githubUrl: null,
    liveUrl: null,
    statusLabel: "VMware Local Lab",
    isCarousel: true,
    carouselImages: [
      "/images/siem-lab/1-splunk-ubuntu-server.png",
      "/images/siem-lab/2-kali-hydra-smb-attack.jpg",
      "/images/siem-lab/3-splunk-eventcode-4625.jpg",
      "/images/siem-lab/4-splunk-logon-stats.png",
      "/images/siem-lab/5-splunk-soc-alert-setup.png",
      "/images/siem-lab/6-splunk-alert-triggered.jpg",
    ],
  },
  {
    title: "EV Population Analysis",
    description:
      "Enterprise Data Analytics pipeline that cleaned and transformed over 280,000 electric vehicle records into an optimized Snowflake schema, paired with an interactive Power BI business intelligence dashboard.",
    stack: "MS Excel | Power BI",
    tags: ["Power BI", "Data Modeling", "Snowflake Schema", "Forecasting"],
    githubUrl: "https://github.com/nerfedelmo/Electronic-Vehicles-Population-Dataset",
    liveUrl: null,
    isCarousel: true,
    carouselImages: [
      "/images/DataAnalytics_Overview.png",
      "/images/DataAnalytics_Forecast.png",
      "/images/DataAnalytics_CleanData.png",
      "/images/DataAnalytics_Raw.png",
    ],
  },
  {
    title: "Crisis Compass",
    description:
      "An emergency response Android platform featuring an AI first-aid assistant and live geospatial tracking for regional evacuation shelters, hospitals, and relief centers. Developed for the 2024 Cloudstaff Hackathon.",
    stack: "Android Studio | Dify.AI",
    tags: ["Android", "AI / LLM", "Dify.AI", "Geospatial", "Crisis Mgmt"],
    githubUrl: "https://github.com/nerfedelmo/CrisisCompass",
    liveUrl: null,
    thumbnail: "/images/Crisis Compass Logo.png",
    isCarousel: false,
  },
];

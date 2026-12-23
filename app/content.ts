export const portfolio = {
  name: "Harshit Chaudhary", initials: "HC", role: "AI & ML Engineer", location: "Gandhinagar, India",
  statement: "I turn AI research into deployed systems.",
  about: "I research and build production AI systems, spanning police training technology, Bayesian active learning for pharma, and autonomous robotics.",
  email: "chaudharyharshit1775@gmail.com", github: "https://github.com/HarshitChaudhary1707",
  linkedin: "https://www.linkedin.com/in/harshit-chaudhary-33b8141ab/", resume: "/resume.pdf",
  url: "https://harshitchaudhary1707.github.io", title: "Harshit Chaudhary | AI & ML Engineer",
  nav: [["Projects","projects"],["Experience","experience"],["Contact","contact"]],
  ui: { home:"Home", navigation:"Main navigation", skip:"Skip to content", theme:"Light mode", projects:"View projects", resume:"Download resume", github:"GitHub", linkedin:"LinkedIn", selected:"Selected projects", experience:"Experience", skills:"Technical skills", background:"Leadership & education", contact:"Contact", about:"About", built:"Implementation", outcome:"Outcome", top:"Back to top" },
  evidence: [
    {value:"100%", label:"Block rate on 62 WAF patterns", project:"CyberGAN", target:"project-cybergan"},
    {value:"<15 cm", label:"Vision-based landing accuracy", project:"GPS-Denied Drone", target:"project-drone"},
    {value:"Up to 80%", label:"Fewer formulation experiment cycles", project:"Ultraceuticals", target:"pharma"}
  ],
  projects: [
    {id:"cybergan", links:[{label:"View SOC dashboard", href:"https://github.com/HarshitChaudhary1707/CyberGan/blob/main/dashboard.png"}], title:"CyberGAN", field:"Reinforcement learning", date:"May 2026", problem:"Can a defender learn to block attacks while its opponent learns alongside it?", built:"Co-evolving Red and Blue PPO agents trained over 300 epochs. A real-time dashboard tracks ELO ratings, with self-healing and automated incident response.", outcome:"Deployed Blue as a live SOC agent. It achieved a 100% block rate on 62 WAF patterns. Recorded ELO ratings were Blue 1372 and Red 628."},
    {id:"drone", links:[{label:"View on GitHub", href:"https://github.com/HarshitChaudhary1707/Drone-gps-denied"}], title:"GPS-Denied Drone", field:"Autonomous robotics", date:"Jan – Mar 2026", problem:"How can a drone land precisely without GPS?", built:"An eight-state mission controller uses AprilTag pose estimation on a Raspberry Pi 4B and Pixhawk 6C Mini.", outcome:"Achieved landing accuracy under 15 cm. The project cleared through Round 2 of IROC-U 2026."},
    {id:"kirana", links:[{label:"View on GitHub", href:"https://github.com/HarshitChaudhary1707/kirana-saathi"}], title:"Kirana Saathi", field:"Edge AI", date:"Jun 2026", problem:"How can a shopkeeper manage credit and stock in Gujarati while offline?", built:"A Gujarati-first retail assistant built on Qwen2.5, with tool calling for day-to-day shop operations.", outcome:"The assistant handles credit ledger entries, reorder alerts and customer queries offline."},
    {
      id: "semantic-doc", title: "Semantic DOC.AI", field: "Retrieval-augmented generation", date: "Jul 2026",
      problem: "How can readers check a document assistant’s answer against the original text?",
      built: "A FastAPI assistant indexes PDF pages and text files in SQLite. NumPy ranks matching passages, and the chat interface streams answers with clickable citations.",
      outcome: "Readers can open a citation to see the supporting passage and page number alongside the answer.",
      links: [
        {label: "View on GitHub", href: "https://github.com/HarshitChaudhary1707/Semantic-RAG"},
        {label: "Watch demo (1 min)", href: "https://github.com/HarshitChaudhary1707/Semantic-RAG/blob/main/compressed_demo.mp4"}
      ]
    }
  ],
  experience: [
    {id:"police", org:"Gujarat Police", role:"AI & Technology Research Intern", unit:"Office of the DGP (Training)", date:"Nov 2026 – present", body:"Appointed under Project SPANDAN to research AI for police training effectiveness. Working with the Training Division and Gujarat Police Academy, Karai, on evaluation methods and technical frameworks. Preparing findings for the Gujarat Police Journal."},
    {id:"pharma", org:"Ultraceuticals", role:"AI & ML Intern", unit:"Fortem Biosciences · Remote", date:"May – Aug 2026", body:"Built a closed-loop Bayesian active learning engine for formulation optimization with BoTorch, GPyTorch, eight GP surrogates, qLogNEHVI and physics constraints. It reduced experimental cycles by up to 80%. A FastAPI backend and React dashboard handled 71 API parameters and 25 excipient parameters."}
  ],
  skills: [
    ["AI & machine learning","BoTorch, GPyTorch, PyTorch, TensorFlow, PPO, Stable-Baselines3, LLM fine-tuning, OpenCV"],
    ["Autonomous & edge","MAVLink, EKF3, Raspberry Pi, Pixhawk, AprilTag, Edge AI"],
    ["Languages & systems","Python, C++, C, SQL, Java, Bash, Git, MCP"],
    ["Backend & cloud","FastAPI, Pydantic, REST, Docker, Streamlit, Google Cloud, SciPy"]
  ],
  background: [
    ["GDG On Campus","Organizer · Sep 2025 – present","Workshops, hackathons and talks for 500+ student developers."],
    ["Ahmedabad Global Shapers Hub","Shaper · 2026 – present","An initiative of the World Economic Forum."],
    ["UIT, Karnavati University","B.Tech CSE (AI & ML) · 2023 – 2027","CGPA 7.6"]
  ]
};

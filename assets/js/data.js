/**
 * UGA LLM Lab content store
 *
 * Edit this file for routine content changes. The shared renderer in site.js
 * turns these records into navigation, news, member, research, publication,
 * and opportunity sections across the site.
 */
window.LLM_LAB_DATA = {
  site: {
    name: "UGA LLM Lab",
    ugaUrl: "https://www.uga.edu/",
    computingUrl: "https://computing.uga.edu/",
    contactEmail: "tliu@uga.edu",
    designerName: "Siyuan Li",
    designerUrl: "https://siyuanli.tech/",
    socialLinks: [
      { label: "GitHub", url: "https://github.com/UGA-LLM-Lab" },
      { label: "Instagram", url: "https://www.instagram.com/llmlab.uga/" },
      { label: "TikTok", url: "https://www.tiktok.com/@uga_llm_lab" },
      { label: "Facebook", url: "https://www.facebook.com/people/UGA-LLM-Lab/61592839514640/" }
    ]
  },

  navigation: [
    { id: "home", label: "Home", href: "index.html" },
    { id: "members", label: "Members", href: "members.html" },
    { id: "research", label: "Research", href: "research.html" },
    {
      id: "opportunities",
      label: "Opportunities",
      href: "opportunities.html",
      children: [
        { id: "high-school", label: "High School", href: "opportunities-high-school.html" },
        { id: "undergraduate", label: "Undergraduate", href: "opportunities-undergraduate.html" },
        { id: "masters", label: "Master's", href: "opportunities-masters.html" },
        { id: "phd", label: "Ph.D.", href: "opportunities-phd.html" }
      ]
    },
    { id: "ai-news", label: "AI/SI News", href: "ai-news.html" },
    {
      id: "entrepreneurship",
      label: "Entrepreneurship",
      href: "entrepreneurship.html",
      children: [
        { id: "alavon", label: "Alavon", href: "startup/alavon.html" },
        { id: "rostudio", label: "RoStudio", href: "startup/rostudio.html" },
        { id: "teams", label: "Find Teams", href: "teams.html", emphasis: true },
        { id: "support", label: "Support", href: "entrepreneurship-support.html", emphasis: true }
      ]
    }
  ],

  home: {
    summary: "We study large language models for reasoning and general intelligence, quantum AI for new learning architectures, and quantum computing for reliable, scalable processors.",
    featuredPaper: {
      title: "A Gyri-centric Quantum Brain Hypothesis",
      summary: "This preprint proposes that certain folds in the cerebral cortex could serve as hubs in a quantum model of consciousness. It outlines an experiment to test the hypothesis.",
      url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7774743"
    },
    mission: [
      "Develop language-based intelligent systems that can reason across domains, learn from multimodal evidence, and collaborate with people.",
      "Connect advances in AI and quantum computing to research problems in science, medicine, education, and the humanities.",
      "Train researchers who can move between foundational methods and applications with measurable social value."
    ]
  },

  entrepreneurship: {
    title: "Entrepreneurship",
    summary: "The UGA LLM Lab encourages lab members and undergraduate students participating in our courses to explore entrepreneurship as a path for translating research and course projects into useful tools, services, and organizations.",
    actions: [
      { label: "How to be supported", url: "entrepreneurship-support.html" },
      { label: "Join a Startup Team", url: "teams.html" },
      { label: "Follow us on Instgram", url: "https://www.instagram.com/llmlab.uga/" }
    ],
    sponsorsTitle: "Program sponsors",
    sponsors: [
      {
        name: "Franklin CREATE!",
        url: "https://www.franklin.uga.edu/franklin-create",
        // Official artwork: https://franklin.uga.edu/sites/default/files/inline-images/2-Franklin-CREATE-wordmark.png
        logo: "assets/images/sponsor-franklin-create.png"
      },
      {
        name: "UGA College of Engineering",
        url: "https://engineering.uga.edu/",
        // Official artwork: https://engineering.uga.edu/wp-content/uploads/2023/10/CollegeofEngineering_LOGO.svg
        logo: "assets/images/sponsor-uga-engineering.svg"
      }
    ],
    overviewTitle: "From ideas to responsible ventures",
    overview: [
      "Research and teaching often reveal practical problems that deserve solutions beyond a paper or classroom demonstration. Students interested in pursuing those opportunities can develop the problem definition, identify intended users, test technical assumptions, and build an initial prototype.",
      "The projects featured here are student-led. Tianming Liu, director of the UGA LLM Lab, serves as faculty advisor, offering mentorship, pointing teams toward relevant resources, and helping students evaluate technical and product decisions while the student teams retain leadership of their ventures.",
      "We value responsible development, evidence-based decisions, honest communication about AI capabilities, and work that creates meaningful value for its users."
    ],
    supportTitle: "How the lab supports student founders",
    support: [
      { title: "Problem discovery", description: "Clarify the need, the intended users, and why an AI-based approach is appropriate." },
      { title: "Technical feedback", description: "Review models, data, evaluation plans, system design, and prototype feasibility." },
      { title: "Team formation", description: "Connect students across research, engineering, product, and other relevant disciplines." },
      { title: "Responsible translation", description: "Consider reliability, privacy, safety, and real-world impact as the project develops." },
      { title: "Product and launch planning", description: "Turn promising prototypes into practical roadmaps for user testing, iteration, and launch." },
      { title: "Promotion and visibility", description: "Use the lab's social media platforms to help introduce student-led projects and share important milestones." },
      { title: "GPT Pro support", description: "Eligible student venture teams may receive $100 in GPT Pro support for early prototyping, subject to review and availability." }
    ],
    venturesTitle: "Student ventures",
    paths: [
      {
        title: "Find Teams",
        description: "Browse student ideas that are looking for co-founders, builders, researchers, designers, or other collaborators.",
        url: "teams.html"
      },
      {
        title: "Support",
        description: "Request faculty guidance or collaboration for an existing venture, or submit a new idea and team listing.",
        url: "entrepreneurship-support.html"
      }
    ]
  },

  news: [
    {
      date: "December 2026",
      sortDate: "2026-12-17",
      category: "Publication",
      title: "3 papers accepted to ICLR 2027",
      papers: [
        {
          title: "Co-adaptive Rule Routing and Constraining for Structured Knowledge Retrieval",
          url: "https://openreview.net/forum?id=63b2JLGQOn"
        },
        {
          title: "Where Does the Verbalizable Workspace Band Begin? An Audit of the Jacobian-Lens Instruments Across Open-Weight Families",
          url: "https://openreview.net/forum?id=U9WMEU4Zac"
        },
        {
          title: "DiffEqDiscoveryBench: Evaluating Differential Equation Discovery from Spatiotemporal Data",
          url: "https://openreview.net/forum?id=n2DYZiI8gz"
        }
      ],
      // Official artwork: https://iclr.cc/static/core/img/ICLR-logo.svg
      image: "assets/images/news-iclr-2027.svg",
      imageAlt: "ICLR conference logo",
      imageDisplay: "logo"
    },
    {
      date: "September 2026",
      sortDate: "2026-09-24",
      category: "Publication",
      title: "2 papers accepted to NeurIPS 2026",
      excerpt: "The accepted papers are “MedVIGIL: Evaluating Trustworthy Medical VLMs Under Broken Visual Evidence,” accepted as an Evaluations and Datasets Track poster, and “A World Model of Radiologist Reading for Medical Image Representation Learning,” accepted as a Main Track poster.",
      url: "research.html#llms",
      image: "assets/images/news-neurips-2026.svg",
      imageAlt: "NeurIPS conference logo",
      imageDisplay: "logo"
    },
    {
      date: "September 2026",
      sortDate: "2026-09-16",
      category: "Media",
      title: "Our Synapse research featured by Franklin College",
      excerpt: "Franklin College highlighted our work on Synapse, a brain-inspired memory architecture for AI agents, including reported accuracy gains of up to 23% on complex tasks and its potential for reliable long-horizon applications.",
      url: "https://www.franklin.uga.edu/news/stories/2026/ai-agents-have-memory-problem-franklin-researchers-are-working-fix-it",
      image: "assets/images/news-synapse.png",
      imageAlt: "Figure from the Synapse paper showing its episodic-semantic memory architecture"
    },
    {
      date: "September 2026",
      sortDate: "2026-09-16",
      category: "Recognition",
      title: "Tianming Liu elected MICCAI Fellow",
      excerpt: "Professor Tianming Liu has been elected a Fellow of the Medical Image Computing and Computer Assisted Intervention Society for significant contributions to the development of novel biomedical image analysis methods and tools. He will formally receive the honor at MICCAI 2026 in Strasbourg, France.",
      url: "tianming-liu.html",
      image: "assets/images/news-miccai-2026.png",
      imageAlt: "MICCAI 2026 Strasbourg conference logo",
      imageDisplay: "logo"
    },
    {
      date: "August 2026",
      sortDate: "2026-08-29",
      category: "Publication",
      title: "2 papers accepted to EMNLP 2026",
      excerpt: "The accepted papers are “Who Speaks for the Pruned? Visual Token Pruning as Coverage Optimization” and “SCOPE: Stepwise Calibration of Reasoning Confidence with Outcome-Grounded Prefix Evidence.”",
      url: "research.html#llms",
      image: "assets/images/news-emnlp-2026.png",
      imageAlt: "EMNLP 2026 Budapest conference logo",
      imageDisplay: "logo"
    },
    {
      date: "July 2026",
      sortDate: "2026-07",
      category: "Publication",
      title: "Synapse appears in Findings of ACL 2026",
      excerpt: "A unified episodic-semantic memory architecture for LLM agents using spreading activation for temporal and multi-hop reasoning.",
      url: "https://aclanthology.org/2026.findings-acl.1108/",
      image: "assets/images/news-synapse.png",
      imageAlt: "Figure from the Synapse paper showing its episodic-semantic memory architecture"
    },
    {
      date: "June 2026",
      sortDate: "2026-06",
      category: "Publication",
      title: "Review of large language models for manufacturing published",
      excerpt: "The review surveys LLM applications across design, quality control, robotics, supply chains, education, and knowledge systems.",
      url: "https://www.sciencedirect.com/science/article/pii/S0278612526000439",
      image: "assets/images/news-manufacturing.png",
      imageAlt: "Figure from the paper mapping large language model applications in manufacturing"
    },
    {
      date: "April 2026",
      sortDate: "2026-04",
      category: "Publication",
      title: "MEDQUA presented at IEEE ISBI 2026",
      excerpt: "The NISQ-aware quantum adapter combines a sparse quantum bottleneck with a stable classical path for medical vision-language models.",
      url: "https://doi.org/10.1109/ISBI61048.2026.11515966",
      image: "assets/images/news-medqua.png",
      imageAlt: "Figure from the MEDQUA paper showing its quantum adapter architecture"
    },
    {
      date: "November 2025",
      sortDate: "2025-11",
      category: "Publication",
      title: "HELENE published at EMNLP 2025",
      excerpt: "HELENE accelerates zeroth-order fine-tuning of large language models through layer-wise clipping and gradient annealing.",
      url: "https://aclanthology.org/2025.emnlp-main.1323/",
      image: "assets/images/news-helene.png",
      imageAlt: "Figure from the HELENE paper comparing optimizer behavior on a toy objective"
    },
    {
      date: "August 2024",
      sortDate: "2024-08",
      category: "Publication",
      title: "BiomedGPT published in Nature Medicine",
      excerpt: "The generalist vision-language foundation model supports diverse biomedical tasks across modalities and data scales.",
      url: "https://www.nature.com/articles/s41591-024-03185-2",
      image: "assets/images/news-biomedgpt.png",
      imageAlt: "Figure from the BiomedGPT paper showing supported biomedical modalities and tasks"
    }
  ],

  memberGroups: [
    {
      id: "principal-investigator",
      title: "Professor",
      members: [
        {
          name: "Tianming Liu",
          role: "Distinguished Research Professor & UGA Athletic Association Professor",
          affiliation: "School of Computing · Department of Linguistics",
          bio: "Professor Liu directs the lab. He is an American Institute for Medical and Biological Engineering (AIMBE) Fellow and a Medical Image Computing and Computer Assisted Intervention Society (MICCAI) Fellow whose work spans computational neuroscience, biomedical image analysis, brain-inspired AI, large language models, artificial general intelligence, and quantum AI.",
          photo: "assets/images/tianming-liu.jpg",
          profilePage: "tianming-liu.html",
          links: [
            { label: "UGA profile", url: "https://computing.uga.edu/directory/people/tianming-liu" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=92RPXm0AAAAJ" },
            { label: "Email", url: "mailto:tliu@uga.edu" }
          ]
        }
      ]
    },
    {
      id: "phd-students",
      title: "Ph.D. Students",
      members: [
        {
          name: "Siyuan Li",
          role: "Ph.D. Student in Computer Science",
          bio: "Research interests include multimodal large language models, model architecture, deep reasoning, and AI for medicine.",
          photo: "assets/images/members-siyuan-li.jpg",
          website: "https://siyuanli.tech/",
          links: [
            { label: "Website", url: "https://siyuanli.tech/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=n1d5mYoAAAAJ&hl=zh-CN" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/siyuan-li-uga/" },
            { label: "GitHub", url: "https://github.com/liaoyanqing666" },
            { label: "Email", url: "mailto:sl64343@uga.edu" }
          ]
        },
        {
          name: "Shaochen Xu",
          role: "Ph.D. Student in Computer Science",
          bio: "Works on large language models and biomedical applications, including medical question answering and pharmacy.",
          photo: "assets/images/members-shaochen-xu.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=TQ7qH6oAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/stevenxsc/" },
            { label: "Email", url: "mailto:sx76699@uga.edu" }
          ]
        },
        {
          name: "Wei Ruan",
          role: "Ph.D. Student in Computer Science",
          bio: "Works on large language models, model merging, quantum AI, and AI for bioinformatics.",
          photo: "assets/images/members-wei-ruan.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=1fxB2LYAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/wei-ruan/" },
            { label: "Email", url: "mailto:wei.ruan@uga.edu" }
          ]
        },
        {
          name: "Huaqin Zhao",
          role: "Ph.D. Student in Computer Science",
          bio: "Studies efficient optimization and adaptation methods for large language models.",
          photo: "assets/images/members-huaqin-zhao.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=V5vlj4kAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/huaqin-zhao-860b19219" },
            { label: "Email", url: "mailto:hz33227@uga.edu" }
          ]
        },
        {
          name: "Yiwei Li",
          role: "Ph.D. Student in Computer Science",
          bio: "Studies multimodal learning, computational neuroscience, vision-language models, and AI for medicine and science.",
          photo: "assets/images/members-yiwei-li.jpg",
          website: "https://levyisthebest.github.io/yiweili_levi.github.io/",
          links: [
            { label: "Website", url: "https://levyisthebest.github.io/yiweili_levi.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=sfEPWiAAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/yiwei-li-84708526b/" },
            { label: "GitHub", url: "https://github.com/levyisthebest" },
            { label: "Email", url: "mailto:yl80817@uga.edu" }
          ]
        },
        {
          name: "Hanqi Jiang",
          role: "Ph.D. Student in Computer Science",
          bio: "Researches quantum AI, medical image analysis, brain-inspired intelligence, and memory for LLM agents.",
          photo: "assets/images/members-hanqi-jiang.jpg",
          website: "https://hq0709.github.io/",
          links: [
            { label: "Website", url: "https://hq0709.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=adC1a0IAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/hanqi-jiang-024b622b6" },
            { label: "GitHub", url: "https://github.com/hq0709" },
            { label: "Email", url: "mailto:hanqi.jiang@uga.edu" }
          ]
        },
        {
          name: "Peng Shu",
          role: "Ph.D. Student in Computer Science",
          bio: "Works on large language models, medical AI, agent systems, and knowledge-intensive reasoning.",
          photo: "assets/images/members-peng-shu.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=yai_fREAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/pengshu7" },
            { label: "Email", url: "mailto:ps47974@uga.edu" }
          ]
        },
        {
          name: "Weihang You",
          role: "Ph.D. Student in Computer Science",
          bio: "Studies agent memory, multimodal language models, and applications of AI in education and science.",
          photo: "assets/images/members-weihang-you.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=kLB8P5oAAAAJ" },
            { label: "Email", url: "mailto:weihang.you@uga.edu" }
          ]
        },
        {
          name: "Yifan Zhou",
          role: "Ph.D. Student in Computer Science",
          bio: "Researches quantum machine learning and multimodal models for biomedical applications.",
          photo: "assets/images/members-yifan-zhou.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=Khsw8YoAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/yifan-zhou-19a677238" },
            { label: "Email", url: "mailto:yz44466@uga.edu" }
          ]
        },
        {
          name: "Yi Pan",
          role: "Ph.D. Student in Computer Science",
          bio: "Studies multi-agent systems, quantum AI, multimodal large language models, and healthcare applications.",
          photo: "assets/images/members-yi-pan.jpg",
          website: "https://ypanstupidog.github.io/",
          links: [
            { label: "Website", url: "https://ypanstupidog.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=jENRqN8AAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/yi-pan-a6545b202" },
            { label: "GitHub", url: "https://github.com/yPanStupidog" },
            { label: "Email", url: "mailto:ypan24@uga.edu" }
          ]
        },
        {
          name: "Junhao Chen",
          role: "Ph.D. Student in Computer Science",
          bio: "Works on quantum language models, compact hybrid architectures, and medical AI.",
          photo: "assets/images/members-junhao-chen.jpg",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/junhao-chen-4770111b3" },
            { label: "Email", url: "mailto:jc43275@uga.edu" }
          ]
        },
        {
          name: "Xinliang Li",
          role: "Ph.D. Student in Computer Science",
          bio: "Works at the intersection of AI, brain biomechanics, and data-driven biomedical engineering.",
          photo: "assets/images/members-xinliang-li.jpg",
          links: [
            { label: "Email", url: "mailto:Xinliang.Li@uga.edu" }
          ]
        },
        {
          name: "Triparna Ganguly",
          role: "Ph.D. Student in Computer Science",
          bio: "Studies language models and multimodal systems, including models for physical interaction and embodied tasks.",
          photo: "assets/images/members-triparna-ganguly.jpg",
          links: [
            { label: "Email", url: "mailto:tg28268@uga.edu" }
          ]
        },
        {
          name: "Ruidong Zhang",
          role: "Ph.D. Student in Computer Science",
          bio: "Researches large language models, agent memory, and evaluation of advanced reasoning systems.",
          photo: "assets/images/members-ruidong-zhang.jpg",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/ruidong-zhang-855412296" },
            { label: "Email", url: "mailto:rz87209@uga.edu" }
          ]
        },
        {
          name: "Zongtan Li",
          role: "Ph.D. Student in Engineering",
          bio: "Research interests include control theory, robotics, and 3D computer vision.",
          photo: "assets/images/members-zongtan-li.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=aieHH-QAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/zongtan-li-92120a28a" },
            { label: "Email", url: "mailto:zongtan.li@uga.edu" }
          ]
        },
        {
          name: "Lifeng Chen",
          role: "Ph.D. Student in Computer Science",
          bio: "Studies low-resource language technologies and the adaptation of large language models, including work on Tibetan.",
          photo: "assets/images/members-lifeng-chen.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/ccconstant-chen/" },
            { label: "Email", url: "mailto:lifeng.chen@uga.edu" }
          ]
        },
        {
          name: "Mani Deepika Adusumilli",
          role: "Ph.D. Student in Computer Science",
          bio: "Research interests include large language models and applied artificial intelligence.",
          photo: "assets/images/members-mani-deepika-adusumilli.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/adusumilli-manideepika" },
            { label: "Email", url: "mailto:ma42392@uga.edu" }
          ]
        },
        {
          name: "Khoa Le",
          role: "Ph.D. Student in Computer Science",
          bio: "Works on biomedical image analysis, connections between vision and brain function, and quantum medical applications.",
          photo: "assets/images/members-khoa-le.jpg",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/khoalend" },
            { label: "Email", url: "mailto:kl58277@uga.edu" }
          ]
        },
        {
          name: "Abel Yagubyan",
          role: "Ph.D. Student in Artificial Intelligence",
          bio: "Research interests include reliable LLM agents, deep learning, high-performance computing, and production AI systems.",
          photo: "assets/images/members-abel-yagubyan.jpg",
          website: "https://abelo9996.github.io/",
          links: [
            { label: "Website", url: "https://abelo9996.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=rgd3iYwAAAAJ" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/abelyagubyan" },
            { label: "GitHub", url: "https://github.com/Abelo9996" }
          ]
        }
      ]
    },
    {
      id: "masters-students",
      title: "Master's Students",
      members: [
        {
          name: "Krishna Mohan",
          role: "M.S. Student in AI",
          bio: "Co-founded Alavon AI, a community for sharing AI prompts; interests include machine learning, multi-agent systems, embedded systems, and entrepreneurship.",
          photo: "assets/images/members-krishna-mohan.jpg",
          photoZoom: 1.12,
          photoPosition: "left",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/krishmo118/" },
            { label: "Email", url: "mailto:km49142@uga.edu" }
          ]
        },
        {
          name: "Kristian (Kris) Pitshugin",
          role: "M.S. Student in AI",
          bio: "Studies machine learning optimization and multimodal AI, including multi-objective optimization for operating-room staffing. A competitive swimmer, he has competed in World and European Championships, NCAA meets, and Olympic Trials.",
          photo: "assets/images/members-kristian-pitshugin.png",
          links: [
            { label: "Website", url: "https://krispitshugin.com" },
            { label: "Email", url: "mailto:kp39596@uga.edu" }
          ]
        },
        {
          name: "Thomas Robinson",
          role: "M.S. Student in AI",
          bio: "Interested in LLM applications and training, domain-specific language models, and agentic AI.",
          photo: "assets/images/members-thomas-robinson.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/thomas-robinson-18597a387/" },
            { label: "Email", url: "mailto:tnr85599@uga.edu" }
          ]
        }
      ]
    },
    {
      id: "undergraduate-students",
      title: "Undergraduate Students",
      members: [
        {
          name: "Vivek Venigalla",
          role: "Undergrad · Math & CS",
          bio: "Builds software projects in quantitative finance, physics simulation, and applied mathematics.",
          photo: "assets/images/members-vivek-venigalla.png",
          photoZoom: 1.24,
          website: "https://vivekvenigalla.github.io/",
          links: [
            { label: "Website", url: "https://vivekvenigalla.github.io/" },
            { label: "LinkedIn", url: "https://linkedin.com/in/vivekvenigalla/" },
            { label: "GitHub", url: "https://github.com/VivekVenigalla" },
            { label: "Email", url: "mailto:Vivek.Venigalla@uga.edu" }
          ]
        },
        {
          name: "Rohan Singh",
          role: "Undergrad · CS",
          bio: "Builds software and AI systems across backend engineering, applied AI, and data platforms.",
          photo: "assets/images/members-rohan-singh.png",
          website: "https://rohans-portfolio-uga.vercel.app/",
          links: [
            { label: "Website", url: "https://rohans-portfolio-uga.vercel.app/" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/rsinghatl/" },
            { label: "GitHub", url: "https://github.com/rohan-s-atl" },
            { label: "Email", url: "mailto:Rohan.Singh2@uga.edu" }
          ]
        },
        {
          name: "Kushagra Garg",
          role: "Undergrad · CS",
          bio: "Builds AI and open-source tools for document search, degree planning, and speech-to-text.",
          photo: "assets/images/members-kushagra-garg.png",
          photoZoom: 1.32,
          website: "https://kushagra0514.github.io/Persona_Portfolio/",
          links: [
            { label: "Website", url: "https://kushagra0514.github.io/Persona_Portfolio/" },
            { label: "Email", url: "mailto:kg89867@uga.edu" }
          ]
        },
        {
          name: "Shakthi Karthik",
          role: "Undergrad · CS",
          bio: "Focuses on AI security and red-teaming, mobile development, and software engineering.",
          photo: "assets/images/shakthi-karthik.png",
          website: "https://skarthikb-tech.github.io/",
          links: [
            { label: "Website", url: "https://skarthikb-tech.github.io/" },
            { label: "Email", url: "mailto:sk73064@uga.edu" }
          ]
        },
        {
          name: "Ronit Parikh",
          role: "Undergrad · CS",
          bio: "Builds LLM-powered applications and full-stack software, with interests in RAG, AI agents, and model evaluation.",
          photo: "assets/images/ronit-parikh.png",
          links: [
            { label: "GitHub", url: "https://github.com/rrp02136" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/ronitparikh01/" },
            { label: "Email", url: "mailto:parikh.ronit@uga.edu" }
          ]
        },
        {
          name: "Ryan Towns",
          role: "Undergrad · CS",
          bio: "Interested in cybersecurity, machine learning, AI, and LLMs.",
          photo: "assets/images/members-ryan-towns.png",
          links: [
            { label: "GitHub", url: "https://github.com/RyanTowns14" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/ryan-towns-401147377" },
            { label: "Email", url: "mailto:rwt64620@uga.edu" }
          ]
        },
        {
          name: "Pranavi Eshwar Kedari",
          role: "Undergrad · CS",
          bio: "Focuses on software engineering, applied AI, and scalable data systems, with experience in enterprise software and startup development.",
          photo: "assets/images/members-pranavi-kedari.png",
          links: [
            { label: "Email", url: "mailto:pek03680@uga.edu" }
          ]
        },
        {
          name: "Trishika Movva",
          role: "Undergrad · CS",
          bio: "Studies applied data science and co-founded Alavon AI; interests include AI, machine learning, and LLMs.",
          photo: "assets/images/members-trishika-movva.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/trishika-movva-143009226" },
            { label: "Email", url: "mailto:tm09723@uga.edu" }
          ]
        },
        {
          name: "Vedant Vinit Naik",
          role: "Undergrad · CS",
          bio: "Works across software engineering, AI agent workflows, robotics, and manufacturing systems.",
          photo: "assets/images/members-vedant-naik.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/vedna" },
            { label: "GitHub", url: "https://github.com/naikv0889" },
            { label: "Email", url: "mailto:vvn77894@uga.edu" }
          ]
        },
        {
          name: "Noor Khan",
          role: "Undergrad · CS",
          bio: "Interested in AI, robotics, software development, and human-centered technology.",
          photo: "assets/images/members-noor-khan.jpg",
          photoZoom: 1.35,
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/noorrkhann" },
            { label: "Email", url: "mailto:nzk80145@uga.edu" }
          ]
        },
        {
          name: "Alan Bartlett",
          role: "Undergrad · CS",
          bio: "Interested in using agentic and multimodal LLMs to automate workflows.",
          photo: "assets/images/members-alan-bartlett.jpg",
          links: [
            { label: "Email", url: "mailto:amb56005@uga.edu" }
          ]
        },
        {
          name: "Danylo Pynzenyk",
          role: "Undergrad · CS & Cybersecurity",
          bio: "Has experience in information technology and is interested in security, AI, and cloud engineering.",
          photo: "assets/images/members-danylo-pynzenyk.png",
          links: [
            { label: "Email", url: "mailto:dvp86267@uga.edu" }
          ]
        },
        {
          name: "Jagad Krishnan",
          role: "Undergrad · CS",
          bio: "Explores AI/LLM security and is developing an adaptive learning AI model.",
          photo: "assets/images/members-jagad-krishnan-cropped.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/jagad-krishnan-b00931374/?isSelfProfile=true" },
            { label: "Email", url: "mailto:jk02067@uga.edu" }
          ]
        },
        {
          name: "Anto Francis",
          role: "Undergrad · CS",
          bio: "Builds full-stack applications integrating machine learning and deep learning; interested in LLM evaluation, reinforcement learning, and object detection.",
          photo: "assets/images/members-anto-francis.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/anto-francis-csmajor/" },
            { label: "GitHub", url: "https://github.com/DevFrancisA" },
            { label: "Email", url: "mailto:ajf46428@uga.edu" }
          ]
        },
        {
          name: "Zayan Hoodani",
          role: "Undergrad · CS & Cybersecurity",
          bio: "Focuses on AI red-teaming, penetration testing, and LLM vulnerability defense across multimodal systems and production pipelines.",
          photo: "assets/images/members-zayan-hoodani.png",
          photoZoom: 1.15,
          website: "https://zayan.hoodani.me/",
          links: [
            { label: "Website", url: "https://zayan.hoodani.me/" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/zayanh1/" },
            { label: "GitHub", url: "https://github.com/zayanh1" },
            { label: "Email", url: "mailto:zayanhoodani@uga.edu" }
          ]
        },
        {
          name: "Jacob Souder",
          role: "Undergrad · CS",
          bio: "Builds full-stack web applications using machine learning and AI agents to improve workflows; interested in security research, design, and software development.",
          photo: "assets/images/members-jacob-souder.jpg",
          photoZoom: 1.15,
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/jacob-souder/" },
            { label: "GitHub", url: "https://github.com/JacobSouder" },
            { label: "Project", url: "https://urbans.studio" },
            { label: "Email", url: "mailto:jacob.souder@uga.edu" }
          ]
        },
        {
          name: "Jonah Robbins",
          role: "Undergrad · CS",
          bio: "Interested in agentic large language models, computer audio applications, and deep reinforcement learning.",
          photo: "assets/images/members-jonah-robbins.webp",
          links: [
            { label: "GitHub", url: "https://github.com/Vijax0" },
            { label: "Email", url: "mailto:Jonah.Robbins@uga.edu" }
          ]
        },
        {
          name: "Dwiti Patel",
          role: "Undergrad · Microbiology",
          bio: "Interested in AI for medicine and biomedical data, connecting wet-lab microbiology with computational workflows.",
          photo: "assets/images/members-dwiti-patel.png",
          links: [
            { label: "Email", url: "mailto:dhp06779@uga.edu" }
          ]
        }
      ]
    },
  ],

  recentGraduateAlumniNames: ["Zihao Wu", "Zhengliang Liu"],

  alumniMembers: [
        {
          name: "Dajiang Zhu",
          role: "Former Ph.D. Student",
          bio: "Associate Professor in Computer Science and Engineering at The University of Texas at Arlington, working on brain imaging, computational neuroscience, brain-inspired AI, and medical data analysis.",
          photo: "assets/images/members-dajiang-zhu.jpg",
          website: "https://ranger.uta.edu/~zhu/index.html",
          links: [
            { label: "Website", url: "https://ranger.uta.edu/~zhu/index.html" },
            { label: "UTA profile", url: "https://mentis.uta.edu/explore/profile/dajiang-zhu" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=cFgudIYAAAAJ" },
            { label: "Email", url: "mailto:dajiang.zhu@uta.edu" }
          ]
        },
        {
          name: "Xiang Li",
          role: "Former Ph.D. Student",
          bio: "Assistant Professor of Radiology at Massachusetts General Hospital and Harvard Medical School, and an affiliate of the Kempner Institute, developing generalized, robust, and explainable multimodal AI for healthcare.",
          photo: "assets/images/members-xiang-li.jpg",
          website: "https://xiangli-shaun.github.io/",
          links: [
            { label: "Website", url: "https://xiangli-shaun.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=MjkwwiQAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/xiang-li-11b2b99/" },
            { label: "Email", url: "mailto:xli60@mgh.harvard.edu" }
          ]
        },
        {
          name: "Xi Jiang",
          role: "Former Ph.D. Student",
          bio: "Professor and Ph.D. advisor at the University of Electronic Science and Technology of China, working on brain MRI analysis, machine learning, and computational neuroscience.",
          photo: "assets/images/members-xi-jiang.jpg",
          website: "https://faculty.uestc.edu.cn/jiangxi/en/index.htm",
          links: [
            { label: "Website", url: "https://faculty.uestc.edu.cn/jiangxi/en/index.htm" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=Cv3JHdYAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/xi-jiang-77555837" },
            { label: "Email", url: "mailto:xijiang@uestc.edu.cn" }
          ]
        },
        {
          name: "Jinglei Lv",
          role: "Former Ph.D. Student",
          bio: "Senior Lecturer in Biomedical Engineering at The University of Sydney, working on neuroimaging, connectomics, and AI for brain health.",
          photo: "assets/images/members-jinglei-lv.jpg",
          website: "https://profiles.sydney.edu.au/jinglei.lv",
          links: [
            { label: "Website", url: "https://profiles.sydney.edu.au/jinglei.lv" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=jA838pcAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://au.linkedin.com/in/jinglei-lv-6428449a" },
            { label: "Email", url: "mailto:jinglei.lv@sydney.edu.au" }
          ]
        },
        {
          name: "Hanbo Chen",
          role: "Former Ph.D. Student",
          bio: "AI and machine learning researcher at Snap Inc., with research spanning deep learning, computer vision, computational neuroscience, and medical image analysis.",
          photo: "assets/images/members-hanbo-chen.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=XxAaMR8AAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/hanbo-chen-aiml" }
          ]
        },
        {
          name: "Shu Zhang",
          role: "Former Ph.D. Student",
          bio: "Professor in the School of Computer Science at Northwestern Polytechnical University, working on biomedical image analysis, brain imaging, EEG, and deep learning.",
          photo: "assets/images/members-shu-zhang.png",
          website: "https://teacher.nwpu.edu.cn/shuzhang2019.html",
          links: [
            { label: "Website", url: "https://teacher.nwpu.edu.cn/shuzhang2019.html" },
            { label: "Email", url: "mailto:shu.zhang@nwpu.edu.cn" }
          ]
        },
        {
          name: "Yu Zhao",
          role: "Former Ph.D. Student",
          bio: "AI and machine learning engineer at Meta, with experience in computer vision, multimodal learning, and medical imaging systems.",
          photo: "assets/images/members-yu-zhao.jpg",
          website: "https://zhaoyuac09.github.io/",
          links: [
            { label: "Website", url: "https://zhaoyuac09.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=LRHUhlAAAAAJ" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/yu-zhao-0008419a" }
          ]
        },
        {
          name: "Yujie Li",
          role: "Former Ph.D. Student",
          bio: "Machine learning researcher at Apple, working on foundation models for health and behavioral data, computer vision, and data-driven biomedical applications.",
          photo: "assets/images/members-yujie-li.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/yujie-li-37457742" }
          ]
        },
        {
          name: "Wei Zhang",
          role: "Former Ph.D. Student",
          bio: "Assistant Professor at Augusta University whose research includes machine learning, optimization, computational neuroscience, and quantum AI.",
          photo: "assets/images/members-wei-zhang.jpg",
          website: "https://www.augusta.edu/faculty/directory/view.php?id=WZHANG2",
          links: [
            { label: "Augusta profile", url: "https://www.augusta.edu/faculty/directory/view.php?id=WZHANG2" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?hl=en&user=lQQCQSUAAAAJ" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/wei-zhang-142900b7" }
          ]
        },
        {
          name: "Fangfei Ge",
          role: "Former Ph.D. Student",
          bio: "Software engineer at Meta, building scalable backend systems after doctoral research in brain imaging, cortical folding, and deep learning.",
          photo: "assets/images/members-fangfei-ge.png",
          links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/in/fangfei-ge" }
          ]
        },
        {
          name: "Qinglin Dong",
          role: "Former Ph.D. Student",
          bio: "Software engineer at Meta, with interests in AI agents, evaluation, and intelligent systems following doctoral research in deep learning for functional brain networks.",
          photo: "assets/images/members-qinglin-dong.jpg",
          website: "https://qinglindong.github.io/",
          links: [
            { label: "Website", url: "https://qinglindong.github.io/" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/qinglin-dong" }
          ]
        },
        {
          name: "Lin Zhao",
          role: "Former Ph.D. Student",
          bio: "Assistant Professor of Biomedical Engineering at the New Jersey Institute of Technology and director of the Machine Intelligence in Medicine and Imaging Lab.",
          photo: "assets/images/members-lin-zhao.jpg",
          website: "https://lin-zhao-research.github.io/",
          links: [
            { label: "Website", url: "https://lin-zhao-research.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=RxG1Wj8AAAAJ" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/lin-zhao-959491175" },
            { label: "NJIT profile", url: "https://people.njit.edu/profile/lz399" }
          ]
        },
        {
          name: "Haixing Dai",
          role: "Former Ph.D. Student",
          bio: "Research Scientist at Meta, working on memory systems, personalization, generative models, and advanced AI systems.",
          photo: "assets/images/members-haixing-dai.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=R3eikdMAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/haixing-dai-754490181" }
          ]
        },
        {
          name: "Zihao Wu",
          role: "Former Ph.D. Student",
          bio: "Researcher working on brain-inspired foundation models, data-efficient learning, and large language models.",
          photo: "assets/images/members-zihao-wu.jpg",
          links: [
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=RMvoE4sAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/zihao-wu-60203b198" }
          ]
        },
        {
          name: "Zhengliang Liu",
          role: "Former Ph.D. Student",
          bio: "AI researcher working on adapting LLMs to specialized domains (medicine, education).",
          photo: "assets/images/members-zhengliang-liu.jpg",
          website: "https://zl-liu.github.io/",
          links: [
            { label: "Website", url: "https://zl-liu.github.io/" },
            { label: "Google Scholar", url: "https://scholar.google.com/citations?user=p8tAM0AAAAAJ&hl=en" },
            { label: "LinkedIn", url: "https://www.linkedin.com/in/zhengliang-liu-938186136" },
            { label: "GitHub", url: "https://github.com/zl-liu" },
            { label: "Email", url: "mailto:zl18864@uga.edu" }
          ]
        }
  ],

  researchAreas: [
    {
      id: "area-language-models",
      title: "Large Language Models",
      summary: "Memory, reasoning, multimodal learning, trustworthy systems, efficient adaptation, and domain-focused models for medicine, science, and education.",
      topics: ["Agent memory", "Multimodal models", "Efficient adaptation", "Trustworthy AI"]
    },
    {
      id: "area-quantum-ai",
      title: "Quantum AI",
      summary: "Quantum and hybrid quantum-classical architectures that address representation learning, language processing, and biomedical modeling under NISQ constraints.",
      topics: ["Quantum NLP", "Hybrid architectures", "Quantum representation", "NISQ-aware learning"]
    },
    {
      id: "area-quantum-computing",
      title: "Quantum Computing",
      summary: "Characterizing quantum processors and developing error-correction methods for reliable quantum computation.",
      topics: ["Hamiltonian learning", "Processor calibration", "Quantum error correction", "Lattice surgery"]
    }
  ],

  publications: [
    {
      id: "llms",
      label: "Large Language Models",
      items: [
        {
          year: 2026,
          month: "December",
          monthNumber: 12,
          title: "MedVIGIL: Evaluating Trustworthy Medical VLMs Under Broken Visual Evidence",
          authors: "Hanqi Jiang, Junhao Chen, Mingyu Kang, Hyeokjae Kwon, Yi Pan, Lifeng Chen, Weihang You, Haozhen Gong, Ruiyu Yan, Jinglei Lv, Lin Zhao, Hui Ren, Quanzheng Li, Tianming Liu, Xiang Li",
          venue: "NeurIPS 2026 Evaluations and Datasets Track, poster",
          url: "https://arxiv.org/abs/2605.07919"
        },
        {
          year: 2026,
          month: "December",
          monthNumber: 12,
          title: "A World Model of Radiologist Reading for Medical Image Representation Learning",
          authors: "Yiwei Li, Zihao Wu, Huaqin Zhao, Yifan Zhou, Chao Cao, Dajiang Zhu, Tianming Liu, Lin Zhao",
          venue: "NeurIPS 2026 Main Track, poster",
          url: "https://arxiv.org/abs/2605.23992"
        },
        {
          year: 2026,
          month: "October",
          monthNumber: 10,
          title: "Who Speaks for the Pruned? Visual Token Pruning as Coverage Optimization",
          authors: "Qingchan Zhu, Weihang You, Hanqi Jiang, Changdi Yang, Tianming Liu, Geng Yuan",
          venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP 2026), accepted",
          url: "http://arxiv.org/html/2609.03158v1"
        },
        {
          year: 2026,
          month: "October",
          monthNumber: 10,
          title: "SCOPE: Stepwise Calibration of Reasoning Confidence with Outcome-Grounded Prefix Evidence",
          authors: "Author list forthcoming",
          venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP 2026), accepted"
        },
        {
          year: 2026,
          month: "July",
          monthNumber: 7,
          title: "Synapse: Empowering LLM Agents with Episodic-Semantic Memory via Spreading Activation",
          authors: "Hanqi Jiang, Junhao Chen, Yi Pan, Ling Chen, Weihang You, Yifan Zhou, Ruidong Zhang, Yohannes Abate, Tianming Liu",
          venue: "Findings of the Association for Computational Linguistics: ACL 2026",
          url: "https://aclanthology.org/2026.findings-acl.1108/"
        },
        {
          year: 2026,
          month: "June",
          monthNumber: 6,
          title: "Large Language Models for Manufacturing",
          authors: "Yiwei Li, Huaqin Zhao, Hanqi Jiang, Yi Pan, Zhengliang Liu, Zihao Wu, Peng Shu, Jie Tian, Tianze Yang, Shaochen Xu, Yanjun Lyu, Parker Blenk, Jacob Pence, Jason Rupram, Eliza Banu, Kenan Song, Dajiang Zhu, Xianqiao Wang, Tianming Liu",
          venue: "Journal of Manufacturing Systems, 86, 516–545",
          url: "https://doi.org/10.1016/j.jmsy.2026.02.014"
        },
        {
          year: 2025,
          month: "November",
          monthNumber: 11,
          title: "HELENE: Hessian Layer-wise Clipping and Gradient Annealing for Accelerating Fine-tuning LLM with Zeroth-order Optimization",
          authors: "Huaqin Zhao, Jiaxi Li, Yi Pan, Shizhe Liang, Xiaofeng Yang, Fei Dou, Tianming Liu, Jin Lu",
          venue: "Proceedings of EMNLP 2025",
          url: "https://aclanthology.org/2025.emnlp-main.1323/"
        },
        {
          year: 2025,
          month: "June",
          monthNumber: 6,
          title: "AugGPT: Leveraging ChatGPT for Text Data Augmentation",
          authors: "Haixing Dai, Zhengliang Liu, Wenxiong Liao, Xiaoke Huang, Yihan Cao, Zihao Wu, Lin Zhao, Shaochen Xu, Fang Zeng, Wei Liu, Ninghao Liu, Sheng Li, Dajiang Zhu, Hongmin Cai, Lichao Sun, Quanzheng Li, Dinggang Shen, Tianming Liu, Xiang Li",
          venue: "IEEE Transactions on Big Data, 11(3), 907–918",
          url: "https://doi.org/10.1109/TBDATA.2025.3536934"
        },
        {
          year: 2025,
          month: "June",
          monthNumber: 6,
          title: "Exploring the Trade-Offs: Unified Large Language Models vs Local Fine-Tuned Models for Highly-Specific Radiology NLI Task",
          authors: "Zihao Wu, Lu Zhang, Chao Cao, Xiaowei Yu, Zhengliang Liu, Lin Zhao, Yiwei Li, Haixing Dai, Chong Ma, Gang Li, Wei Liu, Quanzheng Li, Dinggang Shen, Xiang Li, Dajiang Zhu, Tianming Liu",
          venue: "IEEE Transactions on Big Data, 11(3), 1027–1041",
          url: "https://doi.org/10.1109/TBDATA.2025.3536928"
        },
        {
          year: 2024,
          month: "August",
          monthNumber: 8,
          title: "A Generalist Vision–Language Foundation Model for Diverse Biomedical Tasks",
          authors: "Kai Zhang, Rong Zhou, Eashan Adhikarla, Zhiling Yan, Yixin Liu, Jun Yu, Zhengliang Liu, Xun Chen, Brian D. Davison, Hui Ren, Jing Huang, Chen Chen, Yuyin Zhou, Sunyang Fu, Wei Liu, Tianming Liu, Xiang Li, Yong Chen, Lifang He, James Zou, Quanzheng Li, Hongfang Liu, Lichao Sun",
          venue: "Nature Medicine, 30, 3129–3141",
          url: "https://doi.org/10.1038/s41591-024-03185-2"
        },
        {
          year: 2024,
          month: "July",
          monthNumber: 7,
          title: "TrustLLM: Trustworthiness in Large Language Models",
          authors: "Yue Huang, Lichao Sun, Haoran Wang, Siyuan Wu, Qihui Zhang, Yuan Li, Chujie Gao, Yixin Huang, Wenhan Lyu, Yixuan Zhang, Xiner Li, Hanchi Sun, Zhengliang Liu, Yixin Liu, Yijue Wang, Zhikun Zhang, Bertie Vidgen, Bhavya Kailkhura, Caiming Xiong, Chaowei Xiao, Chunyuan Li, Eric P. Xing, Furong Huang, Hao Liu, Heng Ji, Hongyi Wang, Huan Zhang, Huaxiu Yao, Manolis Kellis, Marinka Zitnik, Meng Jiang, Mohit Bansal, James Zou, Jian Pei, Jian Liu, Jianfeng Gao, Jiawei Han, Jieyu Zhao, Jiliang Tang, Jindong Wang, Joaquin Vanschoren, John Mitchell, Kai Shu, Kaidi Xu, Kai-Wei Chang, Lifang He, Lifu Huang, Michael Backes, Neil Zhenqiang Gong, Philip S. Yu, Pin-Yu Chen, Quanquan Gu, Ran Xu, Rex Ying, Shuiwang Ji, Suman Jana, Tianlong Chen, Tianming Liu, Tianyi Zhou, William Yang Wang, Xiang Li, Xiangliang Zhang, Xiao Wang, Xing Xie, Xun Chen, Xuyu Wang, Yan Liu, Yanfang Ye, Yinzhi Cao, Yong Chen, Yue Zhao",
          venue: "International Conference on Machine Learning (ICML 2024)",
          url: "https://icml.cc/virtual/2024/poster/33637"
        }
      ]
    },
    {
      id: "quantum-ai",
      label: "Quantum AI",
      items: [
        {
          year: 2026,
          month: "April",
          monthNumber: 4,
          title: "MEDQUA: A NISQ-Aware Quantum Adapter for Medical Vision-Language Models",
          authors: "Yiwei Li, Yi Pan, Junhao Chen, Yifan Zhou, Hanqi Jiang, Huaqin Zhao, Yanjun Lyu, Zhengliang Liu, Lin Zhao, Dajiang Zhu, Xiang Li, Tianming Liu",
          venue: "IEEE International Symposium on Biomedical Imaging (ISBI 2026)",
          url: "https://doi.org/10.1109/ISBI61048.2026.11515966"
        },
        {
          year: 2025,
          month: "November",
          monthNumber: 11,
          title: "Bridging Classical and Quantum Computing for Next-Generation Language Models",
          authors: "Yi Pan, Hanqi Jiang, Junhao Chen, Yiwei Li, Huaqin Zhao, Lin Zhao, Yohannes Abate, Yingfeng Wang, Tianming Liu",
          venue: "Proceedings of the 2025 AAAI Fall Symposium Series",
          url: "https://doi.org/10.1609/aaaiss.v7i1.36909"
        },
        {
          year: 2025,
          month: "November",
          monthNumber: 11,
          title: "Quantum-Classical Hybrid Molecular Autoencoder for Advancing Classical Decoding",
          authors: "Afrar Jahin, Yi Pan, Yingfeng Wang, Tianming Liu, Wei Zhang",
          venue: "Proceedings of the 2025 AAAI Fall Symposium Series",
          url: "https://doi.org/10.1609/aaaiss.v7i1.36907"
        },
        {
          year: 2025,
          month: "November",
          monthNumber: 11,
          title: "MolQAE: Quantum Autoencoder for Molecular Representation Learning",
          authors: "Yi Pan, Hanqi Jiang, Wei Ruan, Dajiang Zhu, Xiang Li, Yohannes Abate, Yingfeng Wang, Tianming Liu",
          venue: "IEEE International Conference on Quantum Artificial Intelligence (QAI 2025)",
          url: "https://doi.org/10.1109/QAI63978.2025.00023"
        },
        {
          year: 2025,
          month: "October",
          monthNumber: 10,
          title: "CLAQS: Compact Learnable All-Quantum Token Mixer with Shared-ansatz for Text Classification",
          authors: "Junhao Chen, Yifan Zhou, Hanqi Jiang, Yi Pan, Yiwei Li, Huaqin Zhao, Wei Zhang, Yingfeng Wang, Tianming Liu",
          venue: "arXiv preprint; forthcoming at Quantum AI 2026",
          url: "https://arxiv.org/abs/2510.06532"
        }
      ]
    },
    {
      id: "quantum-computing",
      label: "Quantum Computing",
      items: [
        {
          year: 2026,
          month: "December",
          monthNumber: 12,
          title: "Alpheus: Defects need not slow down lattice surgery",
          authors: "Yi Pan, Wei Zhang, Isaac Lyngaas, Yingfeng Wang, Tianming Liu",
          venue: "Research Square preprint",
          url: "https://www.researchsquare.com/article/rs-12230688/v1"
        },
        {
          year: 2026,
          month: "November",
          monthNumber: 11,
          title: "Precision Limits of Hamiltonian Learning for Quantum Processors under Calibration Uncertainty",
          authors: "Yi Pan, Meng Hsiu Tsai, Hanqi Jiang, Junhao Chen, Wei Zhang, Isaac Lyngaas, Yingfeng Wang, Tianming Liu",
          venue: "Research Square preprint",
          url: "https://www.researchsquare.com/article/rs-11695581/v1"
        }
      ]
    }
  ],

  opportunities: {
    "high-school": {
      title: "High School Opportunities",
      summary: "High school students may join the EZCollegeApp Campus Ambassador Program or apply for a carefully scoped research experience when mentoring capacity is available.",
      tracks: [
        {
          title: "Campus Ambassador Program",
          description: "Represent EZCollegeApp in your school and community. Ambassadors explain the platform in their own voice, introduce it to students and families who may benefit, organize outreach, and return useful feedback to the team.",
          points: ["Invitation-based, flexible, and remote", "Product, AI, marketing, and entrepreneurship learning", "A unique referral code and tentative 10% commission on paid referrals", "Program certificate and potential pathway to future internships for strong contributors", "Rates and program terms may change; no earnings are guaranteed"],
          action: { label: "View details and apply", url: "https://ezcollegeapp.com/ambassador-program" }
        },
        {
          title: "Research Exploration",
          description: "A small number of students may join a clearly scoped reading, data, evaluation, or software task with a defined mentor and schedule.",
          points: ["Evidence of sustained technical interest", "A realistic weekly time commitment", "Parent or guardian awareness", "Attach a CV or short activity résumé", "Email subject: [High school application - Current School - Name]", "No guaranteed placement"],
          action: { label: "Apply by email", url: "mailto:tliu@uga.edu?subject=%5BHigh%20school%20application%20-%20Current%20School%20-%20Name%5D" }
        }
      ]
    },
    undergraduate: {
      title: "Undergraduate Opportunities",
      summary: "Undergraduates may participate as campus ambassadors, represent their university and major through the Counselor Program, or contribute to a mentored research project.",
      tracks: [
        {
          title: "Campus Ambassador Program",
          description: "Represent EZCollegeApp in your campus and community. Ambassadors explain the platform in their own voice, introduce it to students and families who may benefit, organize outreach, and return useful feedback to the team.",
          points: ["Invitation-based, flexible, and remote", "Product, AI, marketing, and entrepreneurship learning", "A unique referral code and tentative 10% commission on paid referrals", "Program certificate and potential pathway to future internships for strong contributors", "Rates and program terms may change; no earnings are guaranteed"],
          action: { label: "View details and apply", url: "https://ezcollegeapp.com/ambassador-program" }
        },
        {
          title: "Counselor Program",
          description: "Represent the university you attend and your own academic major. Counselors give prospective students a first-hand, factual view of curricula, campus resources, student life, and pathways within their discipline.",
          points: ["Represent your current university and major accurately", "Answer structured student questions", "Separate personal experience from official admissions advice", "Share recurring questions with the product team"],
          action: { label: "View details and apply", url: "https://ezcollegeapp.com/ambassador-program" }
        },
        {
          title: "Undergraduate Research",
          description: "Work with a graduate mentor on implementation, evaluation, literature review, data preparation, or reproducibility in one of the lab's research areas.",
          points: ["Relevant coursework or project experience", "Consistent weekly availability", "Ability to document work", "Attach a CV and include your expected graduation date", "Email subject: [Undergraduate application - Current School - Name]", "Multi-semester participation preferred"],
          action: { label: "Apply by email", url: "mailto:tliu@uga.edu?subject=%5BUndergraduate%20application%20-%20Current%20School%20-%20Name%5D" }
        }
      ]
    },
    masters: {
      title: "Master's Opportunities",
      summary: "We welcome master's students from UGA and other universities for implementation-focused internships aligned with current lab projects and mentoring capacity.",
      tracks: [
        {
          title: "Internship",
          description: "Projects may involve model development, experimental pipelines, data curation, evaluation, literature synthesis, or reproducibility in large language models, quantum AI, and quantum computing. Interns may also participate in the lab's startup projects when the work and team needs align.",
          points: ["Open to master's students at UGA and other universities", "Strong programming and research communication", "Relevant coursework or project portfolio", "Clear alignment with an active research area", "The lab currently does not provide financial support for master's students"]
        },
        {
          title: "How to Contact Us",
          descriptionHtml: "Email <a href=\"mailto:tliu@uga.edu\">Tianming Liu (tliu@uga.edu)</a> and copy <a href=\"mailto:Siyuan.Li1@uga.edu\">Siyuan Li (Siyuan.Li1@uga.edu)</a>. Briefly describe your background, the research area that interests you, and one paper or project you would like to build on.",
          points: ["Attach a CV", "Include a transcript if helpful", "State your expected graduation date", "Email subject: [Master application - Current School - Name]"],
          action: { label: "Apply by email", url: "mailto:tliu@uga.edu?cc=Siyuan.Li1@uga.edu&subject=%5BMaster%20application%20-%20Current%20School%20-%20Name%5D" }
        }
      ]
    },
    phd: {
      title: "Ph.D. Opportunities",
      summary: "Prospective Ph.D. students should apply through the University of Georgia and explain how their research goals connect with the lab's active directions.",
      tracks: [
        {
          title: "Fall 2027 Ph.D. Opening: Superintelligence + Robotics for Quantum Physics",
          points: [
            "Open for Fall 2027",
            "Interdisciplinary research across AI, robotics, and quantum physics, with co-mentorship across computer science, physics, and engineering",
            "Work with the UGA Quantum Science and Engineering Program, an NSF-funded training effort involving the University of Tennessee and Oak Ridge National Laboratory",
            "Access to experimental quantum facilities and national-lab partners",
            "Applicants from computer science, AI/ML, robotics, physics, electrical engineering, or related fields are welcome; experience with deep learning, LLMs/agents, robotic control, or quantum information is helpful"
          ],
          descriptionHtml: "The UGA LLM Lab and UGA Quantum Science and Engineering Program invite applications for a fully funded Ph.D. position developing AI-driven discovery systems for quantum physics. The project brings large language models and AI agents together with robotic lab platforms so systems can form hypotheses, design and run experiments, analyze results, and accelerate discovery in quantum materials, devices, and networks.<br><br>To apply, email your CV to <a href=\"mailto:tliu@uga.edu\">Tianming Liu (tliu@uga.edu)</a> and <a href=\"mailto:YOHANNES.ABATE@uga.edu\">Yohannes Abate (YOHANNES.ABATE@uga.edu)</a>, and copy <a href=\"mailto:llmlab@uga.edu\">llmlab@uga.edu</a>. Use the subject line: PhD - AI + Robotics for Quantum.",
          action: { label: "Apply by email", url: "mailto:tliu@uga.edu,YOHANNES.ABATE@uga.edu?cc=llmlab@uga.edu&subject=PhD%20%E2%80%93%20AI%20%2B%20Robotics%20for%20Quantum" }
        },
        {
          title: "Research Fit",
          description: "We are interested in students who want to develop foundational methods while remaining attentive to evaluation, scientific rigor, and real-world impact. Ph.D. students also participate in the lab's startup projects as part of translating research into practice.",
          points: ["Large language models and agent systems", "Quantum and hybrid quantum-classical AI", "Quantum computing and error correction", "AI for medicine, science, and education"]
        },
        {
          title: "How to Contact Us",
          descriptionHtml: "In addition to the formal UGA graduate application, email <a href=\"mailto:tliu@uga.edu\">Tianming Liu (tliu@uga.edu)</a> and copy <a href=\"mailto:llmlab@uga.edu\">llmlab@uga.edu</a> with a concise introduction and your research interests.",
          points: ["Attach a CV and summarize your academic background", "Selected publications or technical work (optional)", "Email subject: [PhD application - Current School - Name]"],
          action: { label: "Apply by email", url: "mailto:tliu@uga.edu?cc=llmlab@uga.edu&subject=%5BPhD%20application%20-%20Current%20School%20-%20Name%5D" }
        }
      ]
    }
  }
};

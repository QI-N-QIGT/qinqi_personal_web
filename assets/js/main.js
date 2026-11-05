// 多语言与交互脚本
(function () {
  // 数据：中英文本
  const i18n = {
    en: {
      htmlLang: 'en',
      title: 'Qi Qin - Homepage',
      toggle: '中文',
      name: 'Qi Qin',
      role: 'Postdoctoral Researcher',
      affiliation: "School of Integrated Circuits, Tsinghua University",
      emailLabel: 'Email',
      socialAria: 'Social links',
      social: {
        github: { label: 'GitHub', title: 'GitHub' },
        scholar: { label: 'Google Scholar', title: 'Google Scholar' },
        linkedin: { label: 'LinkedIn', title: 'LinkedIn' },
        researchgate: { label: 'ResearchGate', title: 'ResearchGate' },
        zhihu: { label: 'Zhihu', title: 'Zhihu' },
      },
      gallery: {
        title: 'Gallery',
        itemTitle: 'Skógafoss, Iceland, May 2018',
        quote: '"Where the wind carves colors and the river writes its own song."',
      },
      advice: {
        title: 'Advice',
        a1Title: 'Pursue Long-term Goals, Iterate Fast',
        a1Content: "Pursue long-term goals without over-polishing; favor fast iteration, small steps, and continuous improvement.",
        a2Title: 'Aim high, dream big',
        a2Content: 'Aim for the top and you may reach the middle; aim for the middle and you may end up at the bottom.'
      },
      newsTitle: 'News',
      news: [
  {
    "date": "2026",
    "text": "Our work on dynamics-enabled on-chip learning on a 28-nm RRAM synaptic chip has been accepted to IEDM 2026."
  },
  {
    "date": "2026",
    "text": "Our review on high-accuracy memristor-based analogue computing in memory was published in Nature Materials."
  },
  {
    "date": "2025.07",
    "text": "Started postdoctoral research at the School of Integrated Circuits, Tsinghua University."
  },
  {
    "date": "2025.06",
    "text": "Received my Ph.D. from Tsinghua University."
  }
],
      bioTitle: 'Biography',
      bioP1: "Qi Qin is a postdoctoral researcher at the School of Integrated Circuits, Tsinghua University, working with <a href=\"https://scholar.google.com/citations?user=czP0vJoAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Prof. Bin Gao</a>. He received his Ph.D. in Integrated Circuits Science and Engineering from Tsinghua University in 2025 and his B.Eng. in Communication Engineering from Shandong University in 2020.",
      bioP2: "His research focuses on computing-in-memory chips and systems for on-chip learning, neuromorphic computing and adaptive edge intelligence, and memory-centric architectures for efficient large language model inference.",
      eduTitle: 'Education',
      edu: [
  "2020–2025 Ph.D. in Integrated Circuits Science and Engineering, Tsinghua University",
  "2016–2020 B.Eng. in Communication Engineering, Shandong University"
],
      pubsTitle: "Publications and Patents",
      journalsTitle: 'Journal Papers',
      conferencesTitle: 'Conference Papers',
      journals: [
  {
    "authors": "Zhixing Jiang, Han Zhao, Jianshi Tang, Yuyao Lu, Q Qin, et al.",
    "title": "Strategies of high-accuracy memristor-based analogue computing in memory for artificial intelligence",
    "venue": "Nature Materials 25, 1110–1124 (2026)",
    "status": "",
    "year": "2026",
    "doi": "https://doi.org/10.1038/s41563-026-02600-y"
  },
  {
    "authors": "Xueqi Li, Bin Gao, Q Qin, et al.",
    "title": "Federated learning using a memristor compute-in-memory chip with in situ physical unclonable function and true random number generator",
    "venue": "Nature Electronics 8, 518–528 (2025)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41928-025-01390-6",
    "year": "2025"
  },
  {
    "authors": "Zhengwu Liu, Jie Mei, Jianshi Tang, Minpeng Xu, Bin Gao, Kun Wang, Sanchuang Ding, Qi Liu, Q Qin, et al.",
    "title": "A memristor-based adaptive neuromorphic decoder for brain–computer interfaces",
    "venue": "Nature Electronics 8, 362–372 (2025)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41928-025-01340-2",
    "year": "2025"
  },
  {
    "authors": "Ruihua Yu, Ze Wang, Qi Liu, Bin Gao, Zhenqi Hao, Tao Guo, Sanchuan Ding, Junyang Zhang, Q Qin, et al.",
    "title": "A full-stack memristor-based computation-in-memory system with software-hardware co-development",
    "venue": "Nature Communications 16, 2123 (2025)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41467-025-57183-0",
    "year": "2025"
  },
  {
    "authors": "Yudeng Lin, Qingtian Zhang, Bin Gao, Jianshi Tang, Han Zhao, Q Qin, et al.",
    "title": "High-Efficient Memristor-Based Bayesian Convolutional Neural Networks for Out-of-Distribution Detection by Uncertainty Estimation",
    "venue": "IEEE Transactions on Electron Devices 72, 206–214 (2025)",
    "status": "",
    "year": "2025",
    "doi": "https://doi.org/10.1109/TED.2024.3497917"
  },
  {
    "authors": "Songtao Wei, Peng Yao, Xinying Guo, Dong Wu, Lu Jie, Q Qin, et al.",
    "title": "A 28nm Static-Power-Free Fully-Parallel RRAM-Based TD CIM Macro With 1982TOPS/W/bit for Edge Applications",
    "venue": "IEEE Solid-State Circuits Letters 8, 21–24 (2025)",
    "status": "",
    "year": "2025",
    "doi": "https://doi.org/10.1109/LSSC.2024.3520593"
  },
  {
    "authors": "Yiwei Du, Jianshi Tang, Yijun Li, Yue Xi, Yuankun Li, Jiaming Li, Heyi Huang, Q Qin, et al.",
    "title": "Monolithic 3D Integration of Analog RRAM-Based Computing-in-Memory and Sensor for Energy-Efficient Near-Sensor Computing",
    "venue": "Advanced Materials 36, 2302658 (2024)",
    "status": "",
    "year": "2024",
    "doi": "https://doi.org/10.1002/adma.202302658"
  },
  {
    "authors": "Yibei Zhang, Yijun Li, Jianshi Tang, Lei Gao, Ningfei Gao, Haitao Xu, Ran An, Q Qin, et al.",
    "title": "Fully Integrated 3-D Stackable CNTFET/RRAM 1T1R Array as BEOL Buffer Macro for Monolithic 3-D Integration With Analog RRAM-Based Computing-in-Memory",
    "venue": "IEEE Transactions on Electron Devices 71, 3343–3350 (2024)",
    "status": "",
    "year": "2024",
    "doi": "https://doi.org/10.1109/TED.2024.3379152"
  },
  {
    "authors": "Yibei Zhang, Qingtian Zhang, Q Qin, et al.",
    "title": "An RRAM retention prediction framework using a convolutional neural network based on relaxation behavior",
    "venue": "Neuromorphic Computing and Engineering 3, 014011 (2023)",
    "status": "",
    "year": "2023",
    "doi": "https://doi.org/10.1088/2634-4386/acb965"
  },
  {
    "authors": "Han Zhao, Zhengwu Liu, Jianshi Tang, Bin Gao, Q Qin, et al.",
    "title": "Energy-efficient high-fidelity image reconstruction with memristor arrays for medical diagnosis",
    "venue": "Nature Communications 14, 2276 (2023)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41467-023-38021-7",
    "year": "2023"
  },
  {
    "authors": "Wenbin Zhang, Peng Yao, Bin Gao, Qi Liu, Dong Wu, Qingtian Zhang, Yuankun Li, Q Qin, et al.",
    "title": "Edge learning using a fully integrated neuro-inspired memristor chip",
    "venue": "Science 381, 1205–1211 (2023)",
    "status": "",
    "doi": "https://doi.org/10.1126/science.ade3483",
    "year": "2023"
  },
  {
    "authors": "Yudeng Lin, Jianshi Tang, Bin Gao, Q Qin, Qingtian Zhang, He Qian, and Huaqiang Wu.",
    "title": "A High-Speed and High-Efficiency Diverse Error Margin Write-Verify Scheme for an RRAM-Based Neuromorphic Hardware Accelerator",
    "venue": "IEEE Transactions on Circuits and Systems II: Express Briefs 70, 1366–1370 (2023)",
    "status": "",
    "year": "2023",
    "doi": "https://doi.org/10.1109/TCSII.2022.3224470"
  },
  {
    "authors": "Fei Lu†, Q Qin†, Yuan Li, and Jiezhi Chen.",
    "title": "Computational design of molecular transistor with van der Waals gating",
    "venue": "Applied Physics Express 13, 085002 (2020)",
    "status": "",
    "year": "2020",
    "doi": "https://doi.org/10.35848/1882-0786/aba45a"
  }
],
      conferences: [
  {
    "authors": "Jingwen Cai†, Q Qin†, Peng Yao, et al.",
    "title": "Dynamics-Enabled Brain-Inspired On-Chip Learning with Locality and Sparsity on a 28-nm RRAM Synaptic Chip",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2026",
    "status": "accepted",
    "year": "2026"
  },
  {
    "authors": "Q Qin, Qingtian Zhang, Bin Gao, Jianshi Tang, He Qian, and Huaqiang Wu.",
    "title": "A Crossbar-wise IR-drop Compensation Schemes for 5G/6G Hybrid Precoding with Highly-parallel Analog RRAM Array",
    "venue": "IEEE Silicon Nanoelectronics Workshop (SNW), 2023",
    "status": "",
    "doi": "https://doi.org/10.23919/SNW57900.2023.10183930",
    "year": "2023"
  },
  {
    "authors": "Yibei Zhang, Yijun Li, Jianshi Tang, Ningfei Gao, Lei Gao, Haitao Xu, Ran An, Q Qin, et al.",
    "title": "3D Stackable CNTFET/RRAM 1T1R Array with CNT CMOS Peripheral Circuits as BEOL Buffer Macro for Monolithic 3D Integration with Analog RRAM-based Computing-In-Memory",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2023",
    "status": "",
    "year": "2023",
    "doi": "https://doi.org/10.1109/IEDM45741.2023.10413717"
  },
  {
    "authors": "Q Qin, Bin Gao, Qi Liu, et al.",
    "title": "Hybrid Precoding with a Fully-Parallel Large-Scale Analog RRAM Array for 5G/6G MIMO Communication System",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2022",
    "status": "",
    "doi": "https://doi.org/10.1109/IEDM45625.2022.10019426",
    "year": "2022"
  },
  {
    "authors": "Xueqi Li, Bin Gao, Bohan Lin, Ruihua Yu, Han Zhao, Ze Wang, Q Qin, et al.",
    "title": "First Demonstration of Homomorphic Encryption Using Multi-Functional RRAM Arrays with a Novel Noise-Modulation Scheme",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2022",
    "status": "",
    "year": "2022",
    "doi": "https://doi.org/10.1109/IEDM45625.2022.10019409"
  },
  {
    "authors": "Ran An, Yijun Li, Jianshi Tang, Bin Gao, Yiwei Du, Jian Yao, Yuankun Li, Wen Sun, Han Zhao, Jiaming Li, Q Qin, et al.",
    "title": "A Hybrid Computing-in-Memory Architecture by Monolithic 3D Integration of BEOL CNT/IGZO-Based CFET Logic and Analog RRAM",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2022",
    "status": "",
    "year": "2022",
    "doi": "https://doi.org/10.1109/IEDM45625.2022.10019473"
  },
  {
    "authors": "Q Qin, Fei Wang, Xuepeng Zhan, Yuan Li, and Jiezhi Chen.",
    "title": "TID Radiation Impacts on Charge-trapping Macaroni 3D NAND Flash Memory",
    "venue": "IEEE International Symposium on the Physical and Failure Analysis of Integrated Circuits (IPFA), 2020",
    "status": "",
    "year": "2020",
    "doi": "https://doi.org/10.1109/IPFA49335.2020.9260906"
  }
],
      riTitle: 'Research Interests',
       ri: [
  "Computing-in-memory (CIM) chips and systems for on-chip learning",
  "Neuromorphic computing and adaptive edge intelligence",
  "Memory-centric architectures for efficient large language model inference"
],
       talksTitle: 'Conferences & Presentations',
       talks: [
         'IEDM (Online), Dec. 2022 — Hybrid precoding with a fully-parallel large-scale analog RRAM array for 5G/6G MIMO communication system',
         'SNW (Kyoto, Japan), Jun. 2023 — A Crossbar-wise IR-drop Compensation Schemes for 5G/6G Hybrid Precoding with Highly-parallel Analog RRAM Array'
       ],
       awardsTitle: "Honors and Awards",
      awards: [
  "Outstanding Teaching Assistant Award, Tsinghua University, 2024",
  "Comprehensive Scholarship, Tsinghua University, 2024 and 2022",
  "Outstanding Graduate (2020) and Outstanding Student (2019, 2017), Shandong University",
  "Excellent Student Scholarship and National Encouragement Scholarship, Shandong University, 2017"
],
      experienceTitle: "Research Experience",
      experience: ["2025–Present · Postdoctoral Researcher, School of Integrated Circuits, Tsinghua University"],
      metrics: "1,101 citations · h-index: 12 · i10-index: 14",
      metricsDate: "Google Scholar · 4 November 2026",
      patentsTitle: "Selected Patents and Applications",
      patents: ["Huaqiang Wu, Qi Qin, et al. Memristor-array-based precoding apparatus and signal processing method. CN114614865B (Granted, 2023).", "Huaqiang Wu, Qi Qin, et al. Mapping method and apparatus for signed parameters in memristor arrays. CN114863976B (Granted, 2024).", "Qingtian Zhang, Qi Qin, et al. On-chip training method and apparatus for memristor-based computing-in-memory using low-rank matrix decomposition. CN118821884B (Granted, 2026).", "Bin Gao, Qi Qin, et al. Baseband chip, hybrid precoding method, and terminal device. PCT/CN2023/106131 (PCT application).", "Qingtian Zhang, Qi Qin, et al. Method for compensating computational-result offsets in a compute-in-memory device and the device. PCT/CN2024/073805 (PCT application).", "Qingtian Zhang, Qi Qin, et al. Method for compensating offset of computation result in computing-in-memory apparatus, electronic device, and storage medium. U.S. application 19/581,685 (National stage application, 2026)."],
      equalNote: "† Equal contribution. Citation metrics were checked on 4 November 2026.",
      footer: (y) => `© ${y} Qi Qin. All rights reserved.`
    },
    zh: {
      htmlLang: 'zh-CN',
      title: '秦琦 - 个人主页',
      toggle: 'English',
      name: '秦琦',
      role: '博士后研究员',
      affiliation: "清华大学集成电路学院",
      emailLabel: '邮箱',
      socialAria: '社交链接',
      social: {
        github: { label: 'GitHub', title: 'GitHub' },
        scholar: { label: 'Google Scholar', title: 'Google Scholar' },
        linkedin: { label: 'LinkedIn', title: 'LinkedIn' },
        researchgate: { label: 'ResearchGate', title: 'ResearchGate' },
        zhihu: { label: '知乎', title: '知乎 Zhihu' },
      },
      gallery: {
        title: '相册',
        itemTitle: '斯科加瀑布，冰岛，2018年5月',
        quote: '“风雕色彩，河自成歌。”',
      },
      advice: {
        title: '建议',
        a1Title: '追求长期目标，快速迭代',
        a1Content: '追求长期目标，但不要慢工出细活；以快速迭代、小步快跑、持续改进为主。',
        a2Title: 'Aim high, dream big',
        a2Content: '求其上，得其中；求其中，得其下。志存高远，胸怀大梦。'
      },
      newsTitle: '最新动态',
      news: [
  {
    "date": "2026",
    "text": "关于28 nm RRAM突触芯片上器件动态驱动片上学习的工作被IEDM 2026录用。"
  },
  {
    "date": "2026",
    "text": "关于高精度忆阻器模拟存算一体的综述发表于Nature Materials。"
  },
  {
    "date": "2025.07",
    "text": "在清华大学集成电路学院开始博士后研究工作。"
  },
  {
    "date": "2025.06",
    "text": "获得清华大学博士学位。"
  }
],
      bioTitle: '个人简介',
      bioP1: "秦琦现为清华大学集成电路学院博士后，合作导师为<a href=\"https://scholar.google.com/citations?user=czP0vJoAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">高滨教授</a>。2025年获得清华大学集成电路科学与工程博士学位，2020年获得山东大学通信工程学士学位。",
      bioP2: "研究聚焦面向片上学习的存算一体芯片与系统、类脑计算与自适应边缘智能，以及面向高效大语言模型推理的存储中心计算架构。",
      eduTitle: '教育经历',
      edu: [
  "2020–2025 清华大学，集成电路科学与工程，博士",
  "2016–2020 山东大学，通信工程，学士"
],
      pubsTitle: "论文与专利",
      journalsTitle: '期刊论文',
      conferencesTitle: '会议论文',
      journals: [
  {
    "authors": "Zhixing Jiang, Han Zhao, Jianshi Tang, Yuyao Lu, Q Qin, et al.",
    "title": "Strategies of high-accuracy memristor-based analogue computing in memory for artificial intelligence",
    "venue": "Nature Materials 25, 1110–1124 (2026)",
    "status": "",
    "year": "2026",
    "doi": "https://doi.org/10.1038/s41563-026-02600-y"
  },
  {
    "authors": "Xueqi Li, Bin Gao, Q Qin, et al.",
    "title": "Federated learning using a memristor compute-in-memory chip with in situ physical unclonable function and true random number generator",
    "venue": "Nature Electronics 8, 518–528 (2025)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41928-025-01390-6",
    "year": "2025"
  },
  {
    "authors": "Zhengwu Liu, Jie Mei, Jianshi Tang, Minpeng Xu, Bin Gao, Kun Wang, Sanchuang Ding, Qi Liu, Q Qin, et al.",
    "title": "A memristor-based adaptive neuromorphic decoder for brain–computer interfaces",
    "venue": "Nature Electronics 8, 362–372 (2025)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41928-025-01340-2",
    "year": "2025"
  },
  {
    "authors": "Ruihua Yu, Ze Wang, Qi Liu, Bin Gao, Zhenqi Hao, Tao Guo, Sanchuan Ding, Junyang Zhang, Q Qin, et al.",
    "title": "A full-stack memristor-based computation-in-memory system with software-hardware co-development",
    "venue": "Nature Communications 16, 2123 (2025)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41467-025-57183-0",
    "year": "2025"
  },
  {
    "authors": "Yudeng Lin, Qingtian Zhang, Bin Gao, Jianshi Tang, Han Zhao, Q Qin, et al.",
    "title": "High-Efficient Memristor-Based Bayesian Convolutional Neural Networks for Out-of-Distribution Detection by Uncertainty Estimation",
    "venue": "IEEE Transactions on Electron Devices 72, 206–214 (2025)",
    "status": "",
    "year": "2025",
    "doi": "https://doi.org/10.1109/TED.2024.3497917"
  },
  {
    "authors": "Songtao Wei, Peng Yao, Xinying Guo, Dong Wu, Lu Jie, Q Qin, et al.",
    "title": "A 28nm Static-Power-Free Fully-Parallel RRAM-Based TD CIM Macro With 1982TOPS/W/bit for Edge Applications",
    "venue": "IEEE Solid-State Circuits Letters 8, 21–24 (2025)",
    "status": "",
    "year": "2025",
    "doi": "https://doi.org/10.1109/LSSC.2024.3520593"
  },
  {
    "authors": "Yiwei Du, Jianshi Tang, Yijun Li, Yue Xi, Yuankun Li, Jiaming Li, Heyi Huang, Q Qin, et al.",
    "title": "Monolithic 3D Integration of Analog RRAM-Based Computing-in-Memory and Sensor for Energy-Efficient Near-Sensor Computing",
    "venue": "Advanced Materials 36, 2302658 (2024)",
    "status": "",
    "year": "2024",
    "doi": "https://doi.org/10.1002/adma.202302658"
  },
  {
    "authors": "Yibei Zhang, Yijun Li, Jianshi Tang, Lei Gao, Ningfei Gao, Haitao Xu, Ran An, Q Qin, et al.",
    "title": "Fully Integrated 3-D Stackable CNTFET/RRAM 1T1R Array as BEOL Buffer Macro for Monolithic 3-D Integration With Analog RRAM-Based Computing-in-Memory",
    "venue": "IEEE Transactions on Electron Devices 71, 3343–3350 (2024)",
    "status": "",
    "year": "2024",
    "doi": "https://doi.org/10.1109/TED.2024.3379152"
  },
  {
    "authors": "Yibei Zhang, Qingtian Zhang, Q Qin, et al.",
    "title": "An RRAM retention prediction framework using a convolutional neural network based on relaxation behavior",
    "venue": "Neuromorphic Computing and Engineering 3, 014011 (2023)",
    "status": "",
    "year": "2023",
    "doi": "https://doi.org/10.1088/2634-4386/acb965"
  },
  {
    "authors": "Han Zhao, Zhengwu Liu, Jianshi Tang, Bin Gao, Q Qin, et al.",
    "title": "Energy-efficient high-fidelity image reconstruction with memristor arrays for medical diagnosis",
    "venue": "Nature Communications 14, 2276 (2023)",
    "status": "",
    "doi": "https://doi.org/10.1038/s41467-023-38021-7",
    "year": "2023"
  },
  {
    "authors": "Wenbin Zhang, Peng Yao, Bin Gao, Qi Liu, Dong Wu, Qingtian Zhang, Yuankun Li, Q Qin, et al.",
    "title": "Edge learning using a fully integrated neuro-inspired memristor chip",
    "venue": "Science 381, 1205–1211 (2023)",
    "status": "",
    "doi": "https://doi.org/10.1126/science.ade3483",
    "year": "2023"
  },
  {
    "authors": "Yudeng Lin, Jianshi Tang, Bin Gao, Q Qin, Qingtian Zhang, He Qian, and Huaqiang Wu.",
    "title": "A High-Speed and High-Efficiency Diverse Error Margin Write-Verify Scheme for an RRAM-Based Neuromorphic Hardware Accelerator",
    "venue": "IEEE Transactions on Circuits and Systems II: Express Briefs 70, 1366–1370 (2023)",
    "status": "",
    "year": "2023",
    "doi": "https://doi.org/10.1109/TCSII.2022.3224470"
  },
  {
    "authors": "Fei Lu†, Q Qin†, Yuan Li, and Jiezhi Chen.",
    "title": "Computational design of molecular transistor with van der Waals gating",
    "venue": "Applied Physics Express 13, 085002 (2020)",
    "status": "",
    "year": "2020",
    "doi": "https://doi.org/10.35848/1882-0786/aba45a"
  }
],
      conferences: [
  {
    "authors": "Jingwen Cai†, Q Qin†, Peng Yao, et al.",
    "title": "Dynamics-Enabled Brain-Inspired On-Chip Learning with Locality and Sparsity on a 28-nm RRAM Synaptic Chip",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2026",
    "status": "accepted",
    "year": "2026"
  },
  {
    "authors": "Q Qin, Qingtian Zhang, Bin Gao, Jianshi Tang, He Qian, and Huaqiang Wu.",
    "title": "A Crossbar-wise IR-drop Compensation Schemes for 5G/6G Hybrid Precoding with Highly-parallel Analog RRAM Array",
    "venue": "IEEE Silicon Nanoelectronics Workshop (SNW), 2023",
    "status": "",
    "doi": "https://doi.org/10.23919/SNW57900.2023.10183930",
    "year": "2023"
  },
  {
    "authors": "Yibei Zhang, Yijun Li, Jianshi Tang, Ningfei Gao, Lei Gao, Haitao Xu, Ran An, Q Qin, et al.",
    "title": "3D Stackable CNTFET/RRAM 1T1R Array with CNT CMOS Peripheral Circuits as BEOL Buffer Macro for Monolithic 3D Integration with Analog RRAM-based Computing-In-Memory",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2023",
    "status": "",
    "year": "2023",
    "doi": "https://doi.org/10.1109/IEDM45741.2023.10413717"
  },
  {
    "authors": "Q Qin, Bin Gao, Qi Liu, et al.",
    "title": "Hybrid Precoding with a Fully-Parallel Large-Scale Analog RRAM Array for 5G/6G MIMO Communication System",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2022",
    "status": "",
    "doi": "https://doi.org/10.1109/IEDM45625.2022.10019426",
    "year": "2022"
  },
  {
    "authors": "Xueqi Li, Bin Gao, Bohan Lin, Ruihua Yu, Han Zhao, Ze Wang, Q Qin, et al.",
    "title": "First Demonstration of Homomorphic Encryption Using Multi-Functional RRAM Arrays with a Novel Noise-Modulation Scheme",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2022",
    "status": "",
    "year": "2022",
    "doi": "https://doi.org/10.1109/IEDM45625.2022.10019409"
  },
  {
    "authors": "Ran An, Yijun Li, Jianshi Tang, Bin Gao, Yiwei Du, Jian Yao, Yuankun Li, Wen Sun, Han Zhao, Jiaming Li, Q Qin, et al.",
    "title": "A Hybrid Computing-in-Memory Architecture by Monolithic 3D Integration of BEOL CNT/IGZO-Based CFET Logic and Analog RRAM",
    "venue": "IEEE International Electron Devices Meeting (IEDM), 2022",
    "status": "",
    "year": "2022",
    "doi": "https://doi.org/10.1109/IEDM45625.2022.10019473"
  },
  {
    "authors": "Q Qin, Fei Wang, Xuepeng Zhan, Yuan Li, and Jiezhi Chen.",
    "title": "TID Radiation Impacts on Charge-trapping Macaroni 3D NAND Flash Memory",
    "venue": "IEEE International Symposium on the Physical and Failure Analysis of Integrated Circuits (IPFA), 2020",
    "status": "",
    "year": "2020",
    "doi": "https://doi.org/10.1109/IPFA49335.2020.9260906"
  }
],
      riTitle: '研究方向',
      ri: [
  "面向片上学习的存算一体芯片与系统",
  "类脑计算与自适应边缘智能",
  "面向高效大语言模型推理的存储中心计算架构"
],
      talksTitle: '学术会议与报告',
      talks: [
        'IEDM（线上），2022年12月 — Hybrid precoding with a fully-parallel large-scale analog RRAM array for 5G/6G MIMO communication system',
        'SNW（日本京都），2023年6月 — A Crossbar-wise IR-drop Compensation Schemes for 5G/6G Hybrid Precoding with Highly-parallel Analog RRAM Array'
      ],
      awardsTitle: "荣誉与奖励",
      awards: [
  "清华大学优秀助教奖，2024年",
  "清华大学综合奖学金，2024年、2022年",
  "山东大学优秀毕业生（2020年）、优秀学生（2019年、2017年）",
  "山东大学优秀学生奖学金、国家励志奖学金，2017年"
],
      experienceTitle: "科研工作经历",
      experience: ["2025年至今 · 清华大学集成电路学院，博士后"],
      metrics: "总引用 1,101 · h指数 12 · i10指数 14",
      metricsDate: "Google Scholar · 2026年11月4日",
      patentsTitle: "授权专利与国际申请",
      patents: ["Huaqiang Wu, Qi Qin, et al. Memristor-array-based precoding apparatus and signal processing method. CN114614865B (Granted, 2023).", "Huaqiang Wu, Qi Qin, et al. Mapping method and apparatus for signed parameters in memristor arrays. CN114863976B (Granted, 2024).", "Qingtian Zhang, Qi Qin, et al. On-chip training method and apparatus for memristor-based computing-in-memory using low-rank matrix decomposition. CN118821884B (Granted, 2026).", "Bin Gao, Qi Qin, et al. Baseband chip, hybrid precoding method, and terminal device. PCT/CN2023/106131 (PCT application).", "Qingtian Zhang, Qi Qin, et al. Method for compensating computational-result offsets in a compute-in-memory device and the device. PCT/CN2024/073805 (PCT application).", "Qingtian Zhang, Qi Qin, et al. Method for compensating offset of computation result in computing-in-memory apparatus, electronic device, and storage medium. U.S. application 19/581,685 (National stage application, 2026)."],
      equalNote: "† 表示共同第一作者。引用指标核对日期：2026年11月4日。",
      footer: (y) => `© ${y} 秦琦. 保留所有权利.`
    }
  };

  // 状态：读取持久化语言（默认英文）
  let lang = (typeof localStorage !== 'undefined' && localStorage.getItem('lang')) || 'en';

  // DOM 引用
  const $ = (id) => document.getElementById(id);

  const page = location.pathname.endsWith('publications.html') ? 'pubs' : (location.pathname.endsWith('gallery.html') ? 'gallery' : (location.pathname.endsWith('advice.html') ? 'advice' : 'home'));
  const els = {
    html: document.documentElement,
    title: document.querySelector('title'),
    toggle: $('lang-toggle'),
    name: $('name'),
    role: $('role'),
    affiliation: $('affiliation'),
    emailLabel: $('email-label'),
    newsTitle: $('news-title'),
    newsList: $('news-list'),
    bioTitle: $('bio-title'),
    bioP1: $('bio-p1'),
    bioP2: $('bio-p2'),
    eduTitle: $('edu-title'),
    eduList: $('edu-list'),
    pubsTitle: $('pubs-title'),
    journalsTitle: $('journals-title'),
    journalsList: $('journals-list'),
    confsTitle: $('confs-title'),
    confsList: $('confs-list'),
    riTitle: $('ri-title'),
    riList: $('ri-list'),
    talksTitle: $('talks-title'),
    talksList: $('talks-list'),
    awardsTitle: $('awards-title'),
    awardsList: $('awards-list'),
    footer: $('footer-text'),
    socialNav: document.getElementById('social-links'),
    github: document.getElementById('github-link'),
    scholar: document.getElementById('scholar-link'),
    linkedin: document.getElementById('linkedin-link'),
    researchgate: document.getElementById('researchgate-link'),
    zhihu: document.getElementById('zhihu-link'),
    navHome: document.getElementById('nav-home'),
    navPubs: document.getElementById('nav-publications'),
    navAdvice: document.getElementById('nav-advice'),
    navGallery: document.getElementById('nav-gallery')
  };

  function applySocialLocalization(t) {
    if (!els.socialNav) return;
    els.socialNav.setAttribute('aria-label', t.socialAria);
    if (els.github) {
      els.github.setAttribute('aria-label', t.social.github.label);
      els.github.setAttribute('title', t.social.github.title);
    }
    if (els.scholar) {
      els.scholar.setAttribute('aria-label', t.social.scholar.label);
      els.scholar.setAttribute('title', t.social.scholar.title);
    }
    if (els.linkedin) {
      els.linkedin.setAttribute('aria-label', t.social.linkedin.label);
      els.linkedin.setAttribute('title', t.social.linkedin.title);
    }
    if (els.researchgate) {
      els.researchgate.setAttribute('aria-label', t.social.researchgate.label);
      els.researchgate.setAttribute('title', t.social.researchgate.title);
    }
    if (els.zhihu) {
      els.zhihu.setAttribute('aria-label', t.social.zhihu.label);
      els.zhihu.setAttribute('title', t.social.zhihu.title);
    }
  }

  // 提取期刊/会议基础名称（去掉逗号后的卷期页信息、去掉数字开始后的信息）
  function cleanVenueName(venue) {
    if (!venue) return '';
    let name = venue;
    const commaIdx = name.indexOf(',');
    if (commaIdx !== -1) name = name.slice(0, commaIdx);
    const digitIdx = name.search(/[0-9]/);
    if (digitIdx > -1) name = name.slice(0, digitIdx);
    name = name.replace(/\s+/g, ' ').trim();
    return name;
  }

  // 从括号中提取缩写 (如 IEDM/SNW)
  function detectAcronymFromParentheses(venue) {
    if (!venue) return null;
    const m = venue.match(/\(([A-Z]{2,10})\)/);
    return m ? m[1] : null;
  }

  // 根据常见期刊/会议名称返回更友好的缩写
  function getVenueAbbrev(baseName, original) {
    const presets = [
      { re: /nature materials/i, abbr: 'NM' },
      { re: /nature electronics/i, abbr: 'NE' },
      { re: /nature communications/i, abbr: 'NC' },
      { re: /advanced materials/i, abbr: 'AM' },
      { re: /science/i, abbr: 'Science' },
      { re: /ieee transactions on electron devices/i, abbr: 'TED' },
      { re: /ieee transactions on circuits and systems ii/i, abbr: 'TCAS-II' },
      { re: /neuromorphic computing and engineering/i, abbr: 'NCE' },
      { re: /ieee solid-?state circuits letters/i, abbr: 'SSCL' },
      { re: /applied physics express/i, abbr: 'APEX' },
      { re: /international electron devices meeting/i, abbr: 'IEDM' },
      { re: /silicon nanoelectronics workshop/i, abbr: 'SNW' },
      { re: /physical and failure analysis/i, abbr: 'IPFA' },
    ];
    for (const p of presets) {
      if (p.re.test(baseName) || p.re.test(original)) return p.abbr;
    }
    const ac = detectAcronymFromParentheses(original);
    if (ac) return ac;
    // 规则生成：取单词首字母，忽略停用词，若仅 1 个字母则回退到全名
    const stop = new Set(['on','of','and','for','the','in','at','with','a','an']);
    const words = (baseName || '').split(/[\s\-:]+/).filter(Boolean);
    const letters = [];
    for (const w of words) {
      const lw = w.toLowerCase();
      if (stop.has(lw)) continue;
      if (/^[ivx]+$/i.test(w)) { // 罗马数字
        letters.push(w.toUpperCase());
      } else if (/^[A-Za-z]/.test(w)) {
        letters.push(w[0].toUpperCase());
      }
    }
    const ac2 = letters.join('');
    return ac2.length <= 1 ? baseName : ac2;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function formatPublication(pub) {
    const abbr = getVenueAbbrev(cleanVenueName(pub.venue), pub.venue);
    const prefix = `[${abbr} '${String(pub.year).slice(-2)}]`;
    const authors = escapeHtml(pub.authors).replace(/\bQ Qin(†)?/g, '<strong>Q Qin$1</strong>');
    const title = escapeHtml(pub.title);
    const link = pub.doi ? `<a href="${escapeHtml(pub.doi)}" target="_blank" rel="noopener noreferrer">${title}</a>` : title;
    const status = pub.status === 'accepted' ? (lang === 'en' ? ' · Accepted' : ' · 已录用') : '';
    const doi = pub.doi ? `<p class="pub-doi"><a href="${escapeHtml(pub.doi)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.doi)}</a></p>` : '';
    return `<article class="publication-item"><p><strong>${prefix} ${link}</strong></p><p class="pub-authors">${authors}</p><p class="pub-venue">${escapeHtml(pub.venue)}${status}</p>${doi}</article>`;
  }

  function applyNavLocalization(t) {
    if (els.navHome) els.navHome.textContent = (lang === 'en') ? 'Home' : '首页';
    if (els.navPubs) els.navPubs.textContent = (lang === 'en') ? 'Publications' : '论文';
    if (els.navAdvice) els.navAdvice.textContent = (lang === 'en') ? 'Advice' : '建议';
    if (els.navGallery) els.navGallery.textContent = (lang === 'en') ? 'Gallery' : '相册';
  }

  function render() {
    const t = i18n[lang];
    els.html.lang = t.htmlLang;
    
    // 动态标题设置
    const titleText = page === 'pubs' ? 
      (lang === 'en' ? 'Qi Qin - Publications' : '秦琦 - 论文') :
      (page === 'gallery' ?
        (lang === 'en' ? 'Qi Qin - Gallery' : '秦琦 - 相册') :
        (page === 'advice' ? (lang === 'en' ? 'Qi Qin - Advice' : '秦琦 - 建议') : t.title));
    els.title.textContent = titleText;
    
    els.toggle.textContent = t.toggle;

    els.name.textContent = t.name;
    els.role.textContent = t.role;
    els.affiliation.textContent = t.affiliation;
    els.emailLabel.textContent = t.emailLabel;

    const metrics = $('profile-metrics');
    if (metrics) metrics.innerHTML = `<a href="https://scholar.google.com/citations?user=krv0LagAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">${escapeHtml(t.metrics)}</a><small>${escapeHtml(t.metricsDate)}</small>`;
    // 社交本地化
    applySocialLocalization(t);
    applyNavLocalization(t);

    if (page === 'home') {
      if (els.newsTitle) els.newsTitle.textContent = t.newsTitle;
      if (els.newsList) els.newsList.innerHTML = t.news.map(n => `<li><strong>${n.date}</strong>, ${n.text}</li>`).join('');

      if (els.bioTitle) els.bioTitle.textContent = t.bioTitle;
      if (els.bioP1) els.bioP1.innerHTML = t.bioP1;
      if (els.bioP2) els.bioP2.textContent = t.bioP2;

      if ($('experience-title')) $('experience-title').textContent = t.experienceTitle;
      if ($('experience-list')) $('experience-list').innerHTML = t.experience.map(x => `<li>${escapeHtml(x)}</li>`).join('');
      // 教育经历
      if (els.eduTitle && t.eduTitle) els.eduTitle.textContent = t.eduTitle;
      if (els.eduList && Array.isArray(t.edu)) els.eduList.innerHTML = t.edu.map(x => `<li>${x}</li>`).join('');
 
       if (els.riTitle) els.riTitle.textContent = t.riTitle;
       if (els.riList) els.riList.innerHTML = t.ri.map(x => `<li>${x}</li>`).join('');
 
      // 学术会议与报告
      if (els.talksTitle && t.talksTitle) els.talksTitle.textContent = t.talksTitle;
      if (els.talksList && Array.isArray(t.talks)) els.talksList.innerHTML = t.talks.map(x => `<li>${x}</li>`).join('');
 
       if (els.awardsTitle) els.awardsTitle.textContent = t.awardsTitle;
      if (els.awardsList) els.awardsList.innerHTML = t.awards.map(x => `<li>${x}</li>`).join('');
    }

    if (page === 'pubs') {
      if ($('patents-title')) $('patents-title').textContent = t.patentsTitle;
      if ($('publication-note')) $('publication-note').textContent = t.equalNote;
      if ($('patents-list')) $('patents-list').innerHTML = t.patents.map(p => `<li>${escapeHtml(p).replace(/Qi Qin/g, '<strong>Qi Qin</strong>')}</li>`).join('');
      if (els.pubsTitle) els.pubsTitle.textContent = t.pubsTitle;
      if (els.journalsTitle) els.journalsTitle.textContent = t.journalsTitle;
      const journalsSorted = [...t.journals].sort((a,b) => Number(b.year) - Number(a.year));
      if (els.journalsList) els.journalsList.innerHTML = journalsSorted.map(formatPublication).join('');
    
      if (els.confsTitle) els.confsTitle.textContent = t.conferencesTitle;
      const confsSorted = [...t.conferences].sort((a,b) => Number(b.year) - Number(a.year));
      if (els.confsList) els.confsList.innerHTML = confsSorted.map(formatPublication).join('');
    }

    if (page === 'gallery') {
      const g = t.gallery || {};
      const gTitle = document.getElementById('gallery-title');
      const gItemTitle = document.getElementById('gallery-item-title');
      const gQuote = document.getElementById('gallery-quote');
      if (gTitle && g.title) gTitle.textContent = g.title;
      if (gItemTitle && g.itemTitle) gItemTitle.textContent = g.itemTitle;
      if (gQuote && g.quote) gQuote.textContent = g.quote;
    }

    if (page === 'advice') {
      const a = t.advice || {};
      const aTitle = document.getElementById('advice-title');
      const a1t = document.getElementById('advice-1-title');
      const a1c = document.getElementById('advice-1-content');
      const a2t = document.getElementById('advice-2-title');
      const a2c = document.getElementById('advice-2-content');
      if (aTitle && a.title) aTitle.textContent = a.title;
      if (a1t && a.a1Title) a1t.textContent = a.a1Title;
      if (a1c && a.a1Content) a1c.textContent = a.a1Content;
      if (a2t && a.a2Title) a2t.textContent = a.a2Title;
      if (a2c && a.a2Content) a2c.textContent = a.a2Content;
    }
    if (els.footer) els.footer.innerHTML = t.footer(new Date().getFullYear());
  }

  // 绑定切换：确保按钮可点击且在任意页面生效
  const toggleBtn = $('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      lang = (lang === 'en') ? 'zh' : 'en';
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('lang', lang);
      }
      render();
    }, { passive: true });
  }

  // 初始化渲染
  render();

  // 平滑滚动（若未来添加导航锚点）
  document.addEventListener('click', (e) => {
    const target = e.target.closest('a[href^="#"]');
    if (target) {
      const id = target.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
})();
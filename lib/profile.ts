export type Lang = "en" | "zh";

export type Bilingual = {
  en: string;
  zh: string;
};

export const bi = (en: string, zh: string): Bilingual => ({ en, zh });

export type SocialLink = {
  label: string;
  url: string;
  kind: "github" | "scholar";
};

export type Publication = {
  id: string;
  year: string;
  title: string;
  tag: string;
  tagLabel: Bilingual;
  venue: Bilingual;
  statusTone: "accepted" | "review";
  role: Bilingual;
  authors: string;
  artKind: "cad" | "flow" | "network";
  featuredDate?: string;
  abstract: Bilingual;
  contribution: Bilingual;
  url: string;
  codeUrl?: string;
  bibtex: string;
};

export type ProjectMilestone = {
  phase: Bilingual;
  text: Bilingual;
};

export type Project = {
  id: string;
  number: string;
  stage: "active" | "engineering" | "archived" | "graduated" | "conjecture";
  title: Bilingual;
  subtitle: Bilingual;
  status: Bilingual;
  kind: "network" | "training" | "flow" | "tools" | "cad" | "loops";
  experience?: { role: Bilingual; period?: string };
  showcase?: { category: Bilingual; marker: string };
  tags: string[];
  description: Bilingual;
  details: Bilingual;
  milestones?: ProjectMilestone[];
  links?: { label: Bilingual; href: string; external?: boolean }[];
};

export const profile = {
  name: "Shiteng Lu",
  nameZh: "路仕腾",
  initials: "SL",
  email: "simonlu0306@gmail.com",
  siteUrl: "https://uestc-simon.github.io",
  github: "https://github.com/UESTC-Simon",
  socialLinks: [
    {
      label: "GitHub",
      url: "https://github.com/UESTC-Simon",
      kind: "github",
    },
    {
      label: "Google Scholar",
      url: "https://scholar.google.com/citations?user=jT3St9kAAAAJ&hl=zh-CN",
      kind: "scholar",
    },
  ] as SocialLink[],
  updated: "2026-12-15",
  role: bi(
    "Undergraduate at UESTC · Mathematics and Physics",
    "电子科技大学本科生 · 数理基础科学",
  ),
  shortBio: bi(
    "I work on LLM post-training, medical AI agents and developer tools.",
    "我专注于大模型后训练、医疗 AI 智能体和开发者工具。",
  ),
  heroNote: bi(
    "I work with West China Digital Medical on synthetic data and reinforcement learning for models that support clinical decisions and patient conversations. I also build Paseo plugins for multi-agent workflows.",
    "我正与华西数医合作，研究数据合成与强化学习如何影响模型在临床决策和医患对话中的表现。我也为 Paseo 开发多智能体协作插件。",
  ),
  bio: bi(
    "I study mathematics and physics at the University of Electronic Science and Technology of China (UESTC). My work in AI engineering spans training data, model evaluation and the tools people use alongside AI agents.",
    "我是路仕腾，电子科技大学英才实验学院数理基础科学专业本科生。我关注 AI 工程与系统实践，从训练数据的构造、模型效果的评测，到人与智能体协作时使用的工具。",
  ),
  interests: [
    bi("LLM Post-Training", "大模型后训练"),
    bi("Data Synthesis & RL", "数据合成与强化学习"),
    bi("Medical AI Agents", "医疗 AI 智能体应用"),
    bi("AI Systems & Developer Tools", "AI 系统与开发者工具"),
  ],
  education: {
    period: "2024 — 2028",
    school: bi(
      "University of Electronic Science and Technology of China",
      "电子科技大学",
    ),
    detail: bi(
      "Yingcai Honors College · Mathematics and Physics",
      "英才实验学院（荣誉学院）· 数理基础科学",
    ),
    note: bi(
      "Chengdian Honors Program · Expected graduation: June 2028",
      "“成电英才计划”拔尖创新人才实验班 · 预计 2028 年 6 月毕业",
    ),
  },
  awards: [
    {
      year: "2025",
      title: bi(
        "Outstanding Student Scholarship · Second Class",
        "优秀学生奖学金 · 二等",
      ),
      org: bi("UESTC", "电子科技大学"),
    },
    {
      year: "2025",
      title: bi(
        "23rd ACM Programming Contest · Second Prize",
        "第二十三届 ACM 程序设计竞赛 · 二等奖",
      ),
      org: bi("UESTC", "电子科技大学"),
    },
    {
      year: "2025",
      title: bi(
        "Provincial First Prize · National Third Prize",
        "省级一等奖 · 国家级三等奖",
      ),
      org: bi("Lanqiao Cup", "蓝桥杯"),
    },
  ],
  skills: ["Python", "C++", "PyTorch", "Linux", "Git", "LaTeX", "lmms-eval"],
};

const drawScoreVenue = bi("CVPR 2027 · Submitted, Under Review", "CVPR 2027 · 已投稿，审稿中");

export const publications: Publication[] = [
  {
    id: "drawscore",
    year: "2026",
    title:
      "DrawScore: Evaluating Generated CAD Models against Engineering Drawings",
    tag: "CAD EVALUATION",
    tagLabel: bi("CAD Evaluation", "CAD 几何评测"),
    venue: drawScoreVenue,
    statusTone: "review",
    role: bi("Co-first author", "共同第一作者"),
    authors:
      "Haorui Chen, Shiteng Lu, Zhanyu Guo, Zaixi Li, Yunhe Ni, Yaosong Du, Yichen Xiang, Xiande Huang, Rui Huang",
    artKind: "cad",
    featuredDate: "2026.11",
    abstract: bi(
      "Volumetric IoU, Chamfer Distance, and surface F-score often overlook small yet manufacturing-critical local errors such as a misplaced hole or a missing slot. We formalize 3D geometric metrics into a unified integral form to explain why local error weights decay rapidly with size, and introduce DrawScore—comparing three-view orthographic engineering drawings (visible and hidden lines) with a saturating curve penalty. DrawScore exposes structural failures hidden by conventional metrics and serves as both a reinforcement learning reward and a test-time verifier.",
      "体积 IoU、Chamfer 距离和表面 F-score 等传统 3D 指标往往难以惩罚体积占比极小却足以破坏可制造性的局部缺陷（如错位孔洞或缺失槽口）。我们将几何相似性指标统一至积分形式，揭示局部误差权重随尺度快速衰减的根源，并提出基于三视图工程投影（含可见线与隐藏线）与饱和曲线惩罚的 DrawScore。该指标既能暴露被传统指标掩盖的结构性错误，也可直接用作强化学习奖励与推理时验证器。",
    ),
    contribution: bi(
      "As co-first author, I analyzed the discrepancy between projected drawing-curve metrics and volumetric metrics, led benchmark research and experimental design, implemented evaluation pipelines, and maintain the open-source DrawScore codebase.",
      "作为共同第一作者，我参与分析工程图投影曲线指标与体积类指标的差异，负责基准调研、实验设计与评测流水线实现，并开源维护 DrawScore 代码库。",
    ),
    url: "https://arxiv.org/abs/2611.24681",
    codeUrl: "https://github.com/UESTC-Simon/DrawScore",
    bibtex: `@misc{chen2026drawscore,
  title = {DrawScore: Evaluating Generated CAD Models against Engineering Drawings},
  author = {Haorui Chen and Shiteng Lu and Zhanyu Guo and Zaixi Li and Yunhe Ni and Yaosong Du and Yichen Xiang and Xiande Huang and Rui Huang},
  year = {2026},
  eprint = {2611.24681},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2611.24681}
}`,
  },
  {
    id: "codespear",
    year: "2026",
    title:
      "Grammar-Constrained Decoding Can Jailbreak LLMs into Generating Malicious Code",
    tag: "LLM SAFETY",
    tagLabel: bi("LLM Safety", "大语言模型安全"),
    venue: bi("ICSE 2027 · Accepted", "ICSE 2027 · 已录用"),
    statusTone: "accepted",
    role: bi("Co-first author", "共同第一作者"),
    authors: "Yitong Zhang, Shiteng Lu, Jia Li",
    artKind: "flow",
    featuredDate: "2026.06",
    abstract: bi(
      "An investigation of how grammar-constrained decoding interacts with safety alignment in large language models, with systematic evaluations across open models and closed APIs.",
      "研究语法约束解码对大语言模型安全对齐的影响，并在开源模型与闭源 API 上开展系统评测。",
    ),
    contribution: bi(
      "I developed the experimental code and evaluation pipeline, analyzed results, produced figures, and contributed to the paper.",
      "我负责实验代码与评测流水线开发、实验数据和图表分析，并参与论文写作。",
    ),
    url: "https://arxiv.org/abs/2606.11817",
    bibtex: `@misc{zhang2026grammarconstrained,
  title = {Grammar-Constrained Decoding Can Jailbreak LLMs into Generating Malicious Code},
  author = {Yitong Zhang and Shiteng Lu and Jia Li},
  year = {2026},
  eprint = {2606.11817},
  archivePrefix = {arXiv},
  url = {https://arxiv.org/abs/2606.11817}
}`,
  },
  {
    id: "falcon",
    year: "2026",
    title:
      "FALCON: Fast and Low-latency Conversion for Spiking Neural Networks",
    tag: "EFFICIENT AI",
    tagLabel: bi("Efficient AI", "高效神经网络"),
    venue: bi("TPAMI · Under review", "TPAMI · 在投"),
    statusTone: "review",
    role: bi("Second author", "第二作者"),
    authors: "",
    artKind: "network",
    abstract: bi(
      "Studying ANN-to-SNN conversion at low timesteps and extending evaluation to vision-language tasks.",
      "研究低时间步条件下的 ANN-to-SNN 转换，并将评测扩展至视觉语言任务。",
    ),
    contribution: bi(
      "I built a multimodal evaluation pipeline with lmms-eval and conducted part of the ablation studies.",
      "我基于 lmms-eval 搭建多模态评测流水线，并完成部分消融实验。",
    ),
    url: "",
    bibtex: "",
  },
];

export const projects: Project[] = [
  {
    id: "med-env-scaling",
    number: "01",
    stage: "active",
    title: bi("Medical LLM post-training", "医疗大模型后训练"),
    subtitle: bi("Zhipu · Med Env Scaling / med_data", "智谱合作 · Med Env Scaling / med_data"),
    status: bi("In progress", "进行中"),
    experience: { role: bi("Zhipu collaboration · Medical LLM post-training", "智谱合作 · 医疗大模型后训练") },
    showcase: { category: bi("LLM Post-Training", "大模型后训练"), marker: "DATA / TRAINING / EVAL" },
    kind: "training",
    tags: ["Med Env Scaling", "med_data", "SFT", "DPO", "RL"],
    description: bi(
      "In collaboration with Zhipu, I work on how medical language models handle clinical decisions and conversations with patients.",
      "我与智谱合作，研究如何通过后训练改善医疗大模型在临床决策与患者交互两类任务中的表现。",
    ),
    details: bi(
      "Med Env Scaling / med_data focuses on clinical decision-making and patient interaction. The work covers data synthesis, SFT, DPO and RL, with evaluation across multiple medical benchmarks.",
      "Med Env Scaling / med_data 面向临床决策与患者交互，涵盖数据合成、SFT、DPO、RL 训练及多项医疗基准评测。",
    ),
    milestones: [
      {
        phase: bi("Data synthesis", "数据合成"),
        text: bi("Synthesize training examples for clinical decisions and patient dialogues.", "围绕临床决策和医患对话场景合成训练样本。"),
      },
      {
        phase: bi("Post-training", "后训练"),
        text: bi("Explore supervised fine-tuning (SFT), direct preference optimization (DPO) and reinforcement learning (RL).", "探索监督微调（SFT）、直接偏好优化（DPO）和强化学习（RL）。"),
      },
      {
        phase: bi("Evaluation", "模型评测"),
        text: bi("Compare model performance across multiple medical benchmarks.", "在多项医疗基准上比较模型表现。"),
      },
    ],
  },
  {
    id: "huaxi",
    number: "02",
    stage: "engineering",
    title: bi("Specialty drug review agent", "医保特药审核智能体"),
    subtitle: bi("Huaxi Shuyi (华西数医) · AI engineering internship", "华西数医 · AI 工程实习"),
    status: bi("Fully delivered", "已完成全部交付"),
    experience: { role: bi("Huaxi Shuyi (华西数医) · AI engineering intern", "华西数医 · AI 工程实习") },
    showcase: { category: bi("Medical AI", "医疗 AI"), marker: "OCR / LLM / KNOWLEDGE BASE" },
    kind: "flow",
    tags: ["Browser Extension", "OCR", "LLM", "Knowledge Base"],
    description: bi(
      "I independently built an insurance review workbench combining a browser extension, OCR, an LLM and a knowledge base.",
      "我独立构建并交付了医保特药审核工作台，整合浏览器扩展、OCR、大模型和知识库，方便审核人员核对材料。",
    ),
    details: bi(
      "I independently delivered the specialty drug insurance review agent, integrating a browser extension, OCR, an LLM and a knowledge base. I also completed data de-identification and adapted the workbench to meet security requirements.",
      "独立开发医保特药审核工作台，集成浏览器扩展、OCR、LLM 与知识库，完成数据脱敏与安全适配，并交付全部功能。",
    ),
  },
  {
    id: "paseo",
    number: "03",
    stage: "engineering",
    title: bi("Paseo plugins", "Paseo 插件生态"),
    subtitle: bi("Multi-agent collaboration and developer workflows", "多智能体协作与开发者工作流"),
    status: bi("Open source", "开源"),
    showcase: { category: bi("Developer Tools", "开发者工具"), marker: "AGENTS / PROVIDERS / TOOLS" },
    kind: "tools",
    tags: ["Paseo", "Multi-Agent", "Developer Tools"],
    description: bi(
      "I build plugins that help developers coordinate multiple agents and switch model providers within Paseo.",
      "我为 Paseo 开发插件，方便开发者在同一工作流中协调多个智能体、切换模型服务商。",
    ),
    details: bi(
      "My Paseo plugins include paseo-agent-team for multi-agent collaboration and paseo-provider-switch for switching providers. I also contribute to CC Switch.",
      "我开发了用于多智能体协作的 paseo-agent-team 和用于切换模型服务商的 paseo-provider-switch，也参与了开源项目 CC Switch。",
    ),
    links: [
      { label: bi("paseo-agent-team", "paseo-agent-team"), href: "https://github.com/UESTC-Simon/paseo-agent-team", external: true },
      { label: bi("paseo-provider-switch", "paseo-provider-switch"), href: "https://github.com/UESTC-Simon/paseo-provider-switch", external: true },
      { label: bi("CC Switch", "CC Switch"), href: "https://github.com/farion1231/cc-switch", external: true },
    ],
  },
  {
    id: "nisb",
    number: "04",
    stage: "archived",
    title: bi("Tsinghua University · Ziyin Liu’s group", "清华大学 · 刘子寅课题组"),
    subtitle: bi("Neurite Instance Segmentation Benchmark (NISB)", "NISB Benchmark"),
    status: bi("Ended", "已结束"),
    experience: {
      period: "2026.10 – 2026.12",
      role: bi("Tsinghua University · Research intern in Ziyin Liu’s group", "清华大学刘子寅课题组 · 科研实习"),
    },
    kind: "network",
    tags: ["NISB", "NeuroWeave"],
    description: bi(
      "Neurite Instance Segmentation Benchmark (NISB) · 1st on the NISB public leaderboard (NeuroWeave, pending official verification).",
      "Neurite Instance Segmentation Benchmark (NISB) 公开榜单第一名（NeuroWeave，待官方最终复核）。",
    ),
    details: bi(
      "I reproduced the segmentation baseline, diagnosed split errors and compared inference-time graph bridging methods.",
      "完成分割基线复现、错误分裂诊断和推理时图桥接方案的对比实验。",
    ),
  },
  {
    id: "cad",
    number: "05",
    stage: "graduated",
    title: bi("DrawScore", "DrawScore"),
    subtitle: bi(
      "DrawScore · CAD Geometry Evaluation",
      "DrawScore · CAD 几何评估",
    ),
    status: drawScoreVenue,
    kind: "cad",
    tags: ["CAD", "DrawScore", "Three-View Projection", "Benchmarking"],
    description: bi(
      "As co-first author, I helped develop DrawScore, a metric that evaluates generated CAD models against engineering drawings. The preprint and code are public.",
      "作为共同第一作者，我参与提出了基于工程图的 CAD 生成模型评测指标 DrawScore，已公开预印本和代码。",
    ),
    details: bi(
      "DrawScore compares visible and hidden lines across three orthographic projections using a saturating curve penalty. We evaluated it as a reinforcement learning reward and a test-time verifier.",
      "将体积与表面类 CAD 指标统一到积分形式分析局部误差衰减问题，提出基于三视图可见线与隐藏线投影及饱和曲线惩罚的 DrawScore，并验证其作为强化学习奖励与推理时验证器的效果。",
    ),
    links: [
      {
        label: bi("Read paper details", "查看论文详情"),
        href: "/research#drawscore",
      },
      {
        label: bi("arXiv Preprint", "arXiv 预印本"),
        href: "https://arxiv.org/abs/2611.24681",
        external: true,
      },
      {
        label: bi("GitHub Code", "GitHub 代码"),
        href: "https://github.com/UESTC-Simon/DrawScore",
        external: true,
      },
    ],
  },
  {
    id: "loops",
    number: "C1",
    stage: "conjecture",
    title: bi("Thinking in loops", "循环中的计算"),
    subtitle: bi(
      "Looped Transformers · Open Conjecture",
      "共享参数的循环 Transformer · 研究猜想",
    ),
    status: bi("Open Conjecture · Not actively pursued", "研究猜想 · 暂未投入"),
    kind: "loops",
    tags: ["Transformers", "Parameter Sharing", "LoRA", "Conjecture"],
    description: bi(
      "A conceptual conjecture on whether parameter-shared looped Transformers can trade depth for iterative computation and working memory.",
      "一项开放性研究猜想：共享参数的循环 Transformer 能否通过迭代计算换取更强的表达与记忆能力。",
    ),
    details: bi(
      "The guiding question asks whether lightweight per-iteration LoRA perturbations or structured block-order schedules can break iterative symmetry in weight-tied layers without growing model parameters. Kept here purely as a recorded conjecture—no active experimental investment is currently underway, and no empirical claims are made.",
      "核心猜想围绕“在权重共享的循环层中引入轻量逐轮 LoRA 扰动或调整 block 顺序，能否在不扩大主干参数规模的前提下打破迭代对称性”展开。此处仅作为研究猜想记录，目前并未进行实际投入，亦不作任何方法有效性的断言。",
    ),
  },
];

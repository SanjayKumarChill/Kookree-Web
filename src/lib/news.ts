export type NewsItem = {
  date: string;
  source: string;
  title: string;
  titleZh: string;
  summary: string;
  summaryZh: string;
  href: string;
};

export const newsItems: NewsItem[] = [
  {
    date: "3 December 2026",
    source: "Kookree on LinkedIn",
    title: "Fourth IMDA Open Innovation Platform win",
    titleZh: "第四次获得 IMDA 开放创新平台挑战",
    summary:
      "Kookree announced a fourth IMDA Open Innovation Platform win for a child-protection challenge from Singapore’s Ministry of Social and Family Development. The post describes SENSECARE as an AI-powered, privacy-preserving early warning and response system, and says delivery is still ahead.",
    summaryZh:
      "Kookree 宣布第四次获得 IMDA 开放创新平台挑战，课题来自新加坡社会及家庭发展部的儿童保护需求。帖文将 SENSECARE 描述为注重隐私的人工智能预警与响应系统，并表示交付仍在后续。",
    href: "https://www.linkedin.com/posts/kelvinkok883_oip-openinnovationplatform-innovation-activity-7534102132107558912-SwwY",
  },
  {
    date: "6 May 2025",
    source: "Asian Defence Journal",
    title: "Interview with Kelvin Kok at IMDEX Asia 2025",
    titleZh: "亚洲防务期刊在 IMDEX Asia 2025 专访 Kelvin Kok",
    summary:
      "Asian Defence Journal interviewed Kelvin Kok, described as CEO of Kookree AI, on privacy, maritime video search, and edge, on-premise, and cloud deployment.",
    summaryZh:
      "《亚洲防务期刊》专访被该刊称为 Kookree AI 首席执行官的 Kelvin Kok，内容涉及隐私、海事视频搜索，以及边缘、本地和云端部署。",
    href: "https://adj.com.my/2025/05/06/kelvin-kok-ceo-kookree-ai/",
  },
  {
    date: "14 November 2024",
    source: "Lianhe Zaobao",
    title: "Kookree profile: video analysis and generative video",
    titleZh: "联合早报专访：视频分析与文字生成视频",
    summary:
      "Lianhe Zaobao reported that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub, and that the company won a third consecutive IMDA Open Innovation Platform challenge for aircraft-engine inspection.",
    summaryZh:
      "联合早报报道，Kookree 的视频分析方案已被新科工程和星和采用，并在飞机引擎检查课题上连续第三年赢得 IMDA 开放创新平台挑战。",
    href: "https://www.zaobao.com.sg/finance/singapore/story20241114-5329031",
  },
  {
    date: "2024",
    source: "A*STAR ARTC",
    title: "Startup Challenge 2024 winner for aircraft-engine inspection",
    titleZh: "A*STAR ARTC 2024 年初创挑战：飞机发动机检查优胜者",
    summary:
      "A*STAR’s Advanced Remanufacturing and Technology Centre lists Kookree Pte Ltd as the winner of the 2024 challenge statement on video-based defect detection for aircraft engine inspection for SAESL.",
    summaryZh:
      "新加坡科技研究局先进再制造与技术中心公布，Kookree Pte Ltd 是 2024 年面向 SAESL 飞机发动机检查的视频缺陷检测课题优胜者。",
    href: "https://www.a-star.edu.sg/artc/programmes_initiatives/artc-startup-challenge/startup-challenge-2024",
  },
  {
    date: "14 August 2024",
    source: "Nanyang Technological University",
    title: "Kookree at the NTU Innovation Port launch",
    titleZh: "南洋理工大学创新港启用活动中的 Kookree",
    summary:
      "NTU described Kookree as a two-time IMDA Open Innovation Platform winner and a Startup SG Tech grant recipient, and said SENSEMAKER had completed proof-of-concept trials with an airport and users in the defence sector.",
    summaryZh:
      "南洋理工大学称 Kookree 两次获得 IMDA 开放创新平台奖，并获得 Startup SG Tech 资助；同时表示 SENSEMAKER 已与一家机场及国防领域用户完成概念验证。",
    href: "https://www.ntu.edu.sg/docs/default-source/corporate-ntu/hub-news/ntu-singapore-launches-innovation-port-to-support-entrepreneurs-and-accelerate-commercialisation-of-technologiesore-has-launched-the-ntu-innovation-port-.pdf?sfvrsn=15d190a5_1",
  },
];

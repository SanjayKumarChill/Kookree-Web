export const organisationZh: Record<
  string,
  { name: string; shortName: string; sector: string; paragraph: string; capabilities: string[] }
> = {
  "st-engineering": {
    name: "新科工程 ST Engineering",
    shortName: "新科工程",
    sector: "科技与工程",
    paragraph: "联合早报在 2024 年 11 月 14 日报道，Kookree 的视频分析方案已被新科工程采用。",
    capabilities: [],
  },
  starhub: {
    name: "星和 StarHub",
    shortName: "星和 StarHub",
    sector: "电信",
    paragraph: "同一篇联合早报报道指出，Kookree 的视频分析方案已被星和采用。",
    capabilities: [],
  },
  "changi-airport": { name: "樟宜机场", shortName: "樟宜机场", sector: "航空", paragraph: "", capabilities: [] },
  dsta: { name: "国防科技局 DSTA", shortName: "国防科技局 DSTA", sector: "国防科技", paragraph: "", capabilities: [] },
  rsn: { name: "新加坡海军", shortName: "新加坡海军", sector: "国防与海事", paragraph: "", capabilities: [] },
  "a-star": { name: "新加坡科技研究局 A*STAR", shortName: "A*STAR", sector: "研究", paragraph: "", capabilities: [] },
  aetos: { name: "AETOS", shortName: "AETOS", sector: "安保服务", paragraph: "", capabilities: [] },
  nparks: { name: "国家公园局", shortName: "国家公园局", sector: "公园", paragraph: "", capabilities: [] },
  ncss: { name: "国家社会福利理事会 NCSS", shortName: "NCSS", sector: "社会服务", paragraph: "", capabilities: [] },
  scs: { name: "SCS", shortName: "SCS", sector: "机构", paragraph: "", capabilities: [] },
  bizlink: { name: "BizLink", shortName: "BizLink", sector: "机构", paragraph: "", capabilities: [] },
  mws: { name: "卫理福利服务", shortName: "卫理福利服务", sector: "社会服务", paragraph: "", capabilities: [] },
};

export const caseStudyZh: Record<string, { title: string; summary: string; bodyHtml: string; organisation: string }> = {
  "imda-open-innovation-platform": {
    title: "四次荣获 IMDA 开放创新平台奖",
    summary:
      "Kookree 已四次获得 IMDA 开放创新平台奖，公开记录包括 2023 年和 2024 年的奖项、因人工智能飞机发动机检查获得的连续第三次获奖，以及 2026 年 12 月因儿童保护课题获得的第四次获奖。",
    bodyHtml:
      "<p>Kookree 已四次获得 IMDA 开放创新平台奖。公开记录包括 2023 年和 2024 年的奖项、因人工智能飞机发动机检查获得的连续第三次获奖，以及 2026 年 12 月因儿童保护课题获得的第四次获奖。</p>",
    organisation: "IMDA",
  },
  "aircraft-engine-inspection": {
    title: "飞机发动机检查",
    summary:
      "联合早报报道，Kookree 连续第三次赢得 IMDA 开放创新平台挑战，课题是用人工智能摄像头检查飞机引擎故障和缺陷。A*STAR 公布 Kookree Pte Ltd 为 2024 年面向 SAESL 飞机发动机检查的视频缺陷检测课题优胜者。",
    bodyHtml:
      "<p>联合早报报道，Kookree 连续第三次赢得 IMDA 开放创新平台挑战，课题是用人工智能摄像头检查飞机引擎故障和缺陷。新加坡科技研究局先进再制造与技术中心公布，Kookree Pte Ltd 是 2024 年面向 SAESL 飞机发动机检查的视频缺陷检测课题优胜者。挑战获奖在此不会被写成已经完成的部署。</p>",
    organisation: "A*STAR ARTC / SAESL",
  },
  "sensecare-msf": {
    title: "面向社会及家庭发展部的 SENSECARE",
    summary:
      "2026 年 12 月 3 日，Kookree 宣布第四次获得 IMDA 开放创新平台挑战，课题来自社会及家庭发展部的儿童保护需求。公告将 SENSECARE 描述为注重隐私的人工智能预警与响应系统，并表示交付仍在后续。",
    bodyHtml:
      "<p>2026 年 12 月 3 日，Kookree 宣布第四次获得 IMDA 开放创新平台挑战，课题来自新加坡社会及家庭发展部的儿童保护需求。公告将 SENSECARE 描述为人工智能驱动、注重隐私的预警与响应系统，旨在识别潜在保护隐患并及时介入，而不依赖传统视频监控。公告同时表示，获奖只是一个里程碑，交付仍是后续责任。</p>",
    organisation: "社会及家庭发展部",
  },
  "enterprise-adoption": {
    title: "企业采用",
    summary: "联合早报在 2024 年 11 月报道，Kookree 的视频分析方案已被新科工程 ST Engineering 和星和 StarHub 采用。",
    bodyHtml:
      "<p>联合早报在 2024 年 11 月报道，Kookree 的视频分析方案已被新科工程 ST Engineering 和星和 StarHub 采用。南洋理工大学 2024 年创新港资料记录了与一座机场以及国防领域用户的概念验证试验。</p>",
    organisation: "新科工程 ST Engineering 与星和 StarHub",
  },
  "maritime-defence-dialogue": {
    title: "海事与国防对话",
    summary:
      "Asian Defence Journal 在 2025 年亚洲国际海事防务展期间采访 Kelvin Kok，并称其为 Kookree AI 首席执行官。访谈涉及隐私、海事态势感知、自然语言视频搜索，以及边缘、本地和云端部署。",
    bodyHtml:
      "<p>Asian Defence Journal 在 2025 年亚洲国际海事防务展期间采访 Kelvin Kok，并称其为 Kookree AI 首席执行官。访谈涉及隐私设计、海事态势感知、无代码视频分析、自然语言视频搜索，以及边缘、本地和云端部署。</p>",
    organisation: "亚洲国际海事防务展",
  },
};

export const jobZh: Record<
  string,
  { title: string; department: string; location: string; employmentType: string; descriptionHtml: string }
> = {};

export const teamZh: Record<string, { role: string; bio: string }> = {
  "Kelvin Kok": { role: "联合创始人", bio: "" },
  "Burhan Ul Tayyab": { role: "联合创始人", bio: "" },
  "Nicholas Chua": { role: "联合创始人", bio: "" },
  "Edward Goh": { role: "业务拓展", bio: "" },
};

export const postZh: Record<
  string,
  { title: string; dek: string; category: string; bodyHtml: string; seoTitle: string; seoDescription: string }
> = {};

export const metricsZh = [
  { value: "10×", label: "事件发现更快", note: "即使在仓库、航站楼或公共空间等复杂环境中，也能在数秒内定位事件。" },
  { value: "90%", label: "运营自动化", note: "通过智能告警和视频流自动事件标注，减少人工监看。" },
  { value: "−95%", label: "人工复核时间", note: "在大量录像中查找具体时刻，只需用日常语言输入要找的内容。" },
];

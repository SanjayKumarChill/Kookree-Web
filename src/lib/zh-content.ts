export const organisationZh: Record<
  string,
  { name: string; shortName: string; sector: string; paragraph: string; capabilities: string[] }
> = {
  "st-engineering": {
    name: "新科工程 ST Engineering",
    shortName: "新科工程",
    sector: "科技与工程",
    paragraph:
      "新科工程 ST Engineering 是新加坡的科技、国防与工程集团，业务涵盖航空、智慧城市、国防和公共安全系统。联合早报在 2024 年 11 月报道，Kookree 的视频分析方案已被新科工程采用。在这类环境中，Sensemaker 可接入现有摄像头和录像设备，让操作人员用日常语言搜索录像并触发告警，而无需更换已在服役的系统。",
    capabilities: ["自然语言搜索", "实时告警", "本地部署", "现有视频管理系统集成"],
  },
  starhub: {
    name: "星和 StarHub",
    shortName: "星和 StarHub",
    sector: "电信",
    paragraph:
      "星和 StarHub 是新加坡电信公司，为企业和个人提供连接服务，相关网络也承载运营视频和现场数据。同一篇 2024 年 11 月的联合早报报道指出，Kookree 的视频分析方案已被星和采用。在连接与企业服务环境中，Sensemaker 的作用是让已录制和实时视频可搜索、可行动，部署方式也可跟随客户自身的基础设施边界。",
    capabilities: ["自然语言搜索", "实时告警", "云端或混合部署", "运营监测"],
  },
  "changi-airport": {
    name: "樟宜机场",
    shortName: "樟宜机场",
    sector: "航空",
    paragraph:
      "樟宜机场是新加坡主要的国际机场，运营范围覆盖航站楼、停机坪、服务区和安检口。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。机场运营会在大量摄像头上持续产生视频；Sensemaker 正是为这种场景而设计，方便工作人员查找被描述的时刻、关注排队和限制区域，并在无需人工拖动数小时录像的情况下复核事件。",
    capabilities: ["自然语言搜索", "实时告警", "人流与排队监测", "隐私设计"],
  },
  dsta: {
    name: "国防科技局 DSTA",
    shortName: "国防科技局 DSTA",
    sector: "国防科技",
    paragraph:
      "国防科技局负责为新加坡的国防与安全需求开发和交付技术。DSTA 公开列于 kookree.ai 信任并使用 Kookree 的机构名单。国防项目通常要求严格控制视频处理地点和可搜索人员。Sensemaker 支持边缘和本地部署，使分析留在受控环境内，而不依赖公共云路径。",
    capabilities: ["本地部署", "边缘处理", "自然语言搜索", "隐私设计"],
  },
  rsn: {
    name: "新加坡海军",
    shortName: "新加坡海军",
    sector: "国防与海事",
    paragraph:
      "新加坡海军负责保卫新加坡水域和海上通道。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。标识资料同时包含带有格言 Yang Pertama dan Utama 的海军徽章和海军字标。海事现场会从岸基、舰船和设施摄像头产生长期视频档案，且连接往往有限。Sensemaker 可用作战语言搜索这些录像，并在舰船或基地无法依赖持续上行链路时运行。",
    capabilities: ["自然语言搜索", "边缘与本地部署", "实时告警", "海事监测"],
  },
  "a-star": {
    name: "新加坡科技研究局 A*STAR",
    shortName: "A*STAR",
    sector: "研究与创新",
    paragraph:
      "新加坡科技研究局 A*STAR 是新加坡主要的公共研究机构。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。Kookree 公开报道的飞机发动机检查获奖项目，通过 IMDA 开放创新平台与 A*STAR 先进再制造与技术中心合作，属于同一类应用研究场景：对复杂工业画面进行视觉复核，并由人员保持在环。Sensemaker 更广泛的视频理解工具，旨在让这些视觉记录更易搜索和汇报。",
    capabilities: ["视觉检查支持", "自然语言搜索", "本地部署", "人机协同复核"],
  },
  aetos: {
    name: "AETOS",
    shortName: "AETOS",
    sector: "安保服务",
    paragraph:
      "AETOS 是新加坡安保服务机构，提供守卫、辅助警察及相关防护作业。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。安保团队面对庞大的摄像头规模和少量预设告警。Sensemaker 针对这一控制室问题而设计：描述事件，取回带置信度的时间戳片段，并把日常语言告警发送到操作人员已在使用的渠道。",
    capabilities: ["实时告警", "自然语言搜索", "现有摄像头集成", "事件摘要"],
  },
  nparks: {
    name: "国家公园局",
    shortName: "国家公园局",
    sector: "公园与公共空间",
    paragraph:
      "国家公园局管理新加坡的公园、花园、自然保护区和贯穿城市的绿化。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。公园和访客场所同时存在公众出入、非工作时间风险和分布广泛的摄像头。Sensemaker 可帮助操作人员搜索被描述的场景、用日常语言设置告警，并跨设施复核事件，而不必把每一路摄像头当作单独的人工任务。",
    capabilities: ["自然语言搜索", "实时告警", "智慧设施监测", "隐私设计"],
  },
  ncss: {
    name: "国家社会福利理事会 NCSS",
    shortName: "NCSS",
    sector: "社会服务",
    paragraph:
      "国家社会福利理事会是新加坡社会服务领域的协调机构。NCSS 公开列于 kookree.ai 信任并使用 Kookree 的机构名单。社会服务环境需要更早察觉安全与护理事件，并严格限制谁能看到可识别的录像。Sensemaker 的隐私设计部署选项，包括本地处理和基于角色的访问，适用于尊严与运营控制同样重要的场所。",
    capabilities: ["隐私设计", "实时告警", "护理场所监测", "基于角色的访问"],
  },
  scs: {
    name: "SCS",
    shortName: "SCS",
    sector: "公开列出的机构",
    paragraph:
      "SCS 公开列于 kookree.ai 信任并使用 Kookree 的机构名单。此处使用的是该公开名单中的 SCS 标识。Kookree 未在本网站另行发布 SCS 的项目叙述。相关契合点与 Sensemaker 面向企业和机构摄像头规模的定位相同：用日常语言搜索录像，无需新的预设类别即可设置告警，并保留已有视频系统。",
    capabilities: ["自然语言搜索", "实时告警", "现有视频管理系统集成", "混合部署"],
  },
  bizlink: {
    name: "BizLink",
    shortName: "BizLink",
    sector: "残障就业",
    paragraph:
      "BizLink 是新加坡机构，其公开标识说明其工作是服务弱势社群并协助就业。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。培训中心、工场和社区场所仍依赖工作人员发现安全事件，并在事后还原经过。Sensemaker 旨在缩短这一过程：对描述出的风险发出日常语言告警，并在主管需要相关时刻时提供可搜索录像。",
    capabilities: ["工作场所安全监测", "实时告警", "自然语言搜索", "隐私设计"],
  },
  mws: {
    name: "卫理福利服务",
    shortName: "卫理福利服务",
    sector: "社会与乐龄护理",
    paragraph:
      "卫理福利服务在新加坡提供社会与社区护理，包括对年长者和家庭的支持。它公开列于 kookree.ai 信任并使用 Kookree 的机构名单。护理场所无法在每条走廊安排人员，同时也有责任限制住户录像被不必要地暴露。Sensemaker 可用日常语言支持跌倒和安全告警，并通过部署选择把敏感视频留在机构设定的边界之内。",
    capabilities: ["护理场所监测", "实时告警", "隐私设计", "自然语言搜索"],
  },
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
      "第三次 IMDA PIXEL / 开放创新平台获奖项目面向航空维修中的飞机发动机孔探检查，支持对裂纹、腐蚀、外来物和热损伤等缺陷进行人机协同复核。",
    bodyHtml:
      "<p>第三次 IMDA PIXEL / 开放创新平台获奖项目面向航空维修中的飞机发动机孔探检查。该工作支持对裂纹、腐蚀、外来物和热损伤等缺陷进行人机协同复核。A*STAR ARTC 公布 Kookree 为相关 2024 年初创挑战中 SAESL 课题的优胜者。</p>",
    organisation: "A*STAR ARTC / SAESL",
  },
  "sensecare-msf": {
    title: "面向社会及家庭发展部的 SENSECARE",
    summary:
      "Kookree 第四次 IMDA 开放创新平台获奖项目，针对新加坡社会及家庭发展部提出的儿童保护课题。SENSECARE 被描述为人工智能驱动、隐私保护的预警与响应系统。",
    bodyHtml:
      "<p>Kookree 第四次 IMDA 开放创新平台获奖项目，针对新加坡社会及家庭发展部提出的儿童保护课题。SENSECARE 被描述为人工智能驱动、隐私保护的预警与响应系统，旨在识别潜在保护隐患，而不依赖传统视频监控。</p>",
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
      "Asian Defence Journal 在 2025 年亚洲国际海事防务展期间采访首席执行官 Kelvin Kok，内容涉及隐私、海事态势感知、自然语言视频搜索，以及边缘或本地部署。",
    bodyHtml:
      "<p>Asian Defence Journal 在 2025 年亚洲国际海事防务展期间采访首席执行官 Kelvin Kok，内容涉及隐私、海事态势感知、自然语言视频搜索，以及边缘或本地部署。</p>",
    organisation: "亚洲国际海事防务展",
  },
  "operational-pilots": {
    title: "运营试点",
    summary: "Kookree 的公开资料描述了在安保、媒体、仓储、物流、机场和国防用户中的部署与试验。",
    bodyHtml:
      "<p>Kookree 的公开资料描述了在安保、媒体、仓储、物流、机场和国防用户中的部署与试验。超出这些公开表述的详细客户成效可在保密协议下提供。</p>",
    organisation: "公开资料",
  },
};

export const jobZh: Record<
  string,
  { title: string; department: string; location: string; employmentType: string; descriptionHtml: string }
> = {
  "applied-ai-computer-vision": {
    title: "应用人工智能与计算机视觉",
    department: "工程",
    location: "新加坡",
    employmentType: "全职",
    descriptionHtml: "<p>负责 Sensemaker 背后的模型、评估与部署工作。如果这与您的经验相符，欢迎来信介绍背景。</p>",
  },
  "platform-integration-engineering": {
    title: "平台与集成工程",
    department: "工程",
    location: "新加坡",
    employmentType: "全职",
    descriptionHtml: "<p>负责 Sensemaker 部署中的摄像头接入、本地交付和操作界面。</p>",
  },
  "enterprise-public-sector-engagement": {
    title: "企业与公共部门合作",
    department: "业务",
    location: "新加坡",
    employmentType: "全职",
    descriptionHtml: "<p>与安保、政府和行业团队合作规划试点项目。</p>",
  },
};

export const teamZh: Record<string, { role: string; bio: string }> = {
  "Kelvin Kok": {
    role: "首席执行官",
    bio: "负责 Kookree 的产品方向、合作伙伴关系，以及新加坡和区域内的公共部门合作。",
  },
  "Burhan Ul Tayyab": {
    role: "联合创始人",
    bio: "共同创立 Kookree，并参与塑造公司在视频理解方面的应用人工智能工作。",
  },
  "Nicholas Chua": {
    role: "联合创始人",
    bio: "联合创始人兼人工智能负责人，专注于 Sensemaker 背后的模型。",
  },
  "Edward Goh": {
    role: "业务拓展",
    bio: "与企业和机构团队合作规划试点、集成和运营落地。",
  },
};

export const postZh: Record<
  string,
  { title: string; dek: string; category: string; bodyHtml: string; seoTitle: string; seoDescription: string }
> = {
  "vision-language-models-for-video-intelligence": {
    title: "用于视频智能的视觉语言模型",
    dek: "视觉语言模型如何让操作人员用日常语言搜索和说明摄像头画面，而不必等待新的检测类别。",
    category: "技术",
    seoTitle: "用于视频智能的视觉语言模型",
    seoDescription: "视觉语言模型如何让操作人员用日常语言搜索和说明摄像头画面，而不必等待新的检测类别。",
    bodyHtml:
      "<h2>从标签到描述</h2><p>传统视频分析建立在封闭类别清单之上：人员、车辆、安全帽、入侵线。当运营问题稳定且已被编码时，这种方式有效。一旦主管需要查找事先无人标注的具体时刻，它就会失效。</p><p>视觉语言模型经过训练，能够把图像或视频画面中出现的内容与人们实际使用的语言对应起来。操作人员不必询问某个预设是否触发，而可以提出“限制闸口附近有人携带背包”，并获得按匹配置信度排序的时间戳片段。</p><h2>日常运营会发生什么变化</h2><p>搜索更接近文档检索。调查人员输入自己记得的内容。主管用一句话设置告警。复核人员收到简短事件摘要，而不必人工拖动时间轴。</p><p>实际好处并不是每一帧都被神奇理解，而是系统能够回应新问题，无需为每个新说法重新训练模型。预设规则仍适合狭窄、高频的检查。语言则覆盖真实事件中的长尾情况。</p><h2>Sensemaker 的位置</h2><p>Sensemaker 是 Kookree 用于智能视频理解的视觉语言平台。它旨在接入现有摄像头和视频系统，并在边缘、本地、云端或混合部署中支持搜索、日常语言告警、摘要和监测。</p><p>对不能错过任何一帧的团队来说，有用的检验很简单：非专业人员能否描述事件、找到它并采取行动，而不必等待工程师新增一个类别？</p>",
  },
  "on-prem-vs-cloud-video-ai": {
    title: "政府与国防场景中的本地部署与云端视频人工智能",
    dek: "部署选择是一项信任决定。数据驻留、连接条件和运营控制与模型质量同样重要。",
    category: "安全",
    seoTitle: "政府与国防场景中的本地部署与云端视频人工智能",
    seoDescription: "部署选择是一项信任决定。数据驻留、连接条件和运营控制与模型质量同样重要。",
    bodyHtml:
      "<h2>约束往往在网络，而不在模型</h2><p>政府、国防和医疗采购方很少只按准确率评估视频人工智能。他们会询问画面在何处处理、谁能访问档案，以及现场断网时系统是否仍能工作。</p><p>云端部署可以简化设备管理和跨站点搜索。当政策要求视频留在设施内，或船只、机库、偏远哨所无法依赖持续上行链路时，云端并不合适。</p><h2>边缘与本地部署让推理靠近摄像头</h2><p>边缘处理在摄像头或录像设备附近运行推理。本地部署把更广的档案和搜索索引留在机构环境内。混合方案只发送政策允许的事件、元数据或经批准的摘要。</p><p>Kookree 为边缘、本地、云端和混合使用设计了 Sensemaker，并为敏感环境提供隐私设计保障。合适的模式取决于现场，而不是单一偏好架构。</p><h2>试点前值得提出的问题</h2><p>推理之后原始画面存放在哪里？系统能否在隔离网络中运行？哪些角色可以搜索录像？更广网络不可用时告警如何送达？保留什么，保留多久？</p><p>可信的视频人工智能项目会在接入第一路摄像头之前回答这些问题。模型演示有用。部署边界才是让安全或合规负责人接受系统的关键。</p>",
  },
  "beyond-preset-cctv-analytics": {
    title: "超越预设闭路电视分析",
    dek: "预设检测器仍有位置。当您需要的事件从未出现在配置清单上时，它们已经不够。",
    category: "运营",
    seoTitle: "超越预设闭路电视分析",
    seoDescription: "预设检测器仍有位置。当您需要的事件从未出现在配置清单上时，它们已经不够。",
    bodyHtml:
      "<h2>封闭类别清单的隐性成本</h2><p>预设分析要求集成商事先决定哪些事件重要：越线、徘徊、未戴安全帽、遗留物品。每条规则都脆弱。新的制服、改变的摄像头角度，或从未被预想的事件，都会导致沉默或噪声。</p><p>与此同时，大多数录像仍由人工复核。事件发生后，有人拖动数小时视频，寻找同事用一句话就能描述的时刻。</p><h2>语言作为操作界面</h2><p>自然语言搜索和告警改变了界面。操作人员描述事件。系统返回带时间戳和置信度的片段，或在匹配场景出现时通知某个渠道。</p><p>这并不取消人工判断。它缩短了从描述需求到可用结果之间的延迟。调查往往卡在这段延迟里，控制室也容易错过事件最初几分钟。</p><h2>切实可行的迁移路径</h2><p>大多数现场应保留已有的摄像头、录像设备和视频管理系统。Sensemaker 可接入现有 NVR、XVR、RTSP、ONVIF 和视频管理系统，团队无需整套更换即可增加语言搜索和告警。</p><p>先从一个痛点流程开始：事后搜索、反复出现的安全检查，或目前靠目视盯守的排队。验证检索质量，再扩大摄像头能够回答的问题范围。</p>",
  },
  "privacy-by-design-video-ai": {
    title: "面向医疗与公共机构的隐私设计视频人工智能",
    dek: "保护和护理场所需要更早察觉风险，同时避免把每条走廊变成无人管理的档案。",
    category: "信任",
    seoTitle: "面向医疗与公共机构的隐私设计视频人工智能",
    seoDescription: "保护和护理场所需要更早察觉风险，同时避免把每条走廊变成无人管理的档案。",
    bodyHtml:
      "<h2>更早预警仍须尊重尊严</h2><p>医疗、乐龄护理和儿童保护环境需要及时察觉。它们也有责任限制谁能看到可识别录像以及原因。如果系统通过扩大原始视频访问来提高检测，就等于用一个问题换来另一个问题。</p><p>隐私设计从目的出发。只收集和处理用途所需的内容。政策要求时，让推理靠近源头。让指定角色访问搜索和告警，并保留访问审计记录。</p><h2>SENSECARE 与敏感公共用途</h2><p>Kookree 第四次 IMDA 开放创新平台获奖项目，针对新加坡社会及家庭发展部提出的儿童保护课题。由此形成的系统 SENSECARE 是人工智能驱动、隐私保护的预警与响应方法，旨在识别潜在保护隐患，而不依赖传统视频监控。</p><p>这项工作与视频已经存在、必须更有效搜索或监测的 Sensemaker 部署并行。共同要求是控制：机构需要决定分析什么、在何处处理，以及通知谁。</p><h2>对齐新加坡的运营预期</h2><p>在新加坡处理个人资料的机构需符合《个人资料保护法令》，包括目的限制、保护和问责。视频人工智能项目应把这些义务做成可执行的运营安排，而不只是合同条款。</p><p>对采购方而言，有用的材料包括部署图、数据流说明、角色定义、保留规则，以及明确说明哪些数据会离开现场。信任建立在这些具体内容之上。</p>",
  },
};

export const metricsZh = [
  { value: "10×", label: "事件发现更快", note: "可在复杂现场于数秒内定位事件。" },
  { value: "90%", label: "运营自动化", note: "通过告警和事件标注减少人工监看。" },
  { value: "−95%", label: "人工复核时间", note: "输入要查找的内容，即可找到具体时刻。" },
];

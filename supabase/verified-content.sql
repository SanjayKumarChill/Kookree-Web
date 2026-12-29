-- Bring an existing Kookree website database in line with publicly sourced content.
-- Safe to re-run. Does not delete rows. Does not touch enquiries or admins.
-- Requires supabase/migrations/202612270001_zh_fields.sql to have been applied first.
-- Sample blog posts, sample jobs, and the unsourced operational-pilots story are set to draft.
-- The unused booking link is cleared. Existing enquiries and admins are left unchanged.

update public.site_settings
set
  contact_email = 'enquiry@kookree.ai',
  phone = '+65 8833 3210',
  address = '01-70, 81 Ayer Rajah Crescent, Singapore 139967',
  address_zh = '01-70, 81 Ayer Rajah Crescent, 新加坡 139967',
  linkedin_url = 'https://www.linkedin.com/company/kookree-ai',
  booking_url = '',
  metrics = '[{"value":"10×","label":"Faster incident detection","note":"Pinpoints events within seconds, even in complex environments like warehouses, terminals, or public spaces."},{"value":"90%","label":"Operational automation","note":"Reduction in manual monitoring through intelligent alerting and autonomous event tagging across video streams."},{"value":"−95%","label":"Manual review time","note":"Finds specific moments in vast footage libraries. Type what you are looking for in plain language."}]'::jsonb,
  metrics_zh = '[{"value":"10×","label":"事件发现更快","note":"即使在仓库、航站楼或公共空间等复杂环境中，也能在数秒内定位事件。"},{"value":"90%","label":"运营自动化","note":"通过智能告警和视频流自动事件标注，减少人工监看。"},{"value":"−95%","label":"人工复核时间","note":"在大量录像中查找具体时刻，只需用日常语言输入要找的内容。"}]'::jsonb,
  updated_at = now()
where id = 1;

update public.organisations set
  name = 'ST Engineering', short_name = 'ST Engineering', sector = 'Technology and engineering',
  paragraph = 'Lianhe Zaobao reported on 14 November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering.',
  capabilities = '{}'::text[],
  name_zh = '新科工程 ST Engineering', short_name_zh = '新科工程', sector_zh = '科技与工程',
  paragraph_zh = '联合早报在 2024 年 11 月 14 日报道，Kookree 的视频分析方案已被新科工程采用。',
  capabilities_zh = '{}'::text[],
  published = true, updated_at = now()
where slug = 'st-engineering';

update public.organisations set
  name = 'StarHub', short_name = 'StarHub', sector = 'Telecommunications',
  paragraph = 'The same Lianhe Zaobao report said Kookree’s video analysis solution had been adopted by StarHub.',
  capabilities = '{}'::text[],
  name_zh = '星和 StarHub', short_name_zh = '星和 StarHub', sector_zh = '电信',
  paragraph_zh = '同一篇联合早报报道指出，Kookree 的视频分析方案已被星和采用。',
  capabilities_zh = '{}'::text[],
  published = true, updated_at = now()
where slug = 'starhub';

update public.organisations set
  paragraph = '', capabilities = '{}'::text[], paragraph_zh = '', capabilities_zh = '{}'::text[],
  name_zh = case slug
    when 'changi-airport' then '樟宜机场'
    when 'dsta' then '国防科技局 DSTA'
    when 'rsn' then '新加坡海军'
    when 'a-star' then '新加坡科技研究局 A*STAR'
    when 'aetos' then 'AETOS'
    when 'nparks' then '国家公园局'
    when 'ncss' then '国家社会福利理事会 NCSS'
    when 'scs' then 'SCS'
    when 'bizlink' then 'BizLink'
    when 'mws' then '卫理福利服务'
    else name_zh
  end,
  short_name_zh = case slug
    when 'changi-airport' then '樟宜机场'
    when 'dsta' then '国防科技局 DSTA'
    when 'rsn' then '新加坡海军'
    when 'a-star' then 'A*STAR'
    when 'aetos' then 'AETOS'
    when 'nparks' then '国家公园局'
    when 'ncss' then 'NCSS'
    when 'scs' then 'SCS'
    when 'bizlink' then 'BizLink'
    when 'mws' then '卫理福利服务'
    else short_name_zh
  end,
  sector = case slug
    when 'changi-airport' then 'Aviation'
    when 'dsta' then 'Defence technology'
    when 'rsn' then 'Defence and maritime'
    when 'a-star' then 'Research'
    when 'aetos' then 'Security services'
    when 'nparks' then 'Parks'
    when 'ncss' then 'Social service'
    when 'scs' then 'Organisation'
    when 'bizlink' then 'Organisation'
    when 'mws' then 'Social service'
    else sector
  end,
  sector_zh = case slug
    when 'changi-airport' then '航空'
    when 'dsta' then '国防科技'
    when 'rsn' then '国防与海事'
    when 'a-star' then '研究'
    when 'aetos' then '安保服务'
    when 'nparks' then '公园'
    when 'ncss' then '社会服务'
    when 'scs' then '机构'
    when 'bizlink' then '机构'
    when 'mws' then '社会服务'
    else sector_zh
  end,
  updated_at = now()
where slug in ('changi-airport','dsta','rsn','a-star','aetos','nparks','ncss','scs','bizlink','mws');

update public.team_members set role = 'Co-founder', bio = '', role_zh = '联合创始人', bio_zh = '', updated_at = now()
where name in ('Kelvin Kok', 'Burhan Ul Tayyab', 'Nicholas Chua');

update public.team_members set role = 'Business Development', bio = '', role_zh = '业务拓展', bio_zh = '', updated_at = now()
where name = 'Edward Goh';

update public.posts
set status = 'draft', updated_at = now()
where slug in (
  'vision-language-models-for-video-intelligence',
  'on-prem-vs-cloud-video-ai',
  'beyond-preset-cctv-analytics',
  'privacy-by-design-video-ai'
);

update public.jobs
set status = 'draft', updated_at = now()
where slug in (
  'applied-ai-computer-vision',
  'platform-integration-engineering',
  'enterprise-public-sector-engagement'
);

update public.case_studies set
  title = 'Four IMDA Open Innovation Platform wins',
  summary = 'Kookree has won the IMDA Open Innovation Platform four times, including public accounts of awards in 2023 and 2024, a third consecutive win for AI-powered aircraft-engine inspection, and a fourth win in December 2026 for a child-protection challenge.',
  body_html = '<p>Kookree has won the IMDA Open Innovation Platform four times. Public accounts include awards in 2023 and 2024, a third consecutive win for AI-powered aircraft-engine inspection, and a fourth win in December 2026 for a child-protection challenge.</p>',
  organisation = 'IMDA',
  title_zh = '四次荣获 IMDA 开放创新平台奖',
  summary_zh = 'Kookree 已四次获得 IMDA 开放创新平台奖，公开记录包括 2023 年和 2024 年的奖项、因人工智能飞机发动机检查获得的连续第三次获奖，以及 2026 年 12 月因儿童保护课题获得的第四次获奖。',
  body_html_zh = '<p>Kookree 已四次获得 IMDA 开放创新平台奖。公开记录包括 2023 年和 2024 年的奖项、因人工智能飞机发动机检查获得的连续第三次获奖，以及 2026 年 12 月因儿童保护课题获得的第四次获奖。</p>',
  organisation_zh = 'IMDA',
  status = 'published',
  updated_at = now()
where slug = 'imda-open-innovation-platform';

update public.case_studies set
  title = 'Aircraft-engine inspection',
  summary = 'Lianhe Zaobao reported that Kookree’s third consecutive IMDA Open Innovation Platform win was a challenge to inspect aircraft-engine faults and defects with AI cameras. A*STAR lists Kookree Pte Ltd as the 2024 winner for video-based defect detection for aircraft engine inspection for SAESL.',
  body_html = '<p>Lianhe Zaobao reported that Kookree’s third consecutive IMDA Open Innovation Platform win was a challenge to inspect aircraft-engine faults and defects with AI cameras. A*STAR’s Advanced Remanufacturing and Technology Centre lists Kookree Pte Ltd as the winner of the 2024 challenge statement on video-based defect detection for aircraft engine inspection for SAESL. A challenge win is not described here as a completed deployment.</p>',
  organisation = 'A*STAR ARTC / SAESL',
  title_zh = '飞机发动机检查',
  summary_zh = '联合早报报道，Kookree 连续第三次赢得 IMDA 开放创新平台挑战，课题是用人工智能摄像头检查飞机引擎故障和缺陷。A*STAR 公布 Kookree Pte Ltd 为 2024 年面向 SAESL 飞机发动机检查的视频缺陷检测课题优胜者。',
  body_html_zh = '<p>联合早报报道，Kookree 连续第三次赢得 IMDA 开放创新平台挑战，课题是用人工智能摄像头检查飞机引擎故障和缺陷。新加坡科技研究局先进再制造与技术中心公布，Kookree Pte Ltd 是 2024 年面向 SAESL 飞机发动机检查的视频缺陷检测课题优胜者。挑战获奖在此不会被写成已经完成的部署。</p>',
  organisation_zh = 'A*STAR ARTC / SAESL',
  status = 'published',
  updated_at = now()
where slug = 'aircraft-engine-inspection';

update public.case_studies set
  title = 'SENSECARE for MSF',
  summary = 'On 3 December 2026, Kookree announced a fourth IMDA Open Innovation Platform win for a child-protection challenge from the Ministry of Social and Family Development. The announcement describes SENSECARE as an AI-powered, privacy-preserving early warning and response system, and says delivery is still ahead.',
  body_html = '<p>On 3 December 2026, Kookree announced a fourth IMDA Open Innovation Platform win for a child-protection challenge from Singapore’s Ministry of Social and Family Development. The announcement describes SENSECARE as an AI-powered, privacy-preserving early warning and response system designed to identify potential safeguarding concerns and enable timely intervention without relying on conventional video surveillance. It also says winning is one milestone and delivery is still the responsibility ahead.</p>',
  organisation = 'Ministry of Social and Family Development',
  title_zh = '面向社会及家庭发展部的 SENSECARE',
  summary_zh = '2026 年 12 月 3 日，Kookree 宣布第四次获得 IMDA 开放创新平台挑战，课题来自社会及家庭发展部的儿童保护需求。公告将 SENSECARE 描述为注重隐私的人工智能预警与响应系统，并表示交付仍在后续。',
  body_html_zh = '<p>2026 年 12 月 3 日，Kookree 宣布第四次获得 IMDA 开放创新平台挑战，课题来自新加坡社会及家庭发展部的儿童保护需求。公告将 SENSECARE 描述为人工智能驱动、注重隐私的预警与响应系统，旨在识别潜在保护隐患并及时介入，而不依赖传统视频监控。公告同时表示，获奖只是一个里程碑，交付仍是后续责任。</p>',
  organisation_zh = '社会及家庭发展部',
  status = 'published',
  updated_at = now()
where slug = 'sensecare-msf';

update public.case_studies set
  title = 'Enterprise adoption',
  summary = 'Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub.',
  body_html = '<p>Lianhe Zaobao reported in November 2024 that Kookree’s video analysis solution had been adopted by ST Engineering and StarHub. NTU’s 2024 Innovation Port note recorded proof-of-concept trials with an airport and users in the defence sector.</p>',
  organisation = 'ST Engineering and StarHub',
  title_zh = '企业采用',
  summary_zh = '联合早报在 2024 年 11 月报道，Kookree 的视频分析方案已被新科工程 ST Engineering 和星和 StarHub 采用。',
  body_html_zh = '<p>联合早报在 2024 年 11 月报道，Kookree 的视频分析方案已被新科工程 ST Engineering 和星和 StarHub 采用。南洋理工大学 2024 年创新港资料记录了与一座机场以及国防领域用户的概念验证试验。</p>',
  organisation_zh = '新科工程 ST Engineering 与星和 StarHub',
  status = 'published',
  updated_at = now()
where slug = 'enterprise-adoption';

update public.case_studies set
  title = 'Maritime and defence dialogue',
  summary = 'Asian Defence Journal interviewed Kelvin Kok at IMDEX Asia 2025, describing him as CEO of Kookree AI, on privacy, maritime domain awareness, natural-language video search, and edge, on-premise, and cloud deployment.',
  body_html = '<p>Asian Defence Journal interviewed Kelvin Kok at IMDEX Asia 2025, describing him as CEO of Kookree AI. The interview covers privacy-by-design, maritime domain awareness, no-code video analytics, natural-language video search, and edge, on-premise, and cloud deployment.</p>',
  organisation = 'IMDEX Asia',
  title_zh = '海事与国防对话',
  summary_zh = 'Asian Defence Journal 在 2025 年亚洲国际海事防务展期间采访 Kelvin Kok，并称其为 Kookree AI 首席执行官。访谈涉及隐私、海事态势感知、自然语言视频搜索，以及边缘、本地和云端部署。',
  body_html_zh = '<p>Asian Defence Journal 在 2025 年亚洲国际海事防务展期间采访 Kelvin Kok，并称其为 Kookree AI 首席执行官。访谈涉及隐私设计、海事态势感知、无代码视频分析、自然语言视频搜索，以及边缘、本地和云端部署。</p>',
  organisation_zh = '亚洲国际海事防务展',
  status = 'published',
  updated_at = now()
where slug = 'maritime-defence-dialogue';

update public.case_studies set
  title = 'Operational pilots',
  summary = 'This sample story is unpublished because it included statements that are not fully supported by a public source.',
  body_html = '<p>This sample story is unpublished.</p>',
  status = 'draft',
  updated_at = now()
where slug = 'operational-pilots';

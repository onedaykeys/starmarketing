export type ServiceCategory =
  | 'strategy'
  | 'content'
  | 'growth'
  | 'systems'
  | 'intelligence'

export type Service = {
  id: string
  number: string
  name: string
  short: string
  summary: string
  overview: string[]
  audience: string[]
  includes: string[]
  process: { title: string; text: string }[]
  deliverables: string[]
  outcomes: string[]
  timeline: string
  engagement: string
  price: number
  unit: 'project' | 'month'
  category: ServiceCategory
}

export const categoryLabels: Record<ServiceCategory, string> = {
  strategy: 'Strategy',
  content: 'Content',
  growth: 'Growth',
  systems: 'Systems',
  intelligence: 'Intelligence',
}

export const services: Service[] = [
  {
    id: 'ai-marketing-strategy',
    number: '01',
    name: 'AI Marketing Strategy',
    short: 'A clear plan for where AI belongs in your marketing — and where it does not.',
    summary:
      'We map your funnel, tools, data, and team capacity, then design an AI operating model that improves speed and quality without diluting the brand.',
    overview: [
      'Most companies do not need more AI tools. They need a decision about which jobs AI should take, which jobs people should keep, and how success will be judged. Star Marketing starts there.',
      'Marta Beňáková leads a structured discovery: commercial goals, customer journey, current stack, content volume, and the constraints that actually matter — brand voice, legal review, language markets, and budget. From that, we write a practical AI marketing strategy your team can execute.',
      'The result is a sequenced roadmap: quick wins in the first 30 days, systems to build over a quarter, and the governance rules that keep generated work on-brand and accountable.',
    ],
    audience: [
      'Founders and marketing leads who want AI without a scattered tool pile',
      'Brands preparing a content, SEO, or paid-media rebuild',
      'Teams that have already tested ChatGPT and need a real operating model',
    ],
    includes: [
      'Stakeholder interviews and current-state audit of channels, tools, and workflows',
      'Opportunity map: where AI saves time, where it improves quality, where it creates risk',
      'Use-case prioritisation scored by impact, effort, data readiness, and brand risk',
      'Recommended stack and vendor shortlist, including what not to buy',
      '90-day implementation roadmap with owners, milestones, and success metrics',
      'AI usage policy covering voice, review, disclosure, and data handling',
    ],
    process: [
      {
        title: 'Listen',
        text: 'We review your offer, customers, channels, and the work your team repeats every week.',
      },
      {
        title: 'Diagnose',
        text: 'We separate high-value AI opportunities from novelty, and flag anything that would weaken trust.',
      },
      {
        title: 'Design',
        text: 'We write the strategy, stack, workflow, and measurement plan in language operators can use.',
      },
      {
        title: 'Hand over',
        text: 'We walk your team through the roadmap and stay available for the first implementation sprint.',
      },
    ],
    deliverables: [
      'AI marketing strategy document',
      'Use-case priority matrix',
      'Recommended tool architecture',
      '90-day roadmap and KPI sheet',
      'Brand-safe AI usage guidelines',
    ],
    outcomes: [
      'A shared definition of what AI is for in your marketing',
      'Fewer unused subscriptions and clearer ownership',
      'A sequence your team can start without waiting for a full transformation',
    ],
    timeline: '2–3 weeks',
    engagement: 'Strategy project',
    price: 2400,
    unit: 'project',
    category: 'strategy',
  },
  {
    id: 'generative-brand-content',
    number: '02',
    name: 'Generative Brand Content',
    short: 'On-brand copy, campaigns, and editorial systems produced with AI — edited by people.',
    summary:
      'We build a content engine that uses generative models for speed, then applies editorial judgement so every piece still sounds like your company.',
    overview: [
      'Generative content fails when it is treated as a finished product. Star Marketing treats it as a production method: research, first draft, brand edit, fact check, and publish.',
      'We train the system on your positioning, offers, proof points, and forbidden claims. Then we produce the formats you actually ship — website pages, campaign narratives, social series, newsletters, sales one-pagers, and founder posts.',
      'Volume increases. Voice stays intact. Every asset still has a human owner before it goes live.',
    ],
    audience: [
      'Brands that need more content than the in-house team can write',
      'Companies launching in several markets or product lines',
      'Marketing teams who want AI drafts without generic, interchangeable copy',
    ],
    includes: [
      'Brand voice model: tone, vocabulary, proof, claims, and examples of good and bad output',
      'Prompt and brief library for recurring formats',
      'Editorial workflow with review, fact-check, and approval steps',
      'Monthly or campaign content production across agreed channels',
      'Content calendar tied to commercial priorities, not posting for its own sake',
      'Quality review so generated text is specific, accurate, and usable',
    ],
    process: [
      {
        title: 'Capture the voice',
        text: 'We extract how you speak from existing materials, sales calls, and founder language.',
      },
      {
        title: 'Build the engine',
        text: 'We set briefs, prompts, and review rules so drafts arrive closer to finished work.',
      },
      {
        title: 'Produce',
        text: 'We generate, edit, and package content against the calendar and campaign goals.',
      },
      {
        title: 'Refine',
        text: 'We feed performance and editor notes back into the system so quality compounds.',
      },
    ],
    deliverables: [
      'Brand voice and AI writing kit',
      'Format-specific brief templates',
      'Published content for the agreed period',
      'Editorial checklist and approval flow',
      'Monthly content performance notes',
    ],
    outcomes: [
      'A reliable content cadence without hiring a large writing team',
      'Copy that remains recognisably yours',
      'Less time lost rewriting generic AI drafts',
    ],
    timeline: 'Setup in 2 weeks, then ongoing',
    engagement: 'Setup + monthly production',
    price: 1800,
    unit: 'month',
    category: 'content',
  },
  {
    id: 'ai-seo-aeo',
    number: '03',
    name: 'AI SEO & Answer Engine Optimisation',
    short: 'Search visibility for Google, AI Overviews, ChatGPT, and other answer engines.',
    summary:
      'We structure your site, content, and entity signals so people and AI systems can find, understand, and cite your brand.',
    overview: [
      'Search is no longer only ten blue links. Buyers ask ChatGPT, Gemini, Perplexity, and Google’s AI Overviews, then decide who sounds credible. Star Marketing builds for both classic SEO and answer-engine visibility.',
      'We audit technical health, topical coverage, internal linking, and the clarity of your offer. Then we create content that answers real questions with evidence, structure, and a point of view — the material AI systems prefer to quote.',
      'AI helps with research, clustering, and first drafts. Strategy, on-page judgement, and publication standards stay human.',
    ],
    audience: [
      'Companies whose organic traffic has stalled or become unpredictable',
      'Brands that want to appear when buyers ask AI tools for recommendations',
      'Teams with a content library that is large but poorly structured',
    ],
    includes: [
      'Technical SEO audit: crawl, indexation, speed, schema, and site architecture',
      'Keyword and question research across Google and AI answer behaviour',
      'Topical map and content gap analysis against competitors',
      'On-page rewrites for priority pages, including titles, structure, and FAQs',
      'Answer-engine content: concise explanations, comparisons, and cited proof',
      'Internal linking, schema recommendations, and a monthly search report',
    ],
    process: [
      {
        title: 'Audit',
        text: 'We inspect technical foundations, current rankings, and how AI tools currently describe you.',
      },
      {
        title: 'Map demand',
        text: 'We cluster the questions buyers actually ask, from early research to vendor comparison.',
      },
      {
        title: 'Rebuild pages',
        text: 'We improve priority URLs and publish new assets that deserve to rank and be cited.',
      },
      {
        title: 'Measure',
        text: 'We track rankings, citations, assisted conversions, and the queries that still go unanswered.',
      },
    ],
    deliverables: [
      'SEO and AEO audit',
      'Topical map and 90-day content plan',
      'Rewritten priority pages',
      'New search-led articles or landing pages',
      'Monthly visibility report',
    ],
    outcomes: [
      'Clearer pages that search engines and AI systems can parse',
      'A content plan built around buyer questions, not vanity keywords',
      'A measurement view that includes both Google and answer engines',
    ],
    timeline: 'Audit in 2 weeks, then monthly growth',
    engagement: 'Audit + monthly retainer',
    price: 2200,
    unit: 'month',
    category: 'growth',
  },
  {
    id: 'conversational-ai',
    number: '04',
    name: 'Conversational AI Assistants',
    short: 'Website, WhatsApp, and support assistants that answer accurately and hand over cleanly.',
    summary:
      'We design branded AI assistants trained on your offer, policies, and FAQs — useful for visitors, safe for the business, and connected to a human when needed.',
    overview: [
      'A chatbot that invents prices or policies damages trust faster than having no chatbot at all. Star Marketing builds assistants with a narrow job, a trusted knowledge base, and a clear path to a person.',
      'We define the conversations that matter: product questions, qualification, booking, order status, and after-sales support. Then we write the knowledge, tone, fallback rules, and escalation paths.',
      'The assistant should feel like a well-briefed member of your team. It should not pretend to be one when a human is required.',
    ],
    audience: [
      'Service businesses with repetitive pre-sales questions',
      'E-commerce and SaaS teams that want faster first response',
      'Companies that tried a generic chatbot and saw poor or risky answers',
    ],
    includes: [
      'Conversation design: intents, journeys, tone, and disallowed topics',
      'Knowledge base built from approved pages, FAQs, policies, and product data',
      'Assistant setup on website chat and, where relevant, WhatsApp or Messenger',
      'Lead capture, qualification questions, and CRM or inbox handover',
      'Human escalation rules, after-hours behaviour, and transcript review',
      'Launch testing with edge cases, hostile prompts, and incomplete questions',
    ],
    process: [
      {
        title: 'Scope the job',
        text: 'We decide what the assistant may answer, what it must refuse, and when it must escalate.',
      },
      {
        title: 'Build the knowledge',
        text: 'We turn approved source material into a controlled knowledge base, not an open web scrape.',
      },
      {
        title: 'Train and test',
        text: 'We run real customer questions, including messy ones, until answers stay accurate.',
      },
      {
        title: 'Launch and review',
        text: 'We monitor transcripts, close knowledge gaps, and improve conversion paths.',
      },
    ],
    deliverables: [
      'Conversation map and assistant brief',
      'Approved knowledge base',
      'Live assistant on the agreed channels',
      'Escalation and lead-routing setup',
      'Launch report and 30-day tuning notes',
    ],
    outcomes: [
      'Faster answers for routine questions',
      'Cleaner handover to sales or support',
      'Lower risk of invented claims reaching customers',
    ],
    timeline: '3–5 weeks',
    engagement: 'Build project + optional care plan',
    price: 3500,
    unit: 'project',
    category: 'systems',
  },
  {
    id: 'ai-paid-media',
    number: '05',
    name: 'AI-Powered Paid Media',
    short: 'Campaigns that use machine learning for bidding and creative testing — with human control of the offer.',
    summary:
      'We plan, launch, and optimise Meta, Google, and LinkedIn campaigns using platform AI, structured experiments, and creative that still has a point of view.',
    overview: [
      'Ad platforms already run on machine learning. The advantage now is how well you feed them: clean conversion data, sharp offers, enough creative variation, and the discipline to cut what does not work.',
      'Star Marketing builds paid media systems around that reality. We set tracking, audiences, and campaign structure, then use AI for bidding, asset variation, and pattern spotting. Budget decisions stay with people who understand the business.',
      'You receive a weekly operating rhythm: what spent, what converted, what we changed, and what we will test next.',
    ],
    audience: [
      'Brands spending on Meta, Google, or LinkedIn without a clear testing system',
      'Companies launching a new offer who need paid acquisition quickly',
      'Teams whose creative fatigue is raising costs',
    ],
    includes: [
      'Account and tracking audit, including conversion events and consent setup',
      'Offer, audience, and campaign architecture',
      'AI-assisted creative variations: headlines, primary text, hooks, and visual directions',
      'Launch of search, social, or remarketing campaigns as agreed',
      'Weekly optimisation: budget, bids, search terms, placements, and creative rotation',
      'Reporting on spend, CPA, ROAS, pipeline quality, and next tests',
    ],
    process: [
      {
        title: 'Fix the signal',
        text: 'We make sure platforms receive reliable conversion data before we scale spend.',
      },
      {
        title: 'Build the system',
        text: 'We structure campaigns, audiences, and creative tests around one commercial goal.',
      },
      {
        title: 'Learn in public',
        text: 'We launch, read the first results quickly, and keep only what earns its cost.',
      },
      {
        title: 'Compound',
        text: 'Winning messages move into landing pages, email, and the next creative round.',
      },
    ],
    deliverables: [
      'Paid media plan and tracking checklist',
      'Live campaigns and creative set',
      'Weekly optimisation log',
      'Monthly performance report',
      'Recommendations for landing pages and offers',
    ],
    outcomes: [
      'Spend directed by conversion quality, not vanity clicks',
      'A creative testing loop that keeps ads from going stale',
      'Clear reporting a founder or finance lead can read',
    ],
    timeline: 'Launch in 2 weeks, then monthly management',
    engagement: 'Setup + monthly management',
    price: 1600,
    unit: 'month',
    category: 'growth',
  },
  {
    id: 'marketing-automation',
    number: '06',
    name: 'Intelligent Marketing Automation',
    short: 'Lead nurture, lifecycle email, and internal workflows that run with AI assistance.',
    summary:
      'We design automated journeys that respond to behaviour, draft the next message with AI, and keep a person in control of offers, timing, and exceptions.',
    overview: [
      'Automation should feel timely, not mechanical. We map the moments that matter — first enquiry, abandoned intent, onboarding, renewal, win-back — and build flows that react to what a person actually did.',
      'AI helps classify leads, summarise conversations, personalise copy, and suggest the next best action. Rules, consent, and commercial judgement remain explicit.',
      'We work with the CRM and email tools you already use wherever possible, then add only the automation layer that earns its place.',
    ],
    audience: [
      'Teams losing leads because follow-up is slow or inconsistent',
      'Businesses with a CRM full of contacts and no lifecycle programme',
      'Companies that want AI in operations without a fragile stack of zaps',
    ],
    includes: [
      'Lifecycle map from first touch to repeat purchase or renewal',
      'CRM hygiene: fields, stages, scoring, and ownership',
      'Email and message flows with AI-assisted personalisation',
      'Internal automations: lead alerts, meeting notes, task creation, and routing',
      'Consent, unsubscribe, and frequency rules',
      'Dashboard of flow performance and drop-off points',
    ],
    process: [
      {
        title: 'Map the journey',
        text: 'We document how a lead currently moves, and where attention is lost.',
      },
      {
        title: 'Design the flows',
        text: 'We write triggers, messages, waits, and exits before anything is built.',
      },
      {
        title: 'Implement',
        text: 'We configure the CRM, email platform, and AI steps, then test every branch.',
      },
      {
        title: 'Tune',
        text: 'We watch conversion, replies, and unsubscribes, then tighten the journeys.',
      },
    ],
    deliverables: [
      'Lifecycle and automation map',
      'Built flows in your CRM or email tool',
      'Message library with AI personalisation rules',
      'Lead scoring and routing logic',
      'Performance dashboard and handover notes',
    ],
    outcomes: [
      'Faster, more consistent follow-up',
      'Less manual copying between tools',
      'Nurture that responds to behaviour instead of a fixed calendar',
    ],
    timeline: '3–6 weeks',
    engagement: 'Implementation project',
    price: 2800,
    unit: 'project',
    category: 'systems',
  },
  {
    id: 'predictive-analytics',
    number: '07',
    name: 'Predictive Analytics & Forecasting',
    short: 'Dashboards and models that show what is likely to happen next — and what to do about it.',
    summary:
      'We connect campaign, CRM, and sales data, then build reporting and forecasts that help you allocate budget before the month is already lost.',
    overview: [
      'Most marketing reports describe last month. Star Marketing builds a view of the present and a careful forecast of the near future: pipeline, demand, churn risk, and channel contribution.',
      'We start with data quality. If tracking is incomplete, a model will only decorate the confusion. Once the numbers can be trusted, we add dashboards, cohort views, and predictive signals your team can act on.',
      'AI is used to find patterns and draft commentary. Decisions about budget and targets stay with you.',
    ],
    audience: [
      'Marketing and commercial leads who cannot see which activity creates revenue',
      'Companies scaling spend and needing a forecast, not only a recap',
      'Teams with data spread across ads, analytics, CRM, and spreadsheets',
    ],
    includes: [
      'Measurement audit: events, UTMs, CRM stages, and revenue matching',
      'Source-of-truth dashboard for acquisition, conversion, and pipeline',
      'Cohort and funnel analysis by channel, campaign, and segment',
      'Forecast models for leads, revenue, or retention, with stated assumptions',
      'Anomaly alerts when cost, conversion, or volume moves outside range',
      'Monthly readout with recommended actions, not only charts',
    ],
    process: [
      {
        title: 'Trust the data',
        text: 'We repair tracking and definitions so every report uses the same numbers.',
      },
      {
        title: 'Build the view',
        text: 'We design dashboards around decisions: where to spend, what to fix, what to stop.',
      },
      {
        title: 'Add foresight',
        text: 'We introduce forecasts and risk signals with clear confidence limits.',
      },
      {
        title: 'Operate',
        text: 'We review the numbers with you each month and adjust the model as the business changes.',
      },
    ],
    deliverables: [
      'Tracking and attribution plan',
      'Live marketing dashboard',
      'Forecast model and assumption notes',
      'Alert rules for key metrics',
      'Monthly insight report',
    ],
    outcomes: [
      'One set of numbers the team can defend',
      'Earlier warning when a channel or funnel stage weakens',
      'Budget conversations based on expected return, not habit',
    ],
    timeline: '4 weeks to first dashboard, then monthly',
    engagement: 'Setup + monthly analysis',
    price: 1900,
    unit: 'month',
    category: 'intelligence',
  },
  {
    id: 'personalization-engines',
    number: '08',
    name: 'Real-Time Personalisation',
    short: 'Website, email, and offer experiences that adapt to who the visitor is and what they need.',
    summary:
      'We design personalisation rules and AI recommendations so returning visitors, segments, and accounts see the most relevant proof, product, or next step.',
    overview: [
      'Personalisation is useful when it reduces effort for the customer. It is noise when every visitor is chased with the same “recommended for you” block.',
      'Star Marketing defines the segments that matter — industry, intent, lifecycle stage, location, or account — and the experiences that should change: headline, proof, product set, CTA, or follow-up.',
      'We start with a few high-value variations, measure them properly, and only then expand. AI can recommend and assemble; the commercial logic is designed first.',
    ],
    audience: [
      'Sites with mixed audiences who currently see one generic journey',
      'E-commerce and SaaS brands with enough traffic to test variations',
      'B2B teams who want account-aware pages and follow-up',
    ],
    includes: [
      'Segment and intent model based on available first-party data',
      'Personalisation map for website, email, and paid landing pages',
      'Dynamic content rules, recommendation logic, and fallback experiences',
      'Copy and creative variants for each priority segment',
      'Experiment design with success metrics and sample-size guidance',
      'Privacy-conscious implementation notes for consent and data use',
    ],
    process: [
      {
        title: 'Choose the moments',
        text: 'We pick the pages and messages where relevance will change conversion.',
      },
      {
        title: 'Define segments',
        text: 'We use data you can actually collect, not imaginary personas.',
      },
      {
        title: 'Build variants',
        text: 'We create the content, rules, and default experience for unknown visitors.',
      },
      {
        title: 'Prove it',
        text: 'We test against the generic journey and keep only lifts that hold.',
      },
    ],
    deliverables: [
      'Personalisation strategy and segment definitions',
      'Variant copy and content blocks',
      'Implemented rules on the agreed platform',
      'Experiment plan and results readout',
      'Playbook for adding future segments',
    ],
    outcomes: [
      'More relevant first screens for priority audiences',
      'A controlled test programme instead of random page edits',
      'Personalisation that respects consent and default experience',
    ],
    timeline: '4–6 weeks',
    engagement: 'Project, with optional optimisation retainer',
    price: 3200,
    unit: 'project',
    category: 'growth',
  },
  {
    id: 'ai-creative-production',
    number: '09',
    name: 'AI Creative Production',
    short: 'Campaign visuals, short-form video, and voice assets produced faster, with art direction intact.',
    summary:
      'We use generative image, video, and voice tools inside a directed creative process — so production speeds up without looking like stock AI.',
    overview: [
      'AI can produce a hundred images in an hour. Most of them are unusable. Star Marketing puts art direction first: concept, composition, brand codes, and the feeling the campaign should leave behind.',
      'We then use generative tools to explore variations, localise assets, extend formats, and prototype motion. Final selects are retouched, typeset, and approved like any other campaign.',
      'The service covers stills, social cuts, simple motion, product scenes, and voiceovers where synthetic voice is appropriate and disclosed.',
    ],
    audience: [
      'Brands that need more campaign assets than a traditional shoot calendar allows',
      'Teams localising creative across markets and formats',
      'Companies that want AI visuals without a generic, plastic look',
    ],
    includes: [
      'Creative direction: concept, references, colour, type, and do-not-use rules',
      'Generative exploration of stills, scenes, and campaign worlds',
      'Format adaptation for paid social, stories, display, and landing pages',
      'Short-form video concepts, storyboards, and AI-assisted motion cuts',
      'Voiceover or avatar options only where they fit the brand and legal context',
      'Retouch, typography, and export of final production files',
    ],
    process: [
      {
        title: 'Direct',
        text: 'We lock the idea and visual rules before any model is asked to generate.',
      },
      {
        title: 'Explore',
        text: 'We produce a wide set of directions, then narrow with a human edit.',
      },
      {
        title: 'Finish',
        text: 'Selected frames are retouched, typeset, and adapted to each placement.',
      },
      {
        title: 'Deliver',
        text: 'You receive organised files, usage notes, and a record of how assets were made.',
      },
    ],
    deliverables: [
      'Creative concept and art-direction board',
      'Approved master visuals',
      'Channel-ready adaptations',
      'Optional short-form video cuts',
      'Asset library and usage notes',
    ],
    outcomes: [
      'More campaign variations without a full reshoot for every test',
      'Visuals that still look directed, not randomly generated',
      'A faster path from idea to live creative',
    ],
    timeline: '2–4 weeks per campaign',
    engagement: 'Campaign project',
    price: 2600,
    unit: 'project',
    category: 'content',
  },
  {
    id: 'customer-intelligence',
    number: '10',
    name: 'Customer Intelligence & CRM AI',
    short: 'Turn conversations, reviews, and CRM history into a clearer picture of what customers want.',
    summary:
      'We use AI to read sales calls, support threads, reviews, and CRM notes, then translate those patterns into messaging, offers, and product priorities.',
    overview: [
      'Your customers are already telling you what to market. The problem is volume: calls, tickets, reviews, and emails sit unread as a system. Star Marketing turns that language into structured insight.',
      'We collect the sources you approve, remove sensitive data where required, and use AI to cluster objections, desired outcomes, competitor mentions, and phrases customers actually use.',
      'The output is practical: message maps, FAQ priorities, sales enablement notes, and campaign angles grounded in real conversations.',
    ],
    audience: [
      'Teams with rich customer conversations and little time to analyse them',
      'Brands rewriting messaging and wanting evidence, not internal opinion',
      'Sales and marketing leads who need a shared view of objections and demand',
    ],
    includes: [
      'Source audit: CRM, call recordings, support, reviews, surveys, and win/loss notes',
      'Privacy and access rules for what may be processed',
      'AI-assisted coding of themes, objections, jobs-to-be-done, and language patterns',
      'Segment differences: what new buyers ask versus loyal customers',
      'Messaging recommendations and proof gaps',
      'Quarterly refresh so insight stays current',
    ],
    process: [
      {
        title: 'Gather',
        text: 'We collect approved sources and agree what must be anonymised or excluded.',
      },
      {
        title: 'Listen at scale',
        text: 'AI clusters the material; we review the clusters against original quotes.',
      },
      {
        title: 'Interpret',
        text: 'We separate signal from noise and connect findings to commercial decisions.',
      },
      {
        title: 'Apply',
        text: 'Insights move into copy, FAQs, sales scripts, and the next campaign brief.',
      },
    ],
    deliverables: [
      'Customer language and objection report',
      'Quote library organised by theme',
      'Messaging and FAQ recommendations',
      'Sales and support insight brief',
      'Optional quarterly refresh',
    ],
    outcomes: [
      'Copy and offers grounded in customer language',
      'Fewer internal debates based on anecdote',
      'A reusable insight base for campaigns and product marketing',
    ],
    timeline: '3 weeks, then optional quarterly refresh',
    engagement: 'Research project',
    price: 1700,
    unit: 'project',
    category: 'intelligence',
  },
  {
    id: 'multilingual-localization',
    number: '11',
    name: 'Multilingual AI Localisation',
    short: 'Campaigns and websites adapted across languages with AI speed and native-level review.',
    summary:
      'We localise marketing into the languages your customers actually use — including Slovak, Czech, English, and other European markets — with cultural review, not raw machine translation.',
    overview: [
      'Translation is not localisation. A campaign that works in English can sound cold, exaggerated, or simply wrong in another language. Star Marketing uses AI to accelerate first-pass localisation, then reviews meaning, tone, claims, and cultural fit.',
      'Marta Beňáková’s European base is an advantage for brands selling across Central Europe and wider EU markets. We adapt landing pages, ads, email, product copy, and support content so each market sounds native.',
      'Glossaries, brand terms, and legal phrases stay consistent. Local search behaviour is considered, not only word-for-word transfer.',
    ],
    audience: [
      'Brands entering or expanding in European language markets',
      'Companies with an English site that needs Slovak, Czech, German, or other versions',
      'Teams using machine translation and seeing weak conversion or off-brand tone',
    ],
    includes: [
      'Market and language scope, including priority pages and campaigns',
      'Glossary of brand terms, product names, and claims that must stay consistent',
      'AI-assisted first-pass localisation with human linguistic review',
      'Adaptation of headlines, CTAs, examples, and cultural references',
      'Local SEO considerations for titles, queries, and on-page language',
      'QA pass for layout, length, forms, and legal lines',
    ],
    process: [
      {
        title: 'Scope markets',
        text: 'We decide which languages and assets matter first, and what “done” means in each.',
      },
      {
        title: 'Lock language rules',
        text: 'We build the glossary and tone notes before volume production starts.',
      },
      {
        title: 'Localise and review',
        text: 'AI drafts; reviewers correct meaning, rhythm, and market fit.',
      },
      {
        title: 'Publish-ready QA',
        text: 'We check the live layout, forms, and search snippets in each language.',
      },
    ],
    deliverables: [
      'Localisation brief and glossary',
      'Reviewed copy for agreed pages and campaigns',
      'Local SEO title and description set',
      'QA checklist and issue log',
      'Handover files ready for CMS or ads platforms',
    ],
    outcomes: [
      'Market versions that read as original, not translated',
      'Faster rollout across languages without losing brand control',
      'Consistent product and legal language in every market',
    ],
    timeline: 'Depends on volume; typical first market in 2–3 weeks',
    engagement: 'Project or ongoing localisation desk',
    price: 1400,
    unit: 'project',
    category: 'content',
  },
  {
    id: 'ai-enablement',
    number: '12',
    name: 'AI Enablement for Marketing Teams',
    short: 'Training, playbooks, and working sessions so your people can use AI with skill and care.',
    summary:
      'We teach marketing teams how to brief, prompt, edit, and govern AI tools — then leave behind playbooks that survive after the workshop ends.',
    overview: [
      'Tools do not create capability. People do. Star Marketing runs practical enablement for marketing, sales, and founder-led teams who want to use AI every week without lowering standards.',
      'Sessions are built around your real work: campaign briefs, SEO pages, reporting, customer replies, and internal documents. We cover prompting, critique, fact-checking, confidentiality, and when not to use a model.',
      'After training, teams receive playbooks, prompt libraries, and a review ritual so quality does not depend on one enthusiastic colleague.',
    ],
    audience: [
      'Marketing teams newly adopting generative AI',
      'Agencies or in-house groups with uneven skill across the team',
      'Leaders who want a shared standard before AI use spreads informally',
    ],
    includes: [
      'Skills assessment and tool baseline for the team',
      'Live workshops using your briefs, brand, and channels',
      'Prompt and critique libraries for recurring marketing tasks',
      'Confidentiality, copyright, and disclosure guidance in plain language',
      'Manager checklist for reviewing AI-assisted work',
      'Optional office hours for the first month after training',
    ],
    process: [
      {
        title: 'Assess',
        text: 'We learn how the team currently works and where AI already appears unofficially.',
      },
      {
        title: 'Train on real tasks',
        text: 'Workshops use your live materials, not generic demo prompts.',
      },
      {
        title: 'Codify',
        text: 'We write the playbooks, review rules, and examples the team can reuse.',
      },
      {
        title: 'Support',
        text: 'Office hours help the new habits stick through the first campaigns.',
      },
    ],
    deliverables: [
      'Workshop programme and session materials',
      'Team AI playbook',
      'Role-specific prompt library',
      'Review and governance checklist',
      'Follow-up office hours notes',
    ],
    outcomes: [
      'A team that can produce better first drafts and better edits',
      'Shared rules for quality, privacy, and brand voice',
      'Less dependence on ad-hoc experimentation',
    ],
    timeline: '2–4 weeks',
    engagement: 'Training programme',
    price: 1500,
    unit: 'project',
    category: 'strategy',
  },
]

export function formatPrice(price: number, unit?: Service['unit']) {
  const formatted = new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
  return unit === 'month' ? `${formatted}/mo` : formatted
}

export function getService(id: string) {
  return services.find((service) => service.id === id)
}

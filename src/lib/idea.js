// Turns one free-text business idea into structured facts the demo agents can use.
// No network, no API key — everything here runs locally.

const CATEGORIES = [
  {
    id: 'pets',
    label: 'Pet care',
    icon: '🐾',
    keywords: ['dog', 'cat', 'pet', 'puppy', 'kitten', 'treat', 'grooming', 'vet', 'bark'],
    cadence: 'monthly',
    basePrice: 29,
    serviceableShare: 0.035,
    tam: 147_000_000_000,
    cagr: '4.8%',
    palette: { accent: '#e0783c', accent2: '#8c5a3c', soft: '#fbeee6' },
    nameParts: ['Wag', 'Fetch', 'Paw', 'Barkly', 'Snout', 'Rover'],
    suffixes: ['Box', 'Crate', 'Club', 'Co.'],
    audiences: [
      { name: 'Busy dog owners, 28–45', detail: 'Dual-income households in metro areas who want premium care without another errand.' },
      { name: 'New pet parents', detail: 'First-time adopters who buy trusted guidance along with the product.' },
      { name: 'Gift buyers', detail: 'Friends and family shopping for pet-obsessed households during holidays and birthdays.' },
    ],
    competitors: [
      { name: 'BarkBox', positioning: 'Themed monthly toy + treat box', price: '$35/mo', strength: 'Household-name brand with strong unboxing content.' },
      { name: 'Chewy Autoship', positioning: 'Convenience-first pet retail', price: '$25–$60/mo', strength: 'Fast shipping and enormous catalog.' },
      { name: 'The Farmer’s Dog', positioning: 'Fresh, vet-formulated meals', price: '$60+/wk', strength: 'Premium positioning and high retention.' },
      { name: 'Ollie', positioning: 'Fresh food subscription', price: '$50+/wk', strength: 'Strong onboarding quiz and personalization.' },
    ],
    features: [
      { icon: '🥩', title: 'Treats your dog actually finishes', body: 'Small-batch, single-ingredient treats sourced from US suppliers — no mystery fillers.' },
      { icon: '🧠', title: 'Matched to your dog', body: 'A 60-second profile tunes portion size, chew style, and dietary needs.' },
      { icon: '📦', title: 'Free delivery, zero errands', body: 'Ships to your door every month. Skip, pause, or cancel in one tap.' },
      { icon: '🩺', title: 'Vet-reviewed picks', body: 'Every box is checked by a licensed veterinarian before it goes out.' },
      { icon: '❤️', title: 'A rescue gets fed', body: 'One meal is donated to a shelter dog with every box.' },
    ],
    steps: [
      { title: 'Tell us about your dog', body: 'Breed, size, allergies, and chew style — it takes under a minute.' },
      { title: 'We pack their box', body: 'A rotating mix of treats and enrichment picks, sealed for freshness.' },
      { title: 'Happy dog, no errands', body: 'It arrives monthly. Adjust anything from your account.' },
    ],
    faq: [
      { q: 'Can I skip a month?', a: 'Yes — skip, pause, or cancel any time from your account. No fees, no phone calls.' },
      { q: 'What if my dog has allergies?', a: 'Your profile filters out ingredients at packing, and you can flag specific proteins.' },
      { q: 'Where do the treats come from?', a: 'We source from US-based kitchens and publish every supplier on our site.' },
      { q: 'Is this good for small dogs?', a: 'Yes. Treat size and chew texture scale with your dog’s profile.' },
    ],
    testimonial: { quote: 'The first box showed up and both dogs lost their minds. I cancelled two store runs that month.', name: 'Maya R.', role: 'Dog mom of two, Austin' },
    licenses: [
      { name: 'State feed / pet food registration', detail: 'Most states require registration to sell pet treats commercially; Texas files through TDA.' },
      { name: 'Sales tax permit', detail: 'Collect state and local sales tax on taxable goods.' },
      { name: 'Product liability insurance', detail: 'A general liability + product policy is standard for consumables.' },
    ],
    compliance: ['Ingredient and allergen labeling', 'Supplier food-safety documentation', 'Subscription auto-renewal disclosure (federal ROSCA)', 'Privacy policy for customer profiles'],
    tagline: 'Better treats. Zero errands.',
    wedge: 'premium, vet-reviewed treats delivered on a schedule that pet parents control',
    heroHeadline: 'Happy dog. Zero errands.',
  },
  {
    id: 'food',
    label: 'Food & beverage',
    icon: '☕',
    keywords: ['coffee', 'bakery', 'restaurant', 'food', 'meal', 'snack', 'juice', 'tea', 'catering', 'kitchen', 'pizza'],
    cadence: 'monthly',
    basePrice: 18,
    serviceableShare: 0.03,
    tam: 48_000_000_000,
    cagr: '4.2%',
    palette: { accent: '#b4622d', accent2: '#5b3a24', soft: '#f9f0e6' },
    nameParts: ['Ember', 'Harbor', 'Juniper', 'Maple', 'Sunday', 'Copper'],
    suffixes: ['Roasters', 'Kitchen', 'Club', 'Co.'],
    audiences: [
      { name: 'Remote workers nearby', detail: 'Neighborhood regulars who buy a $6–$9 ritual several times a week.' },
      { name: 'Local families', detail: 'Weekend buyers who value quality sourcing and kid-friendly options.' },
      { name: 'Gift and corporate buyers', detail: 'Holiday gifts, client boxes, and office subscriptions.' },
    ],
    competitors: [
      { name: 'Starbucks', positioning: 'Convenience and consistency', price: '$5–$8/item', strength: 'Ubiquity and mobile ordering.' },
      { name: 'Blue Bottle', positioning: 'Specialty craft coffee', price: '$6–$9/item', strength: 'Premium brand and sourcing story.' },
      { name: 'Trade Coffee', positioning: 'Online coffee subscription', price: '$18–$28/bag', strength: 'Personalization quiz and roaster network.' },
      { name: 'Local independents', positioning: 'Neighborhood atmosphere', price: '$4–$7/item', strength: 'Community loyalty and low overhead.' },
    ],
    features: [
      { icon: '🌱', title: 'Sourced with a paper trail', body: 'Direct-trade beans and local ingredients, with the farm and roast date on every bag.' },
      { icon: '🚲', title: 'Same-day local delivery', body: 'Order by 10am, at your door by 4pm inside the metro area.' },
      { icon: '🎁', title: 'Gift boxes that travel well', body: 'Pre-packed, shelf-stable sets that ship anywhere in the US.' },
      { icon: '🧾', title: 'Subscribe and save', body: 'Skip a delivery, swap a roast, or pause before vacation — no fees.' },
    ],
    steps: [
      { title: 'Pick your ritual', body: 'Choose a roast, a pastry box, or a weekly bundle.' },
      { title: 'We make it fresh', body: 'Small batches roasted or baked the morning your order ships.' },
      { title: 'Delivered or picked up', body: 'Same-day within the metro, 2–3 days nationwide.' },
    ],
    faq: [
      { q: 'How fresh is the coffee?', a: 'Bags ship within 48 hours of roasting, stamped with the roast date.' },
      { q: 'Do you offer decaf?', a: 'Yes, a Swiss-water decaf is part of the rotating lineup.' },
      { q: 'Can I schedule a corporate order?', a: 'Yes — recurring office boxes with consolidated invoicing are available.' },
      { q: 'What about allergens?', a: 'Every product lists full ingredients, and we flag shared-equipment risks.' },
    ],
    testimonial: { quote: 'My whole team switched their morning order. The roast-date stamp sold me.', name: 'Daniel K.', role: 'Studio owner, Austin' },
    licenses: [
      { name: 'Food establishment permit', detail: 'Required from the local health department before selling prepared food or beverages.' },
      { name: 'Food handler certification', detail: 'At least one certified food manager on site in most jurisdictions.' },
      { name: 'Sales tax permit', detail: 'Prepared food is taxable in most states; grocery exemptions vary.' },
      { name: 'Cottage food / commercial kitchen compliance', detail: 'If you package shelf-stable goods, use a licensed commercial kitchen.' },
    ],
    compliance: ['Allergen labeling and cross-contact policy', 'Food safety manager on staff', 'Auto-renewal disclosure for subscriptions', 'Liquor permit only if serving alcohol'],
    tagline: 'Roasted this week. At your door.',
    wedge: 'fresh, traceable local sourcing with same-day delivery and a simple subscription',
    heroHeadline: 'The best part of your morning, delivered.',
  },
  {
    id: 'fitness',
    label: 'Fitness & wellness',
    icon: '💪',
    keywords: ['fitness', 'gym', 'yoga', 'workout', 'trainer', 'pilates', 'run', 'wellness', 'studio'],
    cadence: 'monthly',
    basePrice: 39,
    serviceableShare: 0.03,
    tam: 32_500_000_000,
    cagr: '3.8%',
    palette: { accent: '#2f8f6b', accent2: '#1c3b31', soft: '#e9f5ef' },
    nameParts: ['Forge', 'Northline', 'Pulse', 'Aster', 'Stride', 'Kindred'],
    suffixes: ['Studio', 'Club', 'Fit', 'Co.'],
    audiences: [
      { name: 'Busy professionals, 25–40', detail: 'Time-poor members who want a booked slot and a plan, not a maze of machines.' },
      { name: 'New parents', detail: 'Members returning to movement who need flexible, low-commitment sessions.' },
      { name: 'Remote workers', detail: 'Neighborhood members replacing the commute with a 45-minute class.' },
    ],
    competitors: [
      { name: 'ClassPass', positioning: 'Multi-studio class marketplace', price: '$19–$199/mo', strength: 'Huge class inventory and flexibility.' },
      { name: 'Orangetheory', positioning: 'Interval training franchise', price: '$99–$179/mo', strength: 'Standardized experience and community.' },
      { name: 'Peloton', positioning: 'Connected at-home fitness', price: '$44/mo + hardware', strength: 'Strong content library and retention.' },
      { name: 'Local independents', positioning: 'Boutique neighborhood studios', price: '$120–$200/mo', strength: 'Personal coaching and loyal membership.' },
    ],
    features: [
      { icon: '🗓️', title: '45-minute sessions that fit', body: 'Book a slot from your phone and leave knowing exactly what you did.' },
      { icon: '🧑‍🏫', title: 'Coaching, not guessing', body: 'Small groups with a coach who tracks your form and progress.' },
      { icon: '📈', title: 'Progress you can see', body: 'Monthly check-ins with measurable strength and mobility milestones.' },
      { icon: '🤝', title: 'A member community', body: 'Accountability groups and a no-judgment first-week onboarding path.' },
    ],
    steps: [
      { title: 'Book your first session', body: 'Pick a time that fits; no long contract to start.' },
      { title: 'Get a plan built for you', body: 'A coach maps your baseline and goals in session one.' },
      { title: 'Show up and progress', body: 'Members average three sessions a week and see check-ins monthly.' },
    ],
    faq: [
      { q: 'Do I need experience?', a: 'No. Every session has a scaled option and your first week is coached one-on-one.' },
      { q: 'Is there a contract?', a: 'Monthly membership, cancel with 14 days’ notice. No annual lock-in.' },
      { q: 'How big are the classes?', a: 'Capped at eight members per coach so form actually gets corrected.' },
      { q: 'Do you offer drop-ins?', a: 'Yes, single sessions are available and credit toward a membership.' },
    ],
    testimonial: { quote: 'I booked one class to try it and stayed a year. The coaching is the difference.', name: 'Priya S.', role: 'Member, Austin' },
    licenses: [
      { name: 'General business license', detail: 'Register the entity and obtain the local business license for your studio location.' },
      { name: 'Liability insurance & waivers', detail: 'Commercial general liability plus signed participation waivers.' },
      { name: 'CPR / first-aid certification', detail: 'At least one certified staff member on site during sessions.' },
      { name: 'Health department / zoning review', detail: 'Some cities require a fitness-use permit or special zoning approval.' },
    ],
    compliance: ['Participation waivers and incident reporting', 'ADA accessible facility', 'Auto-renewal disclosure for memberships', 'Music licensing if playing commercial tracks'],
    tagline: 'Small groups. Real coaching.',
    wedge: 'small-group coaching with flexible booking and measurable progress for time-poor professionals',
    heroHeadline: 'Stronger in 45 minutes.',
  },
  {
    id: 'beauty',
    label: 'Beauty & skincare',
    icon: '✨',
    keywords: ['skincare', 'beauty', 'cosmetic', 'salon', 'barber', 'spa', 'makeup', 'hair'],
    cadence: 'monthly',
    basePrice: 42,
    serviceableShare: 0.04,
    tam: 24_000_000_000,
    cagr: '5.6%',
    palette: { accent: '#b5527d', accent2: '#4a2338', soft: '#fbeef4' },
    nameParts: ['Lumen', 'Velvet', 'Dewpoint', 'Belle', 'Serein', 'Aster'],
    suffixes: ['Skin', 'Beauty', 'Lab', 'Co.'],
    audiences: [
      { name: 'Skincare-savvy shoppers, 25–40', detail: 'Ingredient-literate buyers who research before they buy and distrust hype.' },
      { name: 'Sensitive-skin customers', detail: 'Shoppers who need fragrance-free, dermatologist-tested options.' },
      { name: 'Gift buyers', detail: 'Buyers looking for a polished gift set under $75.' },
    ],
    competitors: [
      { name: 'Glossier', positioning: 'Millennial beauty lifestyle brand', price: '$18–$60', strength: 'Community-driven brand and packaging.' },
      { name: 'CeraVe', positioning: 'Dermatologist-backed accessible skincare', price: '$12–$25', strength: 'Clinical credibility and mass distribution.' },
      { name: 'Drunk Elephant', positioning: 'Clean-ingredient prestige skincare', price: '$30–$90', strength: 'Premium retail placement and loyal fans.' },
      { name: 'Sephora', positioning: 'Multi-brand beauty retail', price: 'Varies', strength: 'Foot traffic and loyalty program.' },
    ],
    features: [
      { icon: '🧪', title: 'Dermatologist-tested formulas', body: 'Fragrance-free, pH-balanced, and third-party tested for irritation.' },
      { icon: '🌿', title: 'Short ingredient lists', body: 'Every ingredient is printed in plain English — no “proprietary blend.”' },
      { icon: '🎯', title: 'A routine, not a shelf', body: 'Three-step kits built for your skin type so you know what to use when.' },
      { icon: '♻️', title: 'Refill-first packaging', body: 'Refill pouches cut plastic by 70% and cost 20% less than a new jar.' },
    ],
    steps: [
      { title: 'Take the 2-minute skin quiz', body: 'Skin type, concerns, and sensitivities — no account required.' },
      { title: 'Get your three-step kit', body: 'Cleanse, treat, protect — matched to your quiz results.' },
      { title: 'Refill when you run low', body: 'Pause, swap, or refill from your dashboard.' },
    ],
    faq: [
      { q: 'Is it safe for sensitive skin?', a: 'Formulas are fragrance-free and tested on sensitive skin panels. Patch testing is always recommended.' },
      { q: 'Are you cruelty-free?', a: 'Yes, and we do not sell in markets that require animal testing.' },
      { q: 'Can I return an opened product?', a: 'Yes — a 30-day satisfaction guarantee, opened or not.' },
      { q: 'Do you publish full ingredient lists?', a: 'Every product page lists ingredients, concentrations, and testing notes.' },
    ],
    testimonial: { quote: 'The three-step kit replaced six products and my skin finally calmed down.', name: 'Elena T.', role: 'Customer, Denver' },
    licenses: [
      { name: 'Cosmetic labeling compliance', detail: 'FDA cosmetic labeling rules require ingredients, net contents, and business identity.' },
      { name: 'Sales tax permit', detail: 'Cosmetics are taxable goods in most states.' },
      { name: 'Product liability insurance', detail: 'Standard coverage for cosmetics; keep safety substantiation files.' },
      { name: 'MoCRA facility registration', detail: 'FDA facility registration and product listing under the 2022 cosmetics law.' },
    ],
    compliance: ['FDA cosmetic labeling and claims review', 'No drug claims unless approved', 'Prop 65 warnings for California', 'Auto-renewal disclosure for subscription kits'],
    tagline: 'Fewer products. Better skin.',
    wedge: 'clinically credible, fragrance-free skincare sold as a simple three-step routine',
    heroHeadline: 'Skin, simplified.',
  },
  {
    id: 'software',
    label: 'Software & SaaS',
    icon: '⚡',
    keywords: ['saas', 'app', 'software', 'platform', 'ai', 'tool', 'dashboard', 'api', 'automation', 'crm'],
    cadence: 'monthly',
    basePrice: 29,
    serviceableShare: 0.05,
    tam: 68_000_000_000,
    cagr: '12.4%',
    palette: { accent: '#5b5bd6', accent2: '#1e1b4b', soft: '#eef0ff' },
    nameParts: ['Relay', 'Cadence', 'Plainly', 'Orbit', 'Threadline', 'Kernel'],
    suffixes: ['HQ', 'Labs', 'Flow', 'Stack'],
    audiences: [
      { name: 'Small teams of 5–50', detail: 'Operators at companies too big for spreadsheets and too small for enterprise suites.' },
      { name: 'Solo founders', detail: 'One-person companies that need leverage without headcount.' },
      { name: 'Ops managers', detail: 'The person who owns the process and has to prove it works.' },
    ],
    competitors: [
      { name: 'Notion', positioning: 'All-in-one workspace', price: '$10–$18/user/mo', strength: 'Ubiquity and flexible documents.' },
      { name: 'Airtable', positioning: 'Spreadsheet-database hybrid', price: '$20–$45/user/mo', strength: 'Powerful customization and integrations.' },
      { name: 'Monday.com', positioning: 'Work management platform', price: '$12–$30/user/mo', strength: 'Strong onboarding and sales motion.' },
      { name: 'Spreadsheets', positioning: 'The real default competitor', price: '$0', strength: 'Familiarity and zero procurement friction.' },
    ],
    features: [
      { icon: '⚙️', title: 'Set up in an afternoon', body: 'Import your existing sheet and get a working workflow without a consultant.' },
      { icon: '📊', title: 'One dashboard that tells the truth', body: 'Live metrics pulled from the tools you already use.' },
      { icon: '🤖', title: 'Automations that do the boring part', body: 'Route requests, send reminders, and flag stalls automatically.' },
      { icon: '🔐', title: 'Security your buyer will ask about', body: 'SSO, role-based access, audit logs, and SOC 2 controls from day one.' },
    ],
    steps: [
      { title: 'Connect your data', body: 'Import a sheet or connect your existing tools in minutes.' },
      { title: 'Pick a workflow template', body: 'Start from a proven setup and adjust the rules.' },
      { title: 'Invite the team', body: 'Everyone sees the same status without another status meeting.' },
    ],
    faq: [
      { q: 'Do I need a credit card to try it?', a: 'No. The 14-day trial is free and does not require payment details.' },
      { q: 'Can I export my data?', a: 'Yes, full CSV and JSON export is available on every plan.' },
      { q: 'Is there a per-seat minimum?', a: 'No minimum. Pay for active members only.' },
      { q: 'How does billing work?', a: 'Monthly or annual, cancel any time. Annual plans are 20% cheaper.' },
    ],
    testimonial: { quote: 'We replaced three spreadsheets and a Monday status meeting in week one.', name: 'Marcus L.', role: 'COO, 18-person agency' },
    licenses: [
      { name: 'Business entity registration', detail: 'Form an LLC or C-corp in your home state (Delaware is common if raising venture capital).' },
      { name: 'Sales tax / SaaS taxability review', detail: 'Several states tax SaaS directly; check nexus thresholds before your first invoice.' },
      { name: 'Terms of service & privacy policy', detail: 'Required for collecting account and payment data; include data processing terms.' },
      { name: 'SOC 2 readiness', detail: 'Not legally required, but enterprise buyers will ask by your second deal.' },
    ],
    compliance: ['GDPR/CCPA privacy rights if serving those users', 'Payment card handling via Stripe or similar', 'Accessibility (WCAG 2.1 AA) for public pages', 'Clear auto-renewal and cancellation terms'],
    tagline: 'The workflow, without the busywork.',
    wedge: 'a fast-to-deploy workflow tool that replaces spreadsheets for small teams',
    heroHeadline: 'Run the work, not the spreadsheet.',
  },
  {
    id: 'education',
    label: 'Education & tutoring',
    icon: '🎓',
    keywords: ['tutor', 'course', 'learning', 'school', 'bootcamp', 'study', 'education', 'teacher', 'exam'],
    cadence: 'monthly',
    basePrice: 120,
    serviceableShare: 0.03,
    tam: 9_400_000_000,
    cagr: '6.1%',
    palette: { accent: '#3672b5', accent2: '#1c3350', soft: '#eaf2fb' },
    nameParts: ['Beacon', 'Scholar', 'Northstar', 'Bright', 'Compass', 'Quill'],
    suffixes: ['Academy', 'Tutors', 'Learning', 'Prep'],
    audiences: [
      { name: 'Parents of middle/high schoolers', detail: 'Families paying for confidence and grades, especially around exam season.' },
      { name: 'Adult career switchers', detail: 'Learners who need a credential and a portfolio, not a lecture series.' },
      { name: 'Test preppers', detail: 'Students with a dated goal (SAT, GRE, licensing exam) and a clear budget.' },
    ],
    competitors: [
      { name: 'Outschool', positioning: 'Live small-group classes for kids', price: '$15–$40/class', strength: 'Marketplace reach and variety.' },
      { name: 'Khan Academy', positioning: 'Free self-paced learning', price: '$0', strength: 'Free and trusted by schools.' },
      { name: 'Wyzant', positioning: '1:1 tutor marketplace', price: '$40–$80/hr', strength: 'Large tutor supply.' },
      { name: 'Local tutoring centers', positioning: 'In-person after-school programs', price: '$200–$500/mo', strength: 'Parent trust and routine.' },
    ],
    features: [
      { icon: '🎯', title: 'A plan tied to one goal', body: 'Every learner starts with a diagnostic and a target date, not a generic curriculum.' },
      { icon: '🧑‍🏫', title: 'Tutors who teach the test', body: 'Subject specialists with a track record in the exact exam or course.' },
      { icon: '📈', title: 'Progress parents can see', body: 'Weekly reports with practice scores and next steps.' },
      { icon: '🔄', title: 'Recordings and redo sessions', body: 'Every session is recorded, and missed sessions can be rescheduled free.' },
    ],
    steps: [
      { title: 'Take the diagnostic', body: 'A 20-minute assessment finds the gaps that actually cost points.' },
      { title: 'Get matched with a tutor', body: 'We pick a specialist for your goal and schedule the first session.' },
      { title: 'Meet twice a week', body: 'Practice between sessions, with weekly progress notes for parents.' },
    ],
    faq: [
      { q: 'Are sessions online or in person?', a: 'Online by default with a shared whiteboard; in-person options in select metros.' },
      { q: 'What if we need to reschedule?', a: 'Reschedule free with 12 hours’ notice; sessions are recorded if you miss one.' },
      { q: 'How are tutors vetted?', a: 'Background check, subject assessment, and a live teaching demo.' },
      { q: 'Can we cancel a package?', a: 'Yes. Unused sessions are refundable within the first 30 days.' },
    ],
    testimonial: { quote: 'The diagnostic found exactly where my son was losing points. His score jumped 140 points.', name: 'Rachel M.', role: 'Parent, Plano' },
    licenses: [
      { name: 'Business license and entity formation', detail: 'Standard LLC setup; check local rules for home-based tutoring.' },
      { name: 'Background checks', detail: 'Run criminal background checks for every tutor working with minors.' },
      { name: 'Family Educational Rights (FERPA awareness)', detail: 'FERPA applies to schools; if you contract with districts, follow their student-data rules.' },
      { name: 'COPPA compliance', detail: 'Parental consent is required before collecting data from children under 13.' },
    ],
    compliance: ['COPPA parental consent for under-13 users', 'Tutor background checks and safeguarding policy', 'Clear refund and cancellation terms', 'Accessible learning materials'],
    tagline: 'A plan. A tutor. A better score.',
    wedge: 'goal-based tutoring with diagnostics, specialist tutors, and transparent progress reporting',
    heroHeadline: 'The score starts with a plan.',
  },
  {
    id: 'home',
    label: 'Home services',
    icon: '🏠',
    keywords: ['cleaning', 'lawn', 'plumbing', 'handyman', 'moving', 'landscaping', 'home service', 'repair', 'maid'],
    cadence: 'monthly',
    basePrice: 149,
    serviceableShare: 0.02,
    tam: 650_000_000_000,
    cagr: '6.5%',
    palette: { accent: '#3f7d6a', accent2: '#1d3830', soft: '#eaf4f0' },
    nameParts: ['Hearth', 'Bluebird', 'Tidy', 'Northgate', 'Evergreen', 'Hammer'],
    suffixes: ['Home Co.', 'Services', 'Pros', 'Works'],
    audiences: [
      { name: 'Dual-income homeowners', detail: 'Households that value weekends more than the $150 a service costs.' },
      { name: 'Busy renters', detail: 'Renters who need a reliable clean at move-in or move-out.' },
      { name: 'Property managers', detail: 'Managers who need predictable scheduling across multiple units.' },
    ],
    competitors: [
      { name: 'Angi', positioning: 'Home services lead marketplace', price: 'Varies', strength: 'Huge demand and brand recall.' },
      { name: 'TaskRabbit', positioning: 'On-demand task help', price: '$50–$120/hr', strength: 'Fast booking for small jobs.' },
      { name: 'Thumbtack', positioning: 'Pro matching marketplace', price: 'Varies', strength: 'Category breadth and reviews.' },
      { name: 'Local franchises', positioning: 'Franchised recurring service', price: '$120–$250/visit', strength: 'Trust, uniforms, and guarantees.' },
    ],
    features: [
      { icon: '📅', title: 'Recurring slots that hold', body: 'Same crew, same window, automatic scheduling — no rebooking each time.' },
      { icon: '✅', title: 'A checklist you can audit', body: 'Before/after photos and a 50-point checklist delivered to your phone.' },
      { icon: '🛡️', title: 'Vetted, insured pros', body: 'Background-checked employees, not gig workers, with liability coverage.' },
      { icon: '💬', title: 'Text-first support', body: 'Reschedule or ask a question by text and get a human in minutes.' },
    ],
    steps: [
      { title: 'Get an instant quote', body: 'Answer four questions about your home and pick a time.' },
      { title: 'Meet your crew', body: 'The same vetted team each visit, with a photo and name before arrival.' },
      { title: 'Review the checklist', body: 'Photos and a completion report land in your inbox after every visit.' },
    ],
    faq: [
      { q: 'Are you insured?', a: 'Yes — general liability and bonding, with proof available on request.' },
      { q: 'Can I get the same cleaner each time?', a: 'Yes, recurring plans keep the same crew unless someone is out sick.' },
      { q: 'What if I am not happy?', a: 'Tell us within 24 hours and we re-clean the area for free.' },
      { q: 'Do I need to be home?', a: 'No. Most customers share a lockbox or smart-lock code.' },
    ],
    testimonial: { quote: 'Same two people every other week, photos after each visit. I stopped thinking about it.', name: 'Grace W.', role: 'Homeowner, Round Rock' },
    licenses: [
      { name: 'General contractor / trade license', detail: 'Required for plumbing, electrical, and structural work; cleaning generally needs only a business license.' },
      { name: 'Bonding and liability insurance', detail: 'Clients and building managers will ask for a certificate of insurance.' },
      { name: 'Workers’ compensation', detail: 'Required once you hire employees in nearly every state.' },
      { name: 'Background checks', detail: 'Screen every employee who enters a customer’s home.' },
    ],
    compliance: ['Written service agreement and damage policy', 'Employee vs. contractor classification', 'Background check and bonding policy', 'Local permit rules for trade work'],
    tagline: 'Your weekends back.',
    wedge: 'reliable recurring home service with vetted employees and photo proof of every visit',
    heroHeadline: 'Your weekends, back.',
  },
  {
    id: 'finance',
    label: 'Finance & accounting',
    icon: '📊',
    keywords: ['bookkeeping', 'tax', 'accounting', 'finance', 'payroll', 'invoicing', 'cpa', 'billing'],
    cadence: 'monthly',
    basePrice: 299,
    serviceableShare: 0.04,
    tam: 55_000_000_000,
    cagr: '7.2%',
    palette: { accent: '#2c6e8f', accent2: '#14313f', soft: '#e9f2f6' },
    nameParts: ['Ledger', 'Clearwater', 'Northbook', 'Tally', 'Summit', 'Baseline'],
    suffixes: ['Books', 'Finance', 'Advisors', 'Co.'],
    audiences: [
      { name: 'Solo founders', detail: 'Owners doing their own books at 11pm who need it off their plate.' },
      { name: 'Freelancers and contractors', detail: 'Variable income, quarterly taxes, and no desire to learn accounting software.' },
      { name: 'Small businesses, 1–20 staff', detail: 'Companies that need payroll, clean books, and a tax-season handoff.' },
    ],
    competitors: [
      { name: 'Bench', positioning: 'Bookkeeping-as-a-service', price: '$299–$599/mo', strength: 'Simple pricing and dedicated bookkeeper.' },
      { name: 'QuickBooks', positioning: 'DIY accounting software', price: '$30–$200/mo', strength: 'Category default and accountant network.' },
      { name: 'Pilot', positioning: 'Startup-focused finance services', price: '$499+/mo', strength: 'Strong startup brand and tax bundle.' },
      { name: 'Local CPA firms', positioning: 'Relationship-driven accounting', price: '$300–$1,500/mo', strength: 'Trust and complex tax expertise.' },
    ],
    features: [
      { icon: '📚', title: 'Books closed by the 5th', body: 'Monthly reconciliation, categorized transactions, and a clean P&L.' },
      { icon: '🧾', title: 'Quarterly tax estimates', body: 'No surprise April bill — we calculate and remind you each quarter.' },
      { icon: '👥', title: 'A real bookkeeper', body: 'One named person who knows your business, with Slack or email access.' },
      { icon: '🔎', title: 'A dashboard, not a spreadsheet', body: 'Cash, runway, and spend by category in a monthly summary.' },
    ],
    steps: [
      { title: 'Connect your accounts', body: 'Bank, cards, and payroll connected with read-only access in 10 minutes.' },
      { title: 'We clean up the books', body: 'A catch-up sprint fixes the backlog, then ongoing monthly close.' },
      { title: 'Get monthly clarity', body: 'A P&L, cash snapshot, and tax estimate in plain English.' },
    ],
    faq: [
      { q: 'Do I need to switch software?', a: 'No. We work in QuickBooks Online or Xero and keep your existing accounts.' },
      { q: 'Can you file my taxes?', a: 'We prepare the books and hand off to a CPA partner, or bundle filing for an add-on fee.' },
      { q: 'What is the catch-up fee?', a: 'A one-time cleanup based on how many months are behind, quoted up front.' },
      { q: 'How do I contact my bookkeeper?', a: 'Direct email and monthly calls; Slack is available on Growth plans.' },
    ],
    testimonial: { quote: 'I got my evenings back and found $9k in deductible spend I had missed.', name: 'Owen B.', role: 'Founder, 6-person studio' },
    licenses: [
      { name: 'Business entity and EIN', detail: 'Form an LLC and get an EIN before opening business banking.' },
      { name: 'CPA / tax preparer credentials', detail: 'Only licensed CPAs or EAs may represent clients before the IRS; partner or hire accordingly.' },
      { name: 'Professional liability insurance', detail: 'Errors-and-omissions coverage is standard for bookkeeping and advisory.' },
      { name: 'Data security policy', detail: 'Written information security plan; the FTC Safeguards Rule applies to financial data.' },
    ],
    compliance: ['FTC Safeguards Rule written security plan', 'Client data retention and access controls', 'Engagement letter defining scope', 'Accurate IRS Form 1099 handling'],
    tagline: 'Clean books. No surprises.',
    wedge: 'done-for-you bookkeeping with a named bookkeeper and quarterly tax estimates at a flat monthly price',
    heroHeadline: 'Books closed. Taxes handled.',
  },
  {
    id: 'events',
    label: 'Events & creative',
    icon: '📸',
    keywords: ['wedding', 'event', 'photography', 'dj', 'catering', 'party', 'florist', 'planner'],
    cadence: 'one-time',
    basePrice: 1800,
    serviceableShare: 0.02,
    tam: 70_000_000_000,
    cagr: '5.0%',
    palette: { accent: '#9a6b3f', accent2: '#3d2a1c', soft: '#f7f1e8' },
    nameParts: ['Golden', 'Wildflower', 'Fable', 'Marlow', 'Fieldnote', 'Lark'],
    suffixes: ['Studio', 'Events', 'Collective', 'Co.'],
    audiences: [
      { name: 'Engaged couples', detail: 'Couples planning a 75–150 guest wedding with a clear budget and a short vendor list.' },
      { name: 'Event planners', detail: 'Planners who book reliable creative partners for client events.' },
      { name: 'Small businesses', detail: 'Brands booking launches, shoots, and holiday parties.' },
    ],
    competitors: [
      { name: 'The Knot', positioning: 'Wedding marketplace and planning', price: 'Free–$500 listings', strength: 'SEO dominance and vendor reviews.' },
      { name: 'Zola', positioning: 'Wedding registry + planning', price: 'Varies', strength: 'Registry bundle and couple data.' },
      { name: 'Thumbtack', positioning: 'Local pro marketplace', price: 'Varies', strength: 'Fast quote requests.' },
      { name: 'Local studios', positioning: 'Referral-driven creatives', price: '$1,500–$5,000', strength: 'Portfolio quality and word of mouth.' },
    ],
    features: [
      { icon: '🗂️', title: 'One plan, one owner', body: 'A single point of contact for timeline, vendors, and day-of logistics.' },
      { icon: '🌅', title: 'A style that feels like you', body: 'Mood-board-first process so the photos and room actually match your taste.' },
      { icon: '⏱️', title: 'A timeline that holds', body: 'Minute-by-minute run of show shared with every vendor two weeks out.' },
      { icon: '🖼️', title: 'Photos back in 14 days', body: 'A sneak peek in 48 hours and the full gallery in two weeks.' },
    ],
    steps: [
      { title: 'Tell us the date and vibe', body: 'A short call covers guest count, budget, and three inspiration images.' },
      { title: 'Lock the plan', body: 'We build the timeline, vendor list, and shot list together.' },
      { title: 'Enjoy the day', body: 'We run point so you are not answering vendor texts in your dress.' },
    ],
    faq: [
      { q: 'Do you travel?', a: 'Yes, anywhere in the US. Travel is quoted at cost with no markup.' },
      { q: 'How far out should we book?', a: 'Weddings book 9–12 months out; smaller events can often fit in 6 weeks.' },
      { q: 'What is the deposit?', a: '30% to hold the date, with the balance due two weeks before the event.' },
      { q: 'Can we see full galleries?', a: 'Yes — we share three complete galleries from similar events before you book.' },
    ],
    testimonial: { quote: 'Our timeline was flawless, and the photos came back before we left for our honeymoon.', name: 'Sofia & Ben', role: 'Married in Fredericksburg' },
    licenses: [
      { name: 'Business license and LLC', detail: 'Register the entity, then file the local business license for your city.' },
      { name: 'Liability insurance and venue COI', detail: 'Most venues require a certificate of insurance naming them as additional insured.' },
      { name: 'Music licensing', detail: 'If you play recorded music at events, a public performance license may apply.' },
      { name: 'Sales tax on tangible goods', detail: 'Prints, albums, and physical products are taxable in most states.' },
    ],
    compliance: ['Signed client contract with cancellation terms', 'Model releases for portfolio use', 'Vendor payment and deposit policy', 'Drone permits where applicable'],
    tagline: 'The day you actually get to enjoy.',
    wedge: 'boutique event planning with transparent pricing, a shared run of show, and fast photo delivery',
    heroHeadline: 'Your day. Our checklist.',
  },
  {
    id: 'general',
    label: 'Consumer product',
    icon: '🛍️',
    keywords: ['box', 'subscription', 'store', 'shop', 'brand', 'marketplace', 'ecommerce', 'clothing', 'jewelry', 'candle'],
    cadence: 'monthly',
    basePrice: 34,
    serviceableShare: 0.045,
    tam: 1_100_000_000_000,
    cagr: '8.4%',
    palette: { accent: '#6d5bd0', accent2: '#2a2255', soft: '#f0edff' },
    nameParts: ['Harbor', 'Kindred', 'Moss', 'Sunday', 'Loom', 'Field'],
    suffixes: ['Co.', 'Goods', 'Market', 'Supply'],
    audiences: [
      { name: 'Online shoppers, 25–40', detail: 'Buyers who discover brands on social and expect a two-day delivery.' },
      { name: 'Gift buyers', detail: 'Shoppers looking for a distinctive gift under $75 with easy returns.' },
      { name: 'Niche enthusiasts', detail: 'Customers who will pay more for something made for their specific interest.' },
    ],
    competitors: [
      { name: 'Amazon', positioning: 'Everything store', price: 'Varies', strength: 'Price, speed, and trust.' },
      { name: 'Etsy', positioning: 'Handmade and curated marketplace', price: 'Varies', strength: 'Discovery of distinctive goods.' },
      { name: 'Shopify DTC brands', positioning: 'Direct-to-consumer niche brands', price: '$25–$80', strength: 'Strong branding and paid social.' },
      { name: 'Big-box retail', positioning: 'Mass-market alternatives', price: '$10–$40', strength: 'In-store availability.' },
    ],
    features: [
      { icon: '📦', title: 'Free shipping, no minimum', body: 'Orders ship the next business day with tracking included.' },
      { icon: '🔄', title: '30-day returns', body: 'A prepaid label in the box — no forms, no questions.' },
      { icon: '🌎', title: 'Made in the USA', body: 'Produced with US suppliers, with the maker named on every product page.' },
      { icon: '🎁', title: 'Gift-ready packaging', body: 'Every order arrives in recycled packaging with a handwritten note option.' },
    ],
    steps: [
      { title: 'Find your thing', body: 'Browse a tight, curated catalog — 12 products, not 1,200.' },
      { title: 'Order in one step', body: 'Guest checkout with Apple Pay, Shop Pay, or card.' },
      { title: 'Arrives in two days', body: 'Most US orders land in 2–3 business days.' },
    ],
    faq: [
      { q: 'How fast is shipping?', a: 'Orders ship the next business day and arrive in 2–3 days in the continental US.' },
      { q: 'What is the return policy?', a: '30 days, unused condition, with a prepaid return label included.' },
      { q: 'Do you ship internationally?', a: 'Not yet — US only for the first year.' },
      { q: 'Where is it made?', a: 'Every product page lists the supplier and production location.' },
    ],
    testimonial: { quote: 'The packaging alone made me order again before I had even used the product.', name: 'Nina H.', role: 'Customer, Chicago' },
    licenses: [
      { name: 'Business entity and EIN', detail: 'Form an LLC and get your EIN before opening a business bank account.' },
      { name: 'Sales tax permit and nexus review', detail: 'Collect tax in your home state; watch economic nexus thresholds after $100k in other states.' },
      { name: 'Product safety compliance', detail: 'Depends on the product — CPSC rules apply to children’s goods, candles, and apparel.' },
      { name: 'Trademark clearance', detail: 'Search and file your brand name with the USPTO before ordering packaging.' },
    ],
    compliance: ['FTC truthful advertising and testimonial rules', 'Auto-renewal disclosure for subscriptions', 'California Prop 65 warnings where relevant', 'Accessible storefront (WCAG 2.1 AA)'],
    tagline: 'Fewer, better things.',
    wedge: 'a tightly curated catalog with fast US shipping and frictionless returns',
    heroHeadline: 'Fewer, better things.',
  },
];

const STATE_FEES = {
  texas: { code: 'TX', fee: 300, time: '2–3 business days', tax: 'No state income tax; 6.25% state sales tax + local' },
  california: { code: 'CA', fee: 70, time: '5–10 business days', tax: '8.84% franchise tax; 7.25% base sales tax' },
  'new york': { code: 'NY', fee: 200, time: '1–2 weeks', tax: '6.5%–10.9% state income tax; 4% state sales tax' },
  florida: { code: 'FL', fee: 125, time: '2–5 business days', tax: '5.5% corporate income tax; 6% state sales tax' },
  delaware: { code: 'DE', fee: 90, time: '1–3 business days', tax: '8.7% corporate income tax; no sales tax' },
  illinois: { code: 'IL', fee: 150, time: '3–5 business days', tax: '9.5% corporate income tax; 6.25% state sales tax' },
  washington: { code: 'WA', fee: 200, time: '2–5 business days', tax: 'B&O tax on gross receipts; 6.5% state sales tax' },
  colorado: { code: 'CO', fee: 50, time: '1–3 business days', tax: '4.4% corporate income tax; 2.9% state sales tax' },
  georgia: { code: 'GA', fee: 100, time: '1–3 business days', tax: '5.75% corporate income tax; 4% state sales tax' },
  massachusetts: { code: 'MA', fee: 500, time: '1–3 business days', tax: '8% corporate income tax; 6.25% state sales tax' },
  arizona: { code: 'AZ', fee: 50, time: '1–3 business days', tax: '4.9% corporate income tax; 5.6% state sales tax' },
  oregon: { code: 'OR', fee: 100, time: '1–3 business days', tax: 'No sales tax; 6.6%–7.6% corporate income tax' },
  nevada: { code: 'NV', fee: 75, time: '1–3 business days', tax: 'No corporate income tax; 4.6% state sales tax' },
  ohio: { code: 'OH', fee: 99, time: '1–3 business days', tax: 'No state corporate income tax; 5.75% sales tax' },
  pennsylvania: { code: 'PA', fee: 125, time: '3–5 business days', tax: '8.99% corporate income tax; 6% state sales tax' },
  north_carolina: { code: 'NC', fee: 125, time: '3–5 business days', tax: '2.5% corporate income tax; 4.75% state sales tax' },
  michigan: { code: 'MI', fee: 50, time: '1–3 business days', tax: '6% corporate income tax; 6% state sales tax' },
  tennessee: { code: 'TN', fee: 300, time: '2–5 business days', tax: '6.5% corporate income tax; 7% state sales tax' },
  virginia: { code: 'VA', fee: 100, time: '1–3 business days', tax: '6% corporate income tax; 4.3% state sales tax' },
  minnesota: { code: 'MN', fee: 155, time: '1–3 business days', tax: '9.8% corporate income tax; 6.875% sales tax' },
  utah: { code: 'UT', fee: 70, time: '1–3 business days', tax: '4.55% corporate income tax; 6.1% sales tax' },
  new_jersey: { code: 'NJ', fee: 125, time: '1–3 business days', tax: '9% corporate income tax; 6.625% sales tax' },
};

const DEFAULT_STATE = STATE_FEES.texas;

const STATE_NAMES = Object.keys(STATE_FEES)
  .map((k) => k.replace(/_/g, ' '))
  .concat(['alabama', 'arkansas', 'connecticut', 'hawaii', 'idaho', 'indiana', 'iowa', 'kansas', 'kentucky', 'louisiana', 'maine', 'maryland', 'mississippi', 'missouri', 'montana', 'nebraska', 'new hampshire', 'new mexico', 'north dakota', 'oklahoma', 'rhode island', 'south carolina', 'south dakota', 'vermont', 'west virginia', 'wisconsin', 'wyoming', 'district of columbia']);

const STATE_CODES = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado',
  CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho',
  IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana',
  ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi',
  MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey',
  NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma',
  OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota',
  TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington',
  WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', DC: 'District of Columbia',
};

export const SAMPLE_IDEA =
  'A subscription dog-treat box for busy dog owners in Austin, Texas — small-batch, vet-approved treats delivered monthly.';

export const AGENT_DEFS = [
  { id: 'research', name: 'Market Research', role: 'Competitors, customers, market size', icon: '🔍', color: '#7c8cff' },
  { id: 'pricing', name: 'Pricing', role: 'Tiers, revenue model, unit economics', icon: '💵', color: '#38d9a9' },
  { id: 'website', name: 'Website', role: 'Landing page copy, live rendered', icon: '🎨', color: '#f7a072' },
  { id: 'legal', name: 'Legal', role: 'US entity, taxes, licenses, compliance', icon: '⚖️', color: '#c77dff' },
];

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function titleCase(value) {
  return value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function detectCategory(lower) {
  let best = null;
  let bestScore = 0;
  for (const category of CATEGORIES) {
    const score = category.keywords.reduce(
      (total, keyword) => total + (lower.includes(keyword) ? (keyword.includes(' ') ? 3 : 2) : 0),
      0
    );
    if (score > bestScore) {
      best = category;
      bestScore = score;
    }
  }
  return best || CATEGORIES[CATEGORIES.length - 1];
}

function detectLocation(raw) {
  // "in Austin, Texas" / "in Austin, TX" / "in Austin" / "based in Denver"
  const withState = raw.match(/\bin\s+([A-Z][a-zA-Z.'-]+(?:\s+[A-Z][a-zA-Z.'-]+){0,2}),\s*(Texas|California|New York|Florida|Delaware|Illinois|Washington|Colorado|Georgia|Massachusetts|Arizona|Oregon|Nevada|Ohio|Pennsylvania|North Carolina|Michigan|Tennessee|Virginia|Minnesota|Utah|New Jersey|[A-Z]{2})\b/);
  if (withState) {
    const city = titleCase(withState[1].trim());
    let stateRaw = withState[2];
    if (STATE_CODES[stateRaw]) stateRaw = STATE_CODES[stateRaw];
    const key = stateRaw.toLowerCase().replace(/\s+/g, '_');
    const info = STATE_FEES[key] || DEFAULT_STATE;
    return { city, state: titleCase(stateRaw), code: info.code, info };
  }

  const cityOnly = raw.match(/\bin\s+([A-Z][a-zA-Z.'-]+(?:\s+[A-Z][a-zA-Z.'-]+){0,2})\b/);
  if (cityOnly) {
    const candidate = cityOnly[1].trim();
    const lower = candidate.toLowerCase();
    const stateKey = STATE_NAMES.find((name) => name === lower);
    if (!stateKey) {
      return { city: titleCase(candidate), state: 'Texas', code: 'TX', info: DEFAULT_STATE };
    }
  }

  return { city: 'Austin', state: 'Texas', code: 'TX', info: DEFAULT_STATE };
}

function detectAudience(raw, category) {
  const lower = raw.toLowerCase();
  if (/(busy|working|professional|parent|founder|freelancer|student|homeowner|dog owner|cat owner|gift)/.test(lower)) {
    const cleaned = raw
      .replace(/^a\s+|^an\s+|^the\s+/i, '')
      .split(/\s+(?:in|for|that|which|with|—|-)\s+/)[0]
      .replace(/[.!?]$/, '')
      .trim();
    const words = cleaned.split(/\s+/).slice(0, 7).join(' ');
    const isPeople = /(owners|founders|parents|people|professionals|freelancers|students|homeowners|buyers|customers|teams|businesses|families|renters|managers|shoppers|couples|learners|users|enthusiasts|adults|women|men|kids|travelers|commuters|dog owners|cat owners)/i.test(words);
    if (words.length > 3 && isPeople) return words;
  }
  return category.audiences[0].name.replace(/,.*/, '').toLowerCase();
}

function buildBrand(category, rand) {
  const part = category.nameParts[Math.floor(rand() * category.nameParts.length)];
  const suffix = category.suffixes[Math.floor(rand() * category.suffixes.length)];
  const pattern = rand();
  if (pattern < 0.34) return `${part} & Co.`;
  if (pattern < 0.62) return `${part}${suffix.replace(/\s+Co\.$/, '')}`;
  return `${part} ${suffix}`;
}

export function parseIdea(rawInput) {
  const raw = (rawInput || '').trim();
  const lower = raw.toLowerCase();
  const category = detectCategory(lower);
  const location = detectLocation(raw);
  const audience = detectAudience(raw, category);
  const seed = hashString(lower || 'founder-agents');
  const rand = mulberry32(seed);
  const brand = buildBrand(category, rand);
  const keywords = category.keywords.filter((keyword) => lower.includes(keyword)).slice(0, 3);

  return {
    raw,
    category,
    brand,
    city: location.city,
    state: location.state,
    stateCode: location.code,
    stateInfo: location.info,
    audience,
    keywords,
    seed,
    runId: Date.now(),
  };
}

export { CATEGORIES };

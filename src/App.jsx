import { useEffect, useState } from 'react'
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Check,
  ChevronDown, Clock3, Droplets, Flame, Heart, Info, Mail, Menu, Moon,
  Scale, ShieldCheck, Sparkles, UserRound, Waves, X,
} from 'lucide-react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

const tools = [
  { slug: 'calorie-calculator', name: 'Calorie calculator', short: 'Daily calories', icon: Flame, color: 'peach', description: 'Find a practical daily calorie range for your goals.', metric: 'TDEE + goals' },
  { slug: 'macro-calculator', name: 'Macro calculator', short: 'Macros', icon: Activity, color: 'lavender', description: 'Turn a calorie target into protein, carbs and fats.', metric: 'P / C / F' },
  { slug: 'water-calculator', name: 'Water intake', short: 'Hydration', icon: Droplets, color: 'blue', description: 'Estimate your daily fluid needs in a few seconds.', metric: 'Liters / day' },
  { slug: 'ideal-weight-calculator', name: 'Ideal weight', short: 'Healthy weight', icon: Scale, color: 'yellow', description: 'Explore a height-based healthy weight range.', metric: 'Healthy range' },
  { slug: 'bmi-calculator', name: 'BMI calculator', short: 'Body mass index', icon: Heart, color: 'pink', description: 'Understand your BMI with a clear visual gauge.', metric: 'BMI gauge' },
  { slug: 'sleep-calculator', name: 'Sleep cycle', short: 'Sleep planner', icon: Moon, color: 'lavender', description: 'Plan bedtime around 90-minute sleep cycles.', metric: 'Bedtime ideas' },
]

const guideCopy = {
  'calorie-calculator': {
    eyebrow: 'ENERGY, EXPLAINED',
    heading: 'A useful starting point for your daily energy needs',
    intro: 'Calories are a measure of energy. Your body uses energy to keep you alive at rest, digest food, move through the day and exercise. This calculator estimates your total daily energy expenditure (TDEE), then shows modest goal ranges you can discuss with a qualified professional.',
    sections: [
      ['What the estimate means', 'The resting-energy estimate uses the Mifflin–St Jeor equation, a commonly used population formula based on age, height, weight and sex. We multiply that estimate by an activity factor to approximate TDEE. It is a model, not a measurement: two people with the same stats can have different needs because of body composition, health, medication, climate and daily movement.'],
      ['How to use the result', 'Maintenance is a starting estimate for the calories that may keep body weight broadly stable over time. The loss and gain figures shown here use a small adjustment from that estimate; they are not promises or prescriptions. If you choose to track, look at trends over several weeks rather than reacting to one day or one weigh-in. Energy needs change, and calculator results should be adjusted with care.'],
      ['Build a sustainable routine', 'Food quality, sleep, enjoyment and consistency matter alongside numbers. Include nourishing foods you like, adequate protein and fiber, and movement that feels achievable. Avoid aggressive restriction, especially during pregnancy, adolescence, recovery from illness or an eating-disorder history. A registered dietitian or clinician can personalize advice and help decide whether calorie tracking is appropriate for you.'],
      ['Why daily needs change', 'Energy use is not fixed. A change in body size, age, everyday movement, training, sleep, stress or health can shift what your body needs. The activity multiplier is intentionally broad and may overestimate or underestimate a real routine. Logging every activity or trying to “earn” food is not necessary; the point is a rough orientation, not tighter control. Use estimates occasionally and revisit them only when your circumstances meaningfully change.'],
      ['A balanced perspective', 'Calories are one part of nutrition, not a measure of food quality or personal success. Two meals with similar energy can offer different fiber, protein, micronutrients, enjoyment and cultural meaning. If numbers are useful, keep them in proportion to how you feel and function. If they become stressful, rigid or distracting, stepping away from tracking is a valid choice. Support from a registered dietitian can help create a plan that fits your life rather than forcing your life around a formula.'],
      ['Use the estimate as a conversation starter', 'If you want a more individualized estimate, a clinician or registered dietitian can review your goals, health history and daily routine with you. They may recommend a different method or decide that calorie counting is not helpful. This page does not account for pregnancy, growth, recovery, medical treatment or many other needs. Taking a break from a number, asking questions and choosing supportive habits are all reasonable responses.'],
    ],
    faqs: [
      ['How accurate is a TDEE estimate?', 'It is a practical estimate, not a direct metabolic test. Use it as a starting point and seek personalized guidance if you need clinical accuracy.'],
      ['Should I eat exactly this number every day?', 'No. Needs and intake naturally vary. Focus on flexible patterns and longer-term wellbeing rather than exact daily targets.'],
      ['Why does activity level matter?', 'Movement contributes to total energy use, but activity categories are broad. Choose the closest typical week, not an unusually active day.'],
    ],
  },
  'macro-calculator': {
    eyebrow: 'FUEL YOUR DAY',
    heading: 'A simple way to think about protein, carbs and fats',
    intro: 'Macronutrients are the nutrients that contribute most of the energy in food: protein, carbohydrates and fats. This page estimates a balanced split from your calorie needs to make the numbers easier to understand—not to prescribe a diet or label foods as good or bad.',
    sections: [
      ['How the split is calculated', 'We first estimate your daily energy use from your age, height, weight, sex and activity level. Then the calculator applies an even 30% protein, 40% carbohydrate and 30% fat energy split. Each gram of protein or carbohydrate is counted as about four calories, and each gram of fat as about nine. Real foods contain mixtures of nutrients, so tracking values will never be perfectly exact.'],
      ['What each macro does', 'Protein supplies amino acids used to build and maintain tissues. Carbohydrates are an accessible energy source, especially for the brain and active muscles. Dietary fats provide energy, help absorb certain vitamins and support normal body functions. A varied eating pattern can include all three; the right mix depends on preference, culture, budget, health and activity.'],
      ['Make the numbers work for you', 'Treat the gram amounts as an illustration, not a pass-or-fail target. You do not need to weigh every meal to eat well. If tracking creates stress, skip it and seek a dietitian’s help. People with kidney or liver conditions, diabetes, pregnancy, a history of disordered eating or other medical needs should get individualized advice before changing their intake.'],
      ['Understand grams versus percentages', 'The bars describe each nutrient’s share of estimated calories, while the gram amounts translate that energy into a familiar serving measure. Because fats contain more than twice the calories per gram as protein or carbohydrates, the same percentage does not create the same gram number. Food labels round values, and recipes vary, so treat any calculated total as approximate rather than something to match exactly.'],
      ['Food first, numbers second', 'A macro target cannot tell you whether a meal is satisfying, affordable, culturally meaningful or enjoyable. Beans, grains, vegetables, dairy or alternatives, fish, eggs, nuts and many other foods contribute combinations of macros and micronutrients. There is no requirement to log every bite. If you are using macros for sport or a health condition, a qualified dietitian can tailor the plan and make sure it supports your broader nutrition needs.'],
      ['Keep flexibility in your routine', 'A meal does not need to match an exact macro ratio to be nourishing. Appetite, access to food and schedules naturally vary from day to day. If you choose to use these numbers, a flexible range may feel more practical than chasing a precise total. Stop if tracking feels upsetting or starts to interfere with eating socially. For any medical or performance target, work with a professional who can account for your specific needs.'],
    ],
    faqs: [
      ['Are these macro percentages right for everyone?', 'No single split suits everyone. This is a transparent example; a clinician or registered dietitian can recommend an individualized approach.'],
      ['Do I need to hit every gram?', 'No. Food labels and portions have natural variation. Use the figures as a loose guide only if tracking is useful and comfortable for you.'],
      ['Can I change the protein-to-carb ratio?', 'This demo uses a fixed, moderate split to keep the estimate simple. Personal goals and health needs may call for a different plan.'],
    ],
  },
  'water-calculator': {
    eyebrow: 'HYDRATION, SIMPLIFIED',
    heading: 'A flexible estimate—not a one-size-fits-all rule',
    intro: 'Fluid needs change with body size, food choices, activity, temperature and health. This calculator uses body weight and exercise time to create a rough daily estimate. It is a reminder to check in with your thirst and routine, not a medical target that everyone must reach.',
    sections: [
      ['How this estimate works', 'The starting point is 35 milliliters per kilogram of body weight, with a small additional allowance for each hour of exercise entered. The result is converted to liters and approximate 250-milliliter glasses. The formula is intentionally simple: it does not measure sweat loss, account for fluid in foods or distinguish gentle movement from strenuous training.'],
      ['Hydrate in a practical way', 'For many people, drinking regularly with meals and when thirsty is a comfortable approach. Water is a useful everyday choice, while other drinks and water-rich foods also contribute fluid. During long or intense activity, individual needs may differ. Very large amounts consumed quickly can be harmful, so do not force fluids just to meet a calculator number.'],
      ['When to get personal guidance', 'Heat, illness, fever, vomiting, diarrhea and heavy sweating can change fluid needs. People with heart, kidney or liver conditions, or those told to limit fluids, should follow their clinician’s instructions rather than this estimate. If you feel unwell or are concerned about dehydration, contact a healthcare professional.'],
      ['What can affect your fluid needs', 'Temperature, humidity, altitude, clothing, exercise intensity and duration can all influence fluid loss. So can food choices: soups, fruit and vegetables contain water, while salty meals may affect thirst. The formula cannot observe any of these details, and exercise time alone is not enough to predict sweat. For long events or work in the heat, ask a qualified professional for advice that reflects your conditions and activity.'],
      ['Avoid chasing a number', 'The glass count is only a convenient visual translation of the estimated liters; your glass may be larger or smaller. Drink comfortably across the day instead of consuming a large amount at once. More water is not automatically better, and excessive fluid intake can be dangerous. If a clinician has given you a fluid limit, that individualized direction takes priority over every estimate on this page.'],
      ['Notice context and symptoms', 'Thirst and urine color can offer everyday clues, but neither is a perfect standalone test in every situation. Some medicines and health conditions affect thirst or fluid balance. If you have persistent dizziness, confusion, very little urination or other concerning symptoms, contact a healthcare professional promptly. Do not try to treat significant symptoms by forcing water based only on this calculator.'],
    ],
    faqs: [
      ['Do I have to drink exactly this amount?', 'No. It is an approximate guide. Thirst, meals, climate and your healthcare team’s advice are more important than hitting a precise number.'],
      ['Does coffee count toward fluids?', 'Many beverages contribute fluid, but caffeine tolerance and other health considerations vary. Ask a clinician if you have questions specific to your health.'],
      ['Why does exercise add to the estimate?', 'Activity can increase fluid losses through sweat and breathing. The calculator’s small allowance is not a personalized sweat-loss measurement.'],
    ],
  },
  'ideal-weight-calculator': {
    eyebrow: 'BODY MEASUREMENTS',
    heading: 'A height-based range, with important context',
    intro: 'There is no single “ideal” weight that describes health for every person. This tool shows a broad adult weight range based on the body-mass-index interval commonly used as a screening reference, plus a traditional formula-based estimate. Neither can assess body composition or diagnose a health condition.',
    sections: [
      ['How the range is made', 'The healthy-range estimate converts BMI values from 18.5 to 24.9 into weights for the height you enter. A second reference point uses the Devine equation, a historical formula originally developed for medication dosing. It is shown as context rather than a target. Both methods are simplified and have meaningful limitations.'],
      ['Why the scale is only one signal', 'Weight is influenced by muscle, bone, hydration, genetics, age and many other factors. A formula cannot see where weight is carried, how someone feels, their health history or whether their habits are sustainable. People with higher muscle mass and some older adults may not be well described by standard ranges.'],
      ['Use measurements with care', 'Consider the result one conversation starter among many—not a score of your worth or a reason to pursue rapid weight change. If weight is affecting your health or wellbeing, talk with a clinician or registered dietitian who can consider your full history. Children, teens and pregnant people need different assessment methods and should not use adult reference ranges.'],
      ['About the formulas', 'The BMI-based range is derived by multiplying height in meters squared by each boundary value. The Devine equation produces a single estimate from height and a sex-based reference coefficient; it was not designed to define an ideal body or a universal health target. Different formulas can return different numbers for the same person. Their apparent precision should not be confused with individualized accuracy.'],
      ['Health is broader than weight', 'A clinician may consider blood pressure, lab tests, sleep, mobility, mental wellbeing, family history and many other measures alongside weight. Your health can improve through habits such as enjoyable movement, adequate rest and nourishing meals without reaching a particular scale value. If you discuss weight with a professional, you can ask to focus on health behaviors and goals that feel supportive and relevant to you.'],
      ['Be cautious with comparisons', 'Reference charts describe groups and cannot predict what a particular person should weigh. A result near a boundary is not a sudden change in health, and a single weigh-in can shift with hydration, meals and time of day. Avoid comparing your estimate to someone else’s. If you have a personal goal, it is safest to consider it with a qualified professional who can help prioritize wellbeing and sustainable care.'],
    ],
    faqs: [
      ['Is the “ideal” number a goal I should reach?', 'No. The reference is not a personalized goal. A healthcare professional can help interpret it in the context of your health and preferences.'],
      ['Why show both a range and a formula estimate?', 'The range communicates a broad BMI-based reference; the Devine formula offers another historical reference point. Neither is definitive.'],
      ['Can this tool tell if I am healthy?', 'No. Weight alone cannot determine health, and this tool does not diagnose or replace a professional assessment.'],
    ],
  },
  'bmi-calculator': {
    eyebrow: 'A SCREENING MEASURE',
    heading: 'See your BMI—and what it can and cannot tell you',
    intro: 'Body mass index (BMI) is calculated from weight and height. It is commonly used as a population-level screening measure, and this page places the result on a simple visual scale. BMI is not a direct measurement of body fat, fitness or overall health, and it should never be used on its own to diagnose a condition.',
    sections: [
      ['How the calculation works', 'The formula divides weight in kilograms by height in meters squared. For adults, commonly referenced categories are below 18.5, 18.5–24.9, 25–29.9 and 30 or higher. These boundaries are shown for orientation, not as individualized thresholds. The marker on the bar gives a visual location and is deliberately capped for unusually low or high values.'],
      ['Know the limitations', 'BMI does not distinguish fat from muscle or describe fat distribution. It may not represent risk equally across different ages, ancestries or body types. Pregnancy changes weight, and adult categories should not be applied to children, for whom clinicians use age- and sex-specific growth charts. A single calculation cannot capture blood pressure, lab results, activity, nutrition or wellbeing.'],
      ['What to do with the result', 'If the number raises questions, bring it to a healthcare professional and discuss the broader picture. They can interpret it alongside your history, measurements and goals. Avoid using BMI to judge yourself or others. If tracking body size feels distressing, it is reasonable to stop and ask for compassionate, evidence-informed support.'],
      ['Read the gauge carefully', 'The colored bar is a visual aid for common adult categories, not a risk scale or a personalized health rating. Its ends are capped so an extreme value remains visible; the marker position should not be read as a precise measure. A category cannot determine whether a person needs treatment, and a value near a boundary is not meaningfully different just because it falls on one side of a decimal.'],
      ['Questions for a clinician', 'You might ask whether BMI is useful for your situation, which other measures matter, and what health goals are realistic and meaningful. A clinician can explain how age, ancestry, body composition and medical history affect interpretation. If you are under 18 or pregnant, use professional guidance rather than adult categories. Numbers are most useful when they support thoughtful care, not shame or assumptions.'],
      ['Avoid using BMI to judge people', 'The measure was designed for population research and screening, not to define an individual’s appearance, ability or value. Bodies vary naturally, and health cannot be inferred from a glance or one number. If your result causes worry, you can set it aside and discuss your concerns in a supportive clinical setting. A healthcare professional can explain which measures are relevant and help put them in context.'],
    ],
    faqs: [
      ['What is a healthy BMI for adults?', 'The commonly referenced adult range is 18.5–24.9, but this is a screening reference, not a diagnosis or a complete health assessment.'],
      ['Is BMI appropriate for children?', 'Not with adult categories. Children and teens need age- and sex-specific growth charts interpreted by a qualified professional.'],
      ['Can athletes use BMI?', 'BMI may overestimate risk in people with higher muscle mass. A clinician can use more appropriate measures and health context.'],
    ],
  },
  'sleep-calculator': {
    eyebrow: 'REST, NOT PERFECTION',
    heading: 'Work backward from wake-up time to plan a wind-down',
    intro: 'Sleep cycles are often described as lasting around 90 minutes, but the length and pattern of sleep stages vary between people and across the night. This planner counts backward in 90-minute blocks and adds 15 minutes as an estimated time to fall asleep. Use the suggestions as gentle reminders, not a guarantee of how you will sleep.',
    sections: [
      ['What the suggested times mean', 'The schedule offers bedtimes for four, five or six approximate cycles before your chosen wake-up time. The extra 15 minutes represents a rough settling-in period; many people need more or less time. Six cycles may resemble a typical adult night, but personal sleep requirements vary and the cycle model is a simplification.'],
      ['Support a regular routine', 'A consistent wake-up time, a relaxing pre-bed routine and a comfortable, quiet sleeping environment can support good sleep habits. Light, caffeine, stress, work schedules, health and medications can all affect sleep. If a suggested bedtime is unrealistic, it is more helpful to choose a sustainable routine than to force a precise cycle calculation.'],
      ['When sleep needs attention', 'Persistent trouble falling or staying asleep, loud snoring, gasping, severe daytime sleepiness or sleep that affects daily life can warrant professional advice. A calculator cannot diagnose sleep disorders. Talk with a clinician about ongoing symptoms; seek urgent care for emergencies or severe breathing problems.'],
      ['Cycles are a model, not a timer', 'Sleep is made of changing stages, and people do not move through identical blocks with a fixed duration each night. The 90-minute idea is an average used to build easy-to-read suggestions; it cannot predict exactly when you will wake naturally or whether you will feel rested. A nighttime wake-up is normal for many people and does not mean a cycle has failed.'],
      ['Choose enough opportunity to sleep', 'A bedtime suggestion only helps if it leaves enough room for the sleep you need and fits your schedule. Adults often need at least seven hours of regular sleep, while needs differ by age and individual. If your schedule requires an earlier bedtime than feels possible, small routine changes may be more realistic than trying to optimize cycle timing. Bring persistent fatigue or sleep symptoms to a healthcare professional.'],
      ['Adjust the suggestion to your life', 'The best bedtime is one you can usually maintain while allowing enough time to rest. Shift a routine gradually if a large change feels difficult, and consider how late meals, evening light, caffeine or work shifts affect you. The calculator cannot see your sleep history or predict how rested you will feel in the morning. Use its times as optional prompts, then pay attention to how you feel and seek advice if problems continue.'],
    ],
    faqs: [
      ['Are sleep cycles exactly 90 minutes?', 'No. Ninety minutes is an approximation. Cycle lengths vary between people and from one part of the night to another.'],
      ['How much sleep do adults need?', 'Many adults do best with at least seven hours regularly, but individual needs vary. Ask a clinician if you are persistently tired despite adequate time in bed.'],
      ['What if it takes me longer than 15 minutes to fall asleep?', 'Adjust the suggested bedtime to your experience. If difficulty sleeping is persistent or affects your day, seek professional guidance.'],
    ],
  },
}

const pageMeta = {
  '/': ['DailyFit & Wellness | Simple health calculators', 'Friendly, free wellness calculators for everyday estimates—calories, macros, water, healthy weight, BMI and sleep.'],
  '/about': ['About | DailyFit & Wellness', 'Meet the creator of DailyFit & Wellness and learn about this independent wellness resource.'],
  '/contact': ['Contact | DailyFit & Wellness', 'Contact the DailyFit & Wellness team with questions or feedback.'],
  '/privacy': ['Privacy Policy | DailyFit & Wellness', 'Read how DailyFit & Wellness handles calculator inputs, cookies and advertising.'],
  '/disclaimer': ['Medical Disclaimer | DailyFit & Wellness', 'Important medical disclaimer: wellness calculator results are informational only, not medical advice.'],
}

function useSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const tool = tools.find((item) => `/${item.slug}` === pathname)
    const [title, description] = tool
      ? [`${tool.name} | DailyFit & Wellness`, `${tool.description} Free online estimate from DailyFit & Wellness.`]
      : pageMeta[pathname] || ['Page not found | DailyFit & Wellness', 'Explore free wellness calculators and guides.']
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = description
  }, [pathname])
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="DailyFit home">
          <span className="brand-mark"><Activity size={18} strokeWidth={2.6} /></span>
          <span>dailyfit<span className="brand-dot">.</span></span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <a href={`${import.meta.env.BASE_URL}#calculators`} onClick={() => setMenuOpen(false)}>Calculators <ChevronDown size={14} /></a>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
        </nav>
        <Link className="header-cta" to="/disclaimer">Health disclaimer <ArrowUpRight size={15} /></Link>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark"><Activity size={18} strokeWidth={2.6} /></span>
          <span>dailyfit<span className="brand-dot">.</span></span>
        </Link>
        <p>Small, thoughtful tools for your everyday wellbeing.</p>
        <div className="footer-links">
          <Link to="/about">About</Link><Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link><Link to="/disclaimer">Disclaimer</Link>
        </div>
      </div>
      <div className="footer-bottom"><span>© DailyFit & Wellness</span><span>Made for a healthier relationship with your numbers.</span></div>
    </footer>
  )
}

function Layout() {
  useSeo()
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {tools.map((tool) => <Route key={tool.slug} path={`/${tool.slug}`} element={<ToolPage tool={tool} />} />)}
          <Route path="/about" element={<InfoPage page="about" />} />
          <Route path="/contact" element={<InfoPage page="contact" />} />
          <Route path="/privacy" element={<InfoPage page="privacy" />} />
          <Route path="/disclaimer" element={<InfoPage page="disclaimer" />} />
          <Route path="*" element={<InfoPage page="not-found" />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY WELLNESS TOOLKIT</div>
          <h1>Feel good about<br />the <span>little things.</span></h1>
          <p className="hero-description">Simple, science-informed tools to help you understand your body and build feel-good habits—one day at a time.</p>
          <div className="hero-actions"><a className="button button-primary" href="#calculators">Explore the tools <ArrowRight size={17} /></a><Link className="button button-quiet" to="/about"><UserRound size={16} /> Meet the creator</Link></div>
          <div className="hero-note"><ShieldCheck size={16} /> Private by design · Your numbers stay in your browser</div>
        </div>
        <div className="hero-art" aria-label="Illustration of a healthy daily routine">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-sun" />
          <div className="hero-card hero-water"><span className="tiny-icon blue"><Droplets size={17} /></span><span><b>Stay hydrated</b><small>One sip at a time</small></span><span className="mini-check"><Check size={13} /></span></div>
          <div className="hero-card hero-sleep"><span className="tiny-icon purple"><Moon size={16} /></span><span><b>Rest well</b><small>Make room for you</small></span></div>
          <div className="hero-person"><div className="person-hair" /><div className="person-head" /><div className="person-neck" /><div className="person-body" /><div className="person-arm" /><div className="person-leg leg-left" /><div className="person-leg leg-right" /><div className="person-shoe shoe-left" /><div className="person-shoe shoe-right" /></div>
          <div className="hero-plant"><i /><i /><i /><span /></div>
          <span className="hero-sparkle sparkle-a">✳</span><span className="hero-sparkle sparkle-b">✦</span>
          <div className="hero-caption">A little more balanced, every day.</div>
        </div>
      </section>
      <section className="trust-strip">
        <div><span className="trust-icon"><Sparkles size={17} /></span><span><b>Easy to use</b><small>Clear answers, no overwhelm</small></span></div>
        <div><span className="trust-icon"><ShieldCheck size={17} /></span><span><b>Private by design</b><small>Your details stay on your device</small></span></div>
        <div><span className="trust-icon"><Heart size={17} /></span><span><b>Made with care</b><small>Helpful context, not judgment</small></span></div>
      </section>
      <section className="tools-section" id="calculators">
        <div className="section-heading"><div><div className="eyebrow">A TOOL FOR EVERY LITTLE QUESTION</div><h2>Your wellness, <span>made simpler.</span></h2></div><p>Pick a starting point. Every estimate comes with context to help you use it wisely.</p></div>
        <div className="tool-grid">{tools.map((tool, index) => <ToolCard key={tool.slug} tool={tool} index={index} />)}</div>
      </section>
      <section className="creator-strip">
        <CreatorAvatar />
        <div className="creator-copy"><div className="eyebrow">A NOTE FROM THE CREATOR</div><h2>Hi, I’m Nabi Bakhsh Shahani.</h2><p>BS IT graduate, web app developer and content creator. I built DailyFit to make everyday wellness information feel a little more approachable.</p></div>
        <Link className="button button-outline" to="/about">My story <ArrowRight size={16} /></Link>
      </section>
      <DisclaimerBanner />
    </>
  )
}

function CreatorAvatar({ large = false }) {
  const [imageAvailable, setImageAvailable] = useState(true)
  return (
    <div className={`creator-avatar${large ? ' creator-avatar-large' : ''}`}>
      NB
      {imageAvailable && <img className="creator-photo" src={`${import.meta.env.BASE_URL}nabi-bakhsh-shahani.jpg`} alt="Nabi Bakhsh Shahani" onError={() => setImageAvailable(false)} />}
      {!large && <span className="avatar-status" />}
    </div>
  )
}

function ToolCard({ tool, index }) {
  const Icon = tool.icon
  return (
    <Link to={`/${tool.slug}`} className={`tool-card ${tool.color}`}>
      <span className="tool-card-top"><span className="tool-icon"><Icon size={20} /></span><ArrowUpRight size={17} className="tool-arrow" /></span>
      <span className="tool-number">0{index + 1} / WELLNESS TOOL</span>
      <h3>{tool.name}</h3><p>{tool.description}</p>
      <span className="tool-card-bottom"><span>{tool.metric}</span><span className="tool-cta">Try it <ArrowRight size={14} /></span></span>
    </Link>
  )
}

function ToolPage({ tool }) {
  const Icon = tool.icon
  const guide = guideCopy[tool.slug]
  return (
    <div className="tool-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><a href={`${import.meta.env.BASE_URL}#calculators`}>Calculators</a><span>/</span><span>{tool.name}</span></div>
      <section className="tool-page-heading">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> FREE WELLNESS TOOL</div><h1>{tool.name}<span className="heading-period">.</span></h1><p>{tool.description} Add your details to see an estimate tailored to you.</p></div>
        <span className={`page-icon ${tool.color}`}><Icon size={25} /></span>
      </section>
      <Calculator slug={tool.slug} />
      <section className="guide-section">
        <div className="guide-heading"><div className="eyebrow">{guide.eyebrow}</div><h2>{guide.heading}</h2><p>{guide.intro}</p></div>
        <div className="guide-contents">{guide.sections.map(([title, body], index) => <article className="guide-block" key={title}><span className="guide-index">0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
        <div className="faq-section"><div className="eyebrow">GOOD QUESTIONS</div><h2>Frequently asked questions</h2>{guide.faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div>
      </section>
      <DisclaimerBanner />
      <section className="more-tools"><div><div className="eyebrow">KEEP EXPLORING</div><h2>A little more support, if you need it.</h2></div><div className="more-tool-links">{tools.filter((item) => item.slug !== tool.slug).slice(0, 3).map((item) => <Link key={item.slug} to={`/${item.slug}`}>{item.name}<ArrowUpRight size={15} /></Link>)}</div></section>
    </div>
  )
}

function NumberField({ label, value, onChange, min = 1, max, step = 1, suffix }) {
  return <label className="field"><span>{label}</span><span className="field-input-wrap"><input type="number" min={min} max={max} step={step} value={value} onChange={(event) => onChange(event.target.value)} /><span>{suffix}</span></span></label>
}

const initialInputs = { age: '30', sex: 'female', weight: '68', height: '165', activity: '1.375', exercise: '30', wake: '07:00' }

function Calculator({ slug }) {
  const [inputs, setInputs] = useState(initialInputs)
  const [unit, setUnit] = useState('metric')
  const [resultVisible, setResultVisible] = useState(true)
  const update = (key, value) => {
    setInputs((current) => ({ ...current, [key]: value }))
    setResultVisible(false)
  }
  const setUnits = (next) => {
    if (next === unit) return
    const weight = Number(inputs.weight)
    const height = Number(inputs.height)
    setInputs((current) => ({
      ...current,
      weight: String(next === 'imperial' ? Math.round(weight * 2.20462) : Math.round(weight / 2.20462)),
      height: String(next === 'imperial' ? Math.round(height / 2.54) : Math.round(height * 2.54)),
    }))
    setUnit(next)
    setResultVisible(false)
  }
  const weightKg = Number(inputs.weight) / (unit === 'imperial' ? 2.20462 : 1)
  const heightCm = Number(inputs.height) / (unit === 'imperial' ? 0.393701 : 1)
  const age = Number(inputs.age)
  const validBody = Number.isFinite(weightKg) && weightKg >= 20 && weightKg <= 350 && Number.isFinite(heightCm) && heightCm >= 100 && heightCm <= 250
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (inputs.sex === 'male' ? 5 : -161)
  const tdee = bmr * Number(inputs.activity)
  const bmi = weightKg / ((heightCm / 100) ** 2)
  const calorieTargets = { maintenance: Math.round(tdee), loss: Math.round(tdee - 300), gain: Math.round(tdee + 250) }
  const macroCalories = calorieTargets.maintenance
  const macro = { protein: Math.round(macroCalories * 0.3 / 4), carbs: Math.round(macroCalories * 0.4 / 4), fats: Math.round(macroCalories * 0.3 / 9) }
  const waterLiters = weightKg * 0.035 + (Number(inputs.exercise) / 60) * 0.35
  const heightM = heightCm / 100
  const lowHealthy = 18.5 * heightM * heightM
  const highHealthy = 24.9 * heightM * heightM
  const heightInches = heightCm / 2.54
  const devine = (inputs.sex === 'male' ? 50 : 45.5) + 2.3 * Math.max(0, heightInches - 60)
  const bmiPosition = Math.max(0, Math.min(100, ((bmi - 15) / (40 - 15)) * 100))
  const [wakeHour, wakeMinute] = inputs.wake.split(':').map(Number)
  const bedtimes = [6, 5, 4].map((cycles) => {
    const minutes = ((wakeHour * 60 + wakeMinute - cycles * 90 - 15) % 1440 + 1440) % 1440
    return { cycles, time: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}` }
  })
  const showBodyFields = ['calorie-calculator', 'macro-calculator', 'water-calculator', 'ideal-weight-calculator', 'bmi-calculator'].includes(slug)
  const useCalories = ['calorie-calculator', 'macro-calculator'].includes(slug)
  const exerciseMinutes = Number(inputs.exercise)
  const wakeTimeValid = /^\d{2}:\d{2}$/.test(inputs.wake)
  const valid = slug === 'sleep-calculator'
    ? wakeTimeValid
    : validBody && (slug === 'water-calculator'
      ? Number.isFinite(exerciseMinutes) && exerciseMinutes >= 0 && exerciseMinutes <= 600
      : age >= 15 && age <= 100 && Number.isFinite(tdee) && tdee > 0)
  const isImperial = unit === 'imperial'
  const useSex = ['calorie-calculator', 'macro-calculator', 'ideal-weight-calculator'].includes(slug)

  return (
    <section className="calculator-card">
      <div className="calculator-form">
        <div className="calculator-card-heading"><div><span className="eyebrow">YOUR QUICK ESTIMATE</span><h2>Let’s make it personal.</h2></div><span className="calculator-status"><i /> READY IN SECONDS</span></div>
        {showBodyFields && <div className="unit-toggle" role="group" aria-label="Measurement units"><button className={unit === 'metric' ? 'active' : ''} onClick={() => setUnits('metric')}>Metric</button><button className={unit === 'imperial' ? 'active' : ''} onClick={() => setUnits('imperial')}>Imperial</button></div>}
        <div className="form-grid">
          {slug === 'sleep-calculator' ? <label className="field field-wide"><span>What time do you need to wake up?</span><span className="field-input-wrap"><input type="time" value={inputs.wake} onChange={(event) => update('wake', event.target.value)} /></span></label> : <>
            {useCalories && <NumberField label="Age" value={inputs.age} onChange={(value) => update('age', value)} min="15" max="100" suffix="years" />}
            {useSex && <label className="field"><span>{useCalories ? 'Sex used for formula' : 'Sex for reference formula'}</span><span className="field-input-wrap select-wrap"><select value={inputs.sex} onChange={(event) => update('sex', event.target.value)}><option value="female">Female</option><option value="male">Male</option></select><ChevronDown size={16} /></span></label>}
            <NumberField label="Weight" value={inputs.weight} onChange={(value) => update('weight', value)} min="1" max={isImperial ? '700' : '320'} step="0.1" suffix={isImperial ? 'lb' : 'kg'} />
            <NumberField label="Height" value={inputs.height} onChange={(value) => update('height', value)} min="1" max={isImperial ? '100' : '250'} step="0.1" suffix={isImperial ? 'in' : 'cm'} />
            {useCalories && <label className="field field-wide"><span>Typical activity level</span><span className="field-input-wrap select-wrap"><select value={inputs.activity} onChange={(event) => update('activity', event.target.value)}><option value="1.2">Mostly sitting — little planned exercise</option><option value="1.375">Light activity — 1 to 3 days per week</option><option value="1.55">Moderate — 3 to 5 days per week</option><option value="1.725">Very active — 6 to 7 days per week</option><option value="1.9">Highly active — physical job or intense training</option></select><ChevronDown size={16} /></span></label>}
            {slug === 'water-calculator' && <NumberField label="Daily exercise" value={inputs.exercise} onChange={(value) => update('exercise', value)} min="0" max="600" suffix="min" />}
          </>}
        </div>
        <p className="form-hint"><Info size={14} /> This estimate is for general information. It is not a substitute for personal medical advice.</p>
        <button className="button button-primary calculate-button" onClick={() => setResultVisible(true)}>Update my estimate <ArrowRight size={17} /></button>
      </div>
      <div className="calculator-result">
        <div className="result-topline"><span>YOUR ESTIMATE</span><span className="result-live"><i /> LIVE</span></div>
        {!valid || !resultVisible ? <div className="result-empty"><Info size={22} /><h3>{!valid ? 'Check your details' : 'Ready when you are'}</h3><p>{!valid ? 'Enter realistic values for the information requested to see an estimate.' : 'Update your estimate to see the result with your latest details.'}</p></div> :
          slug === 'calorie-calculator' ? <CalorieResults targets={calorieTargets} /> :
            slug === 'macro-calculator' ? <MacroResults calories={macroCalories} macro={macro} /> :
              slug === 'water-calculator' ? <WaterResults liters={waterLiters} /> :
                slug === 'ideal-weight-calculator' ? <IdealResults low={lowHealthy} high={highHealthy} devine={devine} weight={weightKg} unit={isImperial ? 'lb' : 'kg'} /> :
                  slug === 'bmi-calculator' ? <BmiResults bmi={bmi} position={bmiPosition} /> : <SleepResults bedtimes={bedtimes} />}
        {valid && <p className="result-footnote"><ShieldCheck size={14} /> For education only · Not medical advice</p>}
      </div>
    </section>
  )
}

function CalorieResults({ targets }) {
  return <div className="results-content"><span className="result-label">ESTIMATED MAINTENANCE</span><div className="result-number">{targets.maintenance.toLocaleString()}<small> kcal / day</small></div><p className="result-subtitle">A starting point for your everyday energy needs.</p><div className="target-list"><div><span className="target-icon loss"><ArrowDown size={15} /></span><span><b>Gentle loss</b><small>Approx. 300 kcal below</small></span><strong>{targets.loss.toLocaleString()}</strong></div><div><span className="target-icon gain"><ArrowUpRight size={15} /></span><span><b>Gentle gain</b><small>Approx. 250 kcal above</small></span><strong>{targets.gain.toLocaleString()}</strong></div></div></div>
}
function MacroResults({ calories, macro }) {
  return <div className="results-content"><span className="result-label">A BALANCED STARTING SPLIT</span><div className="result-number">{calories.toLocaleString()}<small> kcal / day</small></div><p className="result-subtitle">Approximate daily grams from a 30 / 40 / 30 split.</p><div className="macro-bars"><div><span>Protein <b>{macro.protein}g</b></span><i><em style={{ width: '30%' }} /></i></div><div><span>Carbohydrates <b>{macro.carbs}g</b></span><i><em style={{ width: '40%' }} /></i></div><div><span>Fat <b>{macro.fats}g</b></span><i><em style={{ width: '30%' }} /></i></div></div><div className="macro-pills"><span><b>{macro.protein}g</b> protein</span><span><b>{macro.carbs}g</b> carbs</span><span><b>{macro.fats}g</b> fats</span></div></div>
}
function WaterResults({ liters }) {
  const glasses = Math.round(liters / 0.25)
  return <div className="results-content"><span className="result-label">DAILY FLUID ESTIMATE</span><div className="result-number">{liters.toFixed(1)}<small> liters / day</small></div><p className="result-subtitle">That’s about {glasses} glasses of 250 ml each.</p><div className="water-visual">{Array.from({ length: 8 }, (_, index) => <span key={index} className={index < Math.round(Math.min(8, liters / 0.25)) ? 'filled' : ''}><Droplets size={15} /></span>)}</div><div className="result-tip"><Waves size={17} /><span>Spread fluids through the day and listen to your thirst.</span></div></div>
}
function IdealResults({ low, high, devine, weight, unit }) {
  const convert = (kg) => unit === 'lb' ? kg * 2.20462 : kg
  return <div className="results-content"><span className="result-label">HEIGHT-BASED REFERENCE</span><div className="result-number result-range">{convert(low).toFixed(1)}–{convert(high).toFixed(1)}<small> {unit}</small></div><p className="result-subtitle">Broad adult healthy BMI reference range.</p><div className="ideal-compare"><span>Your entered weight</span><b>{convert(weight).toFixed(1)} {unit}</b></div><div className="ideal-compare"><span>Devine formula reference</span><b>{convert(devine).toFixed(1)} {unit}</b></div><p className="result-small-note">Formulas do not account for body composition or personal health.</p></div>
}
function BmiResults({ bmi, position }) {
  const category = bmi < 18.5 ? 'Below reference' : bmi < 25 ? 'Within reference' : bmi < 30 ? 'Above reference' : 'Higher reference'
  return <div className="results-content"><span className="result-label">YOUR BODY MASS INDEX</span><div className="result-number">{bmi.toFixed(1)}<small> BMI</small></div><span className="bmi-category">{category}</span><div className="bmi-gauge"><div className="bmi-bands"><i /><i /><i /><i /></div><span className="bmi-marker" style={{ left: `${position}%` }} /></div><div className="gauge-labels"><span>Under</span><span>Reference</span><span>Higher</span></div><p className="result-small-note">Adult screening categories only. BMI is not a diagnosis.</p></div>
}
function SleepResults({ bedtimes }) {
  return <div className="results-content"><span className="result-label">SUGGESTED BEDTIMES</span><div className="sleep-list">{bedtimes.map((item, index) => <div className={index === 0 ? 'sleep-recommended' : ''} key={item.cycles}><span className="sleep-time">{item.time}</span><span><b>{item.cycles} sleep cycles</b><small>{item.cycles * 1.5} hours asleep + settling time</small></span>{index === 0 && <span className="sleep-best">BEST FIT</span>}</div>)}</div><p className="result-subtitle sleep-caption"><Clock3 size={15} /> Includes an estimated 15 minutes to fall asleep.</p></div>
}

function DisclaimerBanner() {
  return <aside className="disclaimer-banner"><span className="disclaimer-icon"><ShieldCheck size={20} /></span><div><b>A gentle reminder: these are estimates, not medical advice.</b><p>Everyone’s body and health are different. Talk with a qualified healthcare professional about personal concerns.</p></div><Link to="/disclaimer">Read our disclaimer <ArrowRight size={15} /></Link></aside>
}

function InfoPage({ page }) {
  if (page === 'not-found') return <div className="info-page"><div className="eyebrow">404 / LOST YOUR WAY?</div><h1>That page wandered off.</h1><p>Let’s get you back to your wellness toolkit.</p><Link className="button button-primary" to="/">Back to home <ArrowRight size={16} /></Link></div>
  if (page === 'about') return <div className="info-page">
    <div className="eyebrow">ABOUT DAILYFIT</div><h1>Wellness tools, with a little more <span>heart.</span></h1>
    <p className="info-lead">DailyFit & Wellness is a small, independent project with a simple idea: everyday health information should feel clear, kind and easy to explore.</p>
    <div className="about-profile"><CreatorAvatar large /><div><div className="eyebrow">MEET THE CREATOR</div><h2>Nabi Bakhsh Shahani</h2><p>I’m a BS IT graduate, web app developer and content creator. I enjoy making useful digital experiences and approachable content. I created DailyFit as a friendly place to explore general wellness estimates—without judgment and with clear reminders about their limits.</p><p className="profile-note"><Info size={15} /> The uploaded image wasn’t available in the project files. Add it as <code>public/nabi-bakhsh-shahani.jpg</code> to replace this monogram.</p></div></div>
    <div className="info-callout"><Sparkles size={18} /><span><b>Our approach</b><br />Clear calculations, privacy-first interactions and practical context. Nothing here replaces care from a qualified health professional.</span></div>
    <p>We aim to use straightforward methods and explain what a number does—and does not—mean. Calculator inputs are processed in your browser and are not sent to a server. Our educational pages are general information, not personal recommendations.</p>
    <Link className="button button-primary" to="/">Explore the calculators <ArrowRight size={16} /></Link>
  </div>
  if (page === 'contact') return <div className="info-page"><div className="eyebrow">WE’RE LISTENING</div><h1>Have a thought to <span>share?</span></h1><p className="info-lead">Questions, corrections and ideas for making these tools clearer are welcome.</p><div className="contact-card"><span className="info-card-icon"><Mail size={20} /></span><h2>Get in touch</h2><p>This project does not yet have a connected contact inbox. To publish the site, add your preferred email address here or connect a form service.</p><p className="profile-note"><Info size={15} /> Contact form delivery has not been configured; no message is sent from this page.</p></div><Link className="text-link" to="/about">More about Nabi and this project <ArrowRight size={15} /></Link></div>
  if (page === 'privacy') return <div className="info-page legal-page"><div className="eyebrow">THE DETAILS</div><h1>Privacy <span>policy.</span></h1><p className="info-lead">Last updated: December 2026</p><h2>Calculator information</h2><p>Calculator values are used locally in your browser to show estimates. This project does not send those values to a server or store them in an account. Avoid entering information you do not want processed on your device.</p><h2>Cookies, analytics and advertising</h2><p>This starter version does not include analytics or advertising scripts. If advertising such as Google AdSense is enabled in the future, third-party vendors may use cookies or similar technologies to serve, measure or personalize ads. The policy should be reviewed and updated before those services are activated, including any consent choices required in your region.</p><h2>External links</h2><p>Links to other websites are provided for convenience. Their privacy practices are governed by their own policies.</p><h2>Contact</h2><p>There is not yet a contact inbox configured for this project. See the <Link to="/contact">contact page</Link> for launch setup information.</p><Link className="text-link" to="/disclaimer">Read the medical disclaimer <ArrowRight size={15} /></Link></div>
  return <div className="info-page legal-page"><div className="eyebrow">PLEASE READ BEFORE USING</div><h1>Medical <span>disclaimer.</span></h1><p className="info-lead">DailyFit & Wellness calculators and educational content are for general informational and educational purposes only. They are not medical advice, diagnosis or treatment.</p><div className="medical-warning"><ShieldCheck size={21} /><p><b>These tools are not a substitute for professional medical advice.</b> Always seek the guidance of a qualified healthcare professional with questions about a medical condition or your health. Never disregard professional advice or delay seeking it because of something you read or calculated here.</p></div><h2>Estimates have limits</h2><p>Results are generated from simplified formulas and the information you enter. They can be inaccurate and may not reflect your personal needs, health history, body composition, medication, age or circumstances. A calculator cannot diagnose a condition or determine whether a particular target is safe for you.</p><h2>Seek individualized guidance</h2><p>Consult a physician or other qualified healthcare professional before making changes to eating, exercise, hydration or sleep routines—especially if you are pregnant, under 18, managing a medical condition, taking medication or recovering from an eating disorder. Follow any individualized instructions you have already received.</p><h2>Urgent concerns</h2><p>If you think you may be experiencing a medical emergency, contact your local emergency services immediately. Do not rely on this website for urgent care.</p></div>
}

function App() {
  const basename = import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL.replace(/\/$/, '')
  return <BrowserRouter basename={basename}><Layout /></BrowserRouter>
}

export default App

export interface BlogPost {
  slug: string;
  title: string;
  title_ur?: string;
  excerpt: string;
  excerpt_ur?: string;
  date: string;
  readingTime: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-safe-karachi',
    title: 'How to Choose the Right Safe for Your Home or Shop in Karachi',
    title_ur: 'کراچی میں اپنے گھر یا دکان کے لیے درست تجوری کا انتخاب کیسے کریں',
    excerpt:
      'A practical guide to selecting the right size, steel plate thickness, and locking mechanism for securing cash, jewelry, and documents.',
    excerpt_ur:
      'نقد رقم، زیورات اور دستاویزات کی حفاظت کے لیے تجوری کے سائز اور لاک کے درست انتخاب کا طریقہ۔',
    date: '2026-10-15',
    readingTime: '5 min read',
    content: [
      'Choosing the right safe is one of the most critical security decisions for homeowners, shopkeepers, and commercial businesses in Karachi. With a wide variety of safe weights and locking systems available, selecting the ideal model requires evaluating what you are storing and where it will be placed.',
      '1. Inventory Your Valuables: Start by listing the items you intend to place inside. Standard home requirements usually involve cash, gold ornaments, property registries, birth certificates, and passports. For commercial shops, daily cash turnover, cheque books, and invoice ledgers take priority. Measure your largest single item (such as a legal-sized document folder) and add 25% to 30% extra capacity for future needs.',
      '2. Steel Thickness and Physical Weight: Weight is an essential deterrent against burglary. A heavy-duty iron safe that cannot be easily lifted or hauled away provides inherent security. Where a smaller domestic safe is necessary, ensure it includes anchor points to bolt the safe securely into a reinforced concrete floor or solid brick wall.',
      '3. Lock Mechanism Selection: Manual double-bitted key locks offer mechanical reliability with zero reliance on batteries. Digital keypads provide rapid access and the ability to change passwords anytime. For high-value cash deposits, mechanical combination dials offer time-tested durability.',
      '4. Custom Dimensions: Standard mass-produced safes often do not fit neatly into built-in bedroom wardrobes, under-stair spaces, or shop counter alcoves. Working with a local Karachi manufacturer allows you to order custom dimensions tailored to your exact architectural space.'
    ],
  },
  {
    slug: 'fire-resistant-vs-burglary-safes',
    title: 'Fire-Resistant vs. Burglary-Resistant Safes: What is the Difference?',
    title_ur: 'فائر ریزسٹنٹ اور چور سے محفوظ تجوریوں میں کیا فرق ہے؟',
    excerpt:
      'Understanding the critical engineering differences between thermal insulation and plate steel physical resistance.',
    excerpt_ur:
      'آگ سے محفوظ الماریوں اور وزنی اسٹیل تجوریوں کی ساخت اور کام کرنے کے طریقے کا تقابلی جائزہ۔',
    date: '2026-10-10',
    readingTime: '4 min read',
    content: [
      'A frequent point of confusion among buyers is assuming all steel safes protect equally against both fire and burglary. In reality, fire resistance and burglary deterrence require distinct engineering approaches.',
      'Burglary-Resistant Safes: These units prioritize solid metal thickness, hardened drill-resistant plates around the lock body, anti-pry door frames, and multiple heavy steel locking bolts that lock deep into the safe jambs. The primary objective is withstanding physical attacks from crowbars, sledgehammers, and cutting tools.',
      'Fire-Resistant Safes & Almirahs: Rather than solely relying on thick monolithic steel, fireproof almirahs feature a double-walled steel body filled with heat-retardant thermal insulating compounds. In the event of a fire, the insulating layer keeps the internal compartment below the combustion temperature of paper documents (approx 175°C / 350°F).',
      'Which One Do You Need? If your primary concern is safeguarding paper records, contracts, certificates, and accounting ledgers from accidental office fires, a fire-resistant almirah or document cabinet is essential. For cash, gold, and jewelry where criminal theft is the primary risk, prioritize a heavy-duty burglary-resistant safe with maximum steel gauge.'
    ],
  },
  {
    slug: 'staff-lockers-offices-schools-guide',
    title: 'Staff Lockers for Offices, Factories, and Schools: A Practical Guide',
    title_ur: 'دفاتر، فیکٹریوں اور اسکولوں کے لیے اسٹاف لاکرز کی خریداری کا گائیڈ',
    excerpt:
      'How to plan multi-compartment steel staff lockers, ventilation, compartment counts, and master keying for commercial operations.',
    excerpt_ur:
      'کمرشل اور صنعتی استعمال کے لیے ملٹی ڈور اسٹیل لاکرز کی تیاری اور تعداد کی مناسب منصوبہ بندی۔',
    date: '2026-10-05',
    readingTime: '6 min read',
    content: [
      'Providing personal storage for employees, healthcare staff, and students is a necessity across modern commercial facilities in Karachi. Steel lockers maintain cleanliness, prevent workplace pilferage, and promote organizational discipline.',
      'Compartment Configurations: The standard configurations range from 2-door and 4-door units up to 12-door and 18-door multi-tier lockers. For shift workers carrying heavy gear or uniform changes, 2-tier or full-height lockers provide hanging hooks. For personal phones, lunch boxes, and wallets, compact 6-door or 12-door lockers maximize floor space.',
      'Ventilation and Airflow: Industrial facilities require airflow to keep uniforms fresh. Look for louvers or perforation patterns stamped directly into the steel doors, ensuring air circulation without sacrificing privacy.',
      'Locking Systems: Facilities can choose between built-in cam locks with master keys (enabling management access in emergency situations) or heavy padlock hasps where staff provide their own padlocks.',
      'Ordering in Bulk: Custom manufacturers like Pakistan Iron Safe Works fabricate multi-compartment locker banks to fit designated changing room measurements, ensuring no dead space along your walls.'
    ],
  },
];

export function getBlogPosts(): BlogPost[] {
  return blogPosts;
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

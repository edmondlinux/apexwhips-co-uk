export interface BuyContentCard {
  title: string;
  text: string;
}

export interface BuyContentTable {
  headers: string[];
  rows: string[][];
}

export interface BuyContentSection {
  title: string;
  paragraphs?: string[];
  points?: string[];
  cards?: BuyContentCard[];
  table?: BuyContentTable;
}

export interface BuyContentFaq {
  q: string;
  a: string;
}

export interface BuyContentLink {
  href: string;
  label: string;
}

export interface BuyContentSource {
  label: string;
  url: string;
}

export type BuyContentCategory =
  | 'product'
  | 'comparison'
  | 'equipment'
  | 'guide'
  | 'recipe'
  | 'sustainability'
  | 'business'
  | 'safety';

export interface BuyContentPage {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  category: BuyContentCategory;
  eyebrow: string;
  heading: string;
  accent: string;
  intro: string;
  notice?: string;
  sections: BuyContentSection[];
  faqs: BuyContentFaq[];
  related: BuyContentLink[];
  sources?: BuyContentSource[];
  cta?: {
    heading: string;
    text: string;
    label: string;
  };
}

export const BUY_CONTENT_PAGES: BuyContentPage[] = [
  {
    slug: 'cream-deluxe',
    title: 'Buy Cream Deluxe UK | 666g & 2kg Culinary N2O Guide',
    description:
      'Compare Cream Deluxe 666g and 2kg food-grade N2O cylinders for professional culinary use, including sizes, compatibility, bulk supply and UK delivery.',
    keywords: [
      'buy cream deluxe uk',
      'cream deluxe 666g',
      'cream deluxe 2kg',
      'cream deluxe gold',
      'cream deluxe black cobra',
      'cream deluxe cream chargers',
      'cream deluxe delivery',
      'cream deluxe wholesale',
    ],
    category: 'product',
    eyebrow: 'Cream Deluxe buying guide',
    heading: 'CREAM DELUXE',
    accent: 'CULINARY N2O',
    intro:
      'Cream Deluxe is a large-format cream-charger range used in professional kitchens, dessert businesses and catering operations. This guide explains the common formats, the equipment required and what to confirm before ordering.',
    notice:
      'Food-grade nitrous oxide is supplied only for legitimate food and beverage preparation. Availability, specification and compatibility should be confirmed before purchase.',
    sections: [
      {
        title: 'Cream Deluxe formats explained',
        paragraphs: [
          'Cream Deluxe is commonly sold in mid-size cylinders around 666g and larger 2kg formats. Product names and finishes can vary by distributor, so use the printed capacity, valve specification and batch documentation—not colour alone—to identify the exact cylinder.',
          'The right size depends on throughput. A smaller cylinder is easier to handle and suits intermittent service; a 2kg format reduces changeovers in a high-volume kitchen but needs appropriate storage and handling space.',
        ],
        table: {
          headers: ['Format', 'Typical fit', 'Check before ordering'],
          rows: [
            ['666g cylinder', 'Cafés, dessert shops and mobile catering', 'Valve, regulator and hose compatibility'],
            ['2kg cylinder', 'High-throughput commercial production', 'Storage, regulator rating and delivery handling'],
            ['Case or trade order', 'Recurring business supply', 'Exact SKU, quantity, documentation and lead time'],
          ],
        },
      },
      {
        title: 'What a professional setup requires',
        cards: [
          { title: 'Compatible regulator', text: 'Match the regulator connection and working range to the exact cylinder specification.' },
          { title: 'Rated hose and whipper', text: 'Use manufacturer-approved food-contact equipment designed for pressurised culinary service.' },
          { title: 'Cold, strained ingredients', text: 'Chilled, smooth mixtures produce more consistent cream, foam and espuma results.' },
          { title: 'Safe storage', text: 'Keep cylinders secured, cool, dry and away from heat, impact and unauthorised access.' },
        ],
      },
      {
        title: 'Choosing a Cream Deluxe supplier',
        points: [
          'Confirm the precise capacity and variant rather than relying on a generic product name.',
          'Ask for food-grade product documentation and traceable batch information.',
          'Check whether the regulator or hose is included; do not assume different brands use identical fittings.',
          'For trade supply, compare delivered cost, lead time and replacement policy—not unit price alone.',
        ],
      },
    ],
    faqs: [
      { q: 'What sizes does Cream Deluxe come in?', a: 'The range commonly includes cylinders around 666g and larger 2kg formats, but variants differ. Confirm the printed capacity and specification for the exact product being offered.' },
      { q: 'Does Cream Deluxe work with a SmartWhip regulator?', a: 'Do not assume compatibility from cylinder size alone. Match the valve thread, regulator rating and hose connection to the manufacturer specification before connecting equipment.' },
      { q: 'Can businesses order Cream Deluxe in bulk?', a: 'Case and trade quantities may be available. A business quote should identify the exact SKU, quantity, documentation, delivered price and expected lead time.' },
      { q: 'What is Cream Deluxe used for?', a: 'Its legitimate uses include whipping cream, culinary foams, espumas and food or beverage infusions with suitable professional equipment.' },
    ],
    related: [
      { href: '/buy/compare', label: 'Compare cream-charger brands' },
      { href: '/buy/cream-charger-sizes', label: 'Compare cylinder sizes' },
      { href: '/buy/cream-charger-regulator-compatibility', label: 'Regulator compatibility guide' },
      { href: '/buy/wholesale', label: 'Wholesale and bulk supply' },
    ],
    cta: {
      heading: 'Check Cream Deluxe availability',
      text: 'Tell our team the format, quantity and delivery area you need. We will confirm the exact product and availability before an order is accepted.',
      label: 'Check culinary stock',
    },
  },
  {
    slug: 'goldwhip',
    title: 'Buy GoldWhip UK | Culinary Cream-Charger Guide',
    description:
      'GoldWhip culinary cream-charger guide covering available formats, professional equipment, food-grade documentation, compatibility and trade enquiries.',
    keywords: [
      'buy goldwhip uk',
      'goldwhip cream charger',
      'goldwhip 640g',
      'goldwhip cylinder',
      'goldwhip delivery',
      'goldwhip wholesale',
    ],
    category: 'product',
    eyebrow: 'GoldWhip buying guide',
    heading: 'GOLDWHIP',
    accent: 'FOR PROFESSIONAL KITCHENS',
    intro:
      'GoldWhip is one of several large-format culinary N2O brands available to UK food-service buyers. Use this page to compare format, equipment requirements and supplier evidence before choosing it over another brand.',
    notice:
      'GoldWhip availability changes by hub and format. Confirm the exact cylinder, documentation and intended culinary use before ordering.',
    sections: [
      {
        title: 'When GoldWhip is worth considering',
        paragraphs: [
          'For most professional buyers, reliable stock, correct fittings and traceable food-grade documentation matter more than the label on the cylinder. GoldWhip can be a practical alternative when its format fits the equipment already used by a kitchen.',
          'Do not compare brands using headline capacity alone. Include regulator compatibility, delivered price, changeover frequency and supplier support in the decision.',
        ],
      },
      {
        title: 'Pre-order checklist',
        cards: [
          { title: 'Exact capacity', text: 'Confirm the grams of N2O and full product designation shown on the cylinder.' },
          { title: 'Valve and regulator', text: 'Verify the connection against the regulator manufacturer documentation.' },
          { title: 'Food-grade evidence', text: 'Ask for current product and batch information appropriate for food service.' },
          { title: 'Business logistics', text: 'Confirm quantity, delivery window, storage needs and returns process.' },
        ],
      },
      {
        title: 'GoldWhip versus other brands',
        points: [
          'Choose on verified specification and compatibility, not packaging style.',
          'Compare availability and delivered cost at the quantity your kitchen actually uses.',
          'Avoid changing brand mid-service unless the regulator and workflow have been checked.',
          'Keep invoices, product labels and food-safety documentation with business records.',
        ],
      },
    ],
    faqs: [
      { q: 'Is GoldWhip the same as SmartWhip?', a: 'They are separate brands. Even when capacities look similar, buyers should compare the exact cylinder specification, valve and documentation.' },
      { q: 'Is GoldWhip available in the UK?', a: 'Availability varies by supplier and location. Confirm the exact format and delivery area before relying on it for service.' },
      { q: 'Can GoldWhip be used for catering?', a: 'Food-grade products can be used for legitimate culinary preparation with compatible professional equipment and the manufacturer instructions.' },
      { q: 'Can I order GoldWhip wholesale?', a: 'Trade availability depends on current stock and format. Request a quote that states the exact SKU, case quantity and delivery terms.' },
    ],
    related: [
      { href: '/buy/compare', label: 'SmartWhip vs FastGas vs Cream Deluxe' },
      { href: '/buy/best-cream-chargers-uk', label: 'Best cream chargers UK guide' },
      { href: '/buy/cream-charger-sizes', label: 'Cylinder-size guide' },
    ],
    cta: {
      heading: 'Ask about GoldWhip stock',
      text: 'Share your business use, preferred format, quantity and delivery area so the team can confirm an appropriate culinary product.',
      label: 'Check culinary stock',
    },
  },
  {
    slug: 'cream-charger-sizes',
    title: 'Cream Charger Sizes UK | 8g vs 640g vs 2kg',
    description:
      'Compare 8g, 580g, 640g, 666g, 670g and 2kg cream-charger formats by workflow, equipment, storage and professional culinary use.',
    keywords: [
      'cream charger sizes',
      '8g vs 640g cream chargers',
      '580g vs 640g',
      '640g vs 670g',
      '640g vs 2kg',
      'large n2o cylinders',
      'cream charger tank sizes',
    ],
    category: 'comparison',
    eyebrow: 'Size comparison',
    heading: 'CREAM CHARGER SIZES',
    accent: '8G TO 2KG',
    intro:
      'Cream chargers range from small single-use cartridges to large cylinders for continuous professional service. The best size is the one that matches your real throughput, equipment and storage—not simply the largest available option.',
    sections: [
      {
        title: 'Formats at a glance',
        table: {
          headers: ['Format', 'Best suited to', 'Equipment and workflow'],
          rows: [
            ['8g cartridge', 'Occasional or low-volume preparation', 'Standard cartridge holder; simple changeovers'],
            ['580g–670g cylinder', 'Cafés, dessert shops and caterers', 'Compatible regulator and hose; fewer interruptions'],
            ['2kg cylinder', 'High-throughput commercial production', 'Rated regulator, secure storage and planned handling'],
          ],
        },
        paragraphs: [
          'Capacities such as 640g, 666g and 670g sit in the same general workflow category but are not automatically interchangeable. The valve, regulator and supplier documentation still need to match.',
        ],
      },
      {
        title: 'How to choose the right size',
        cards: [
          { title: 'Daily output', text: 'Estimate how much finished cream, foam or infusion the kitchen produces on a normal and peak day.' },
          { title: 'Changeover cost', text: 'Larger cylinders reduce interruptions but increase handling and storage requirements.' },
          { title: 'Equipment fit', text: 'Confirm the exact valve, regulator, hose and dispenser combination before purchase.' },
          { title: 'Waste and recycling', text: 'Plan a compliant route for empty cartridges or cylinders before increasing volume.' },
        ],
      },
      {
        title: 'Avoid false yield comparisons',
        paragraphs: [
          'A simple grams-to-cartridges conversion describes gas capacity, not finished portions. Real yield changes with recipe, temperature, fat content, dispenser volume, regulator setting and operator technique.',
          'For purchasing decisions, run a measured kitchen trial: record the input volume, acceptable finished portions and gas used. That produces a defensible cost-per-serving figure for your own operation.',
        ],
      },
    ],
    faqs: [
      { q: 'Is a 2kg cylinder better than a 640g cylinder?', a: 'Only for operations that benefit from fewer changeovers and can store and handle the larger cylinder safely. Lower-volume kitchens may prefer a smaller, easier format.' },
      { q: 'Are 640g, 666g and 670g cylinders interchangeable?', a: 'Not necessarily. Similar capacity does not prove valve or regulator compatibility. Check the exact product specification.' },
      { q: 'How many 8g chargers equal 640g?', a: 'A simple capacity calculation gives 80 times 8g, but that does not guarantee 80 identical kitchen servings because real-world losses and recipes vary.' },
      { q: 'Which size is best for a café?', a: 'It depends on daily drinks and desserts, peak service, storage and equipment. A measured trial is more reliable than a generic recommendation.' },
    ],
    related: [
      { href: '/buy/how-many-cream-chargers-do-i-need', label: 'Calculate kitchen requirements' },
      { href: '/buy/cream-charger-regulator-compatibility', label: 'Regulator compatibility' },
      { href: '/buy/compare', label: 'Compare brands' },
    ],
    cta: {
      heading: 'Choose a format for your kitchen',
      text: 'Tell us your equipment, daily output and delivery area. The team can confirm which currently available culinary format fits those requirements.',
      label: 'Discuss culinary supply',
    },
  },
  {
    slug: 'best-cream-chargers-uk',
    title: 'Best Cream Chargers UK | How Professional Buyers Compare',
    description:
      'A practical UK guide to comparing SmartWhip, FastGas, Cream Deluxe and GoldWhip using compatibility, documentation, supply and cost criteria.',
    keywords: [
      'best cream chargers uk',
      'best n2o cream charger',
      'best smartwhip alternative',
      'cream charger brand comparison',
      'best cream chargers for catering',
      'best value cream chargers',
    ],
    category: 'comparison',
    eyebrow: 'Professional buyer guide',
    heading: 'BEST CREAM CHARGERS',
    accent: 'FOR UK FOOD SERVICE',
    intro:
      'There is no responsible one-brand answer for every kitchen. The best cream charger is the verified food-grade product that fits your equipment, service volume, documentation needs and supply schedule.',
    sections: [
      {
        title: 'The criteria that actually matter',
        cards: [
          { title: 'Documented food use', text: 'Use traceable products with current labels and supplier information appropriate to food preparation.' },
          { title: 'Equipment compatibility', text: 'Match the valve, regulator, hose and dispenser to manufacturer specifications.' },
          { title: 'Reliable availability', text: 'A consistent supply plan matters more than a small one-off price difference.' },
          { title: 'Total operating cost', text: 'Include delivery, changeovers, waste, support and staff time—not only cylinder price.' },
        ],
      },
      {
        title: 'Brand positioning in practical terms',
        table: {
          headers: ['Brand', 'Common reason to shortlist', 'What to verify'],
          rows: [
            ['SmartWhip', 'Recognised large-format range and broad awareness', 'Exact size, fitting and genuine product evidence'],
            ['FastGas', '670g and larger-format professional range', 'Variant, regulator and authenticity markers'],
            ['Cream Deluxe', 'Multiple formats and variants', 'Precise SKU, valve and documentation'],
            ['GoldWhip', 'Alternative supply option', 'Availability, exact capacity and compatibility'],
          ],
        },
      },
      {
        title: 'A defensible buying process',
        points: [
          'Write down the kitchen use, daily output and current equipment before comparing brands.',
          'Request like-for-like quotes for the same capacity and delivered quantity.',
          'Verify product labels and fittings rather than relying on marketing claims.',
          'Trial one approved format during a normal service and record yield and changeover time.',
          'Keep a second verified supply option for business continuity.',
        ],
      },
    ],
    faqs: [
      { q: 'Is SmartWhip better than FastGas?', a: 'Neither is universally better. The decision depends on the exact products, compatibility, documentation, availability and delivered cost for your kitchen.' },
      { q: 'What is the best-value cream charger?', a: 'Best value is the lowest reliable cost per accepted serving, including delivery, waste and staff time—not necessarily the lowest unit price.' },
      { q: 'Which cream charger is best for catering?', a: 'Choose a format that reduces changeovers without creating handling or storage problems, and keep documentation suitable for professional food service.' },
      { q: 'Should I switch brands when one is cheaper?', a: 'Only after checking fittings, specifications and supplier evidence. A small saving is not worthwhile if it disrupts equipment or service.' },
    ],
    related: [
      { href: '/buy/compare', label: 'Brand comparison' },
      { href: '/buy/cream-charger-sizes', label: 'Size comparison' },
      { href: '/buy/cream-deluxe', label: 'Cream Deluxe guide' },
      { href: '/buy/fast-gas', label: 'FastGas guide' },
    ],
    cta: {
      heading: 'Compare current culinary options',
      text: 'Share your equipment, format and order quantity. The team can confirm which verified options are currently available for your area.',
      label: 'Compare culinary stock',
    },
  },
  {
    slug: 'cream-charger-regulator-compatibility',
    title: 'Cream Charger Regulator Compatibility | UK Guide',
    description:
      'Understand SmartWhip, FastGas and Cream Deluxe regulator compatibility, valve threads, hoses, pressure ratings and safe culinary setup checks.',
    keywords: [
      'cream charger regulator',
      'smartwhip regulator',
      'fastgas regulator',
      'n2o pressure regulator',
      'm10x1 cream charger regulator',
      'cream charger hose',
      'regulator compatibility',
    ],
    category: 'equipment',
    eyebrow: 'Equipment compatibility',
    heading: 'REGULATORS, HOSES',
    accent: '& SAFE COMPATIBILITY',
    intro:
      'A cylinder, regulator, hose and whipper form one pressurised system. Similar-looking cylinders are not proof of compatibility, so every connection and pressure rating must be checked against the exact manufacturer documentation.',
    notice:
      'Never force a fitting, improvise an adaptor or connect unknown components. If specifications cannot be verified, stop and ask the equipment manufacturer or a competent supplier.',
    sections: [
      {
        title: 'Four compatibility checks',
        cards: [
          { title: 'Valve connection', text: 'The regulator inlet must match the cylinder valve specification exactly.' },
          { title: 'Pressure rating', text: 'Every component must be rated for the operating conditions stated by its manufacturer.' },
          { title: 'Food-contact pathway', text: 'Hoses, seals and dispensers used with food must be suitable, clean and undamaged.' },
          { title: 'Condition and traceability', text: 'Do not use corroded, modified, leaking or unidentifiable components.' },
        ],
      },
      {
        title: 'Safe setup sequence',
        points: [
          'Read the cylinder, regulator and dispenser manuals before assembly.',
          'Confirm valves are closed and inspect threads, seals and hose condition.',
          'Secure the cylinder upright so it cannot fall or be struck.',
          'Connect only hand-tightened or tool-tightened fittings as the manufacturer specifies.',
          'Open and pressurise slowly while checking for abnormal sound, smell, frost or leakage.',
          'If anything appears wrong, close the valve, isolate the equipment and seek qualified advice.',
        ],
      },
      {
        title: 'Brand names do not guarantee fit',
        paragraphs: [
          'Terms such as SmartWhip regulator or FastGas regulator are useful search phrases, but buyers still need the model-level specification. Brands can sell different sizes or generations, and third-party listings can use inconsistent names.',
          'Record the cylinder designation, valve or thread, regulator model, hose type and dispenser model. That equipment list makes repeat ordering safer and reduces costly guesswork.',
        ],
      },
    ],
    faqs: [
      { q: 'Do all cream-charger cylinders use the same regulator?', a: 'No. Capacity and appearance do not prove compatibility. Match the exact valve and regulator specifications.' },
      { q: 'What does M10x1 mean?', a: 'It describes a metric thread size found on some equipment. The complete cylinder and regulator documentation must still confirm that the connection and pressure rating are appropriate.' },
      { q: 'Can I use an adaptor between brands?', a: 'Only use a manufacturer-approved component intended for the exact equipment. Do not improvise or force adaptors onto pressurised gas systems.' },
      { q: 'Why is my regulator leaking?', a: 'Possible causes include a damaged seal, cross-threading, a loose connection or incompatible components. Close the valve, isolate the system and follow the manufacturer troubleshooting process.' },
    ],
    related: [
      { href: '/buy/how-to-use-a-cream-whipper', label: 'How to use a cream whipper' },
      { href: '/buy/cream-whipper-troubleshooting', label: 'Troubleshooting guide' },
      { href: '/buy/cream-charger-sizes', label: 'Cylinder-size guide' },
      { href: '/buy/store-cream-chargers-safely', label: 'Safe storage guide' },
    ],
    cta: {
      heading: 'Confirm equipment before ordering',
      text: 'Send the team your cylinder and regulator model details. We will confirm what can be verified from the product information before supply.',
      label: 'Ask a compatibility question',
    },
  },
  {
    slug: 'how-many-cream-chargers-do-i-need',
    title: 'How Many Cream Chargers Do I Need? Yield & Cost Guide',
    description:
      'Estimate cream-charger requirements using recipe volume, service demand, equipment and measured yield instead of unreliable one-size-fits-all claims.',
    keywords: [
      'how many cream chargers do i need',
      'cream chargers per litre',
      'how much cream does one charger make',
      '640g cylinder yield',
      'cream charger cost per litre',
      'cream charger serving calculator',
    ],
    category: 'guide',
    eyebrow: 'Yield planning',
    heading: 'HOW MANY CHARGERS',
    accent: 'DOES YOUR KITCHEN NEED?',
    intro:
      'The useful answer comes from your own recipe and service data. A capacity conversion can estimate gas on paper, but only a measured kitchen trial reveals acceptable portions, waste and real cost per serving.',
    sections: [
      {
        title: 'Build a reliable estimate',
        table: {
          headers: ['Input', 'What to record', 'Why it matters'],
          rows: [
            ['Recipe batch', 'Liquid volume and ingredients', 'Fat, solids and stabilisers change aeration'],
            ['Equipment', 'Whipper size and charger system', 'Capacity and workflow affect losses'],
            ['Service demand', 'Normal and peak portions per day', 'Prevents under-buying or wasteful stock'],
            ['Trial result', 'Accepted portions from one measured batch', 'Creates your real yield figure'],
          ],
        },
      },
      {
        title: 'A simple planning formula',
        paragraphs: [
          'Daily batches needed = forecast accepted portions divided by accepted portions per trial batch. Add a modest operational buffer based on your own delivery reliability and peak variation, not an arbitrary internet percentage.',
          'For cost control, divide the delivered gas and ingredient cost used in the trial by accepted portions. Repeat the trial when the recipe, equipment or cylinder format changes.',
        ],
      },
      {
        title: 'Factors that reduce real yield',
        points: [
          'Warm ingredients or equipment that create unstable texture.',
          'Overfilled dispensers with insufficient headspace.',
          'Poorly strained mixtures that block the nozzle.',
          'Leaks, damaged seals or incompatible pressure equipment.',
          'Over-pressurising, inconsistent shaking or portions larger than specification.',
          'Product left in the dispenser at the end of service.',
        ],
      },
    ],
    faqs: [
      { q: 'How many 8g chargers are used per litre?', a: 'Follow the dispenser and recipe manufacturer instructions. Many standard recipes use one charger for a smaller dispenser batch, but equipment and mixture requirements vary.' },
      { q: 'How many 8g chargers equal 640g?', a: 'By nominal gas mass, 640 divided by 8 equals 80. That is a capacity comparison, not a guarantee of 80 identical batches or portions.' },
      { q: 'How do I calculate cost per portion?', a: 'Measure accepted portions from a controlled trial, then divide the delivered ingredient and gas cost used by that number.' },
      { q: 'Should I add extra stock for busy periods?', a: 'Use historic peak demand and actual supplier lead time to set a sensible buffer. Avoid speculative overstocking of pressurised cylinders.' },
    ],
    related: [
      { href: '/buy/cream-charger-sizes', label: 'Compare charger sizes' },
      { href: '/buy/cream-whipper-troubleshooting', label: 'Fix poor yield' },
      { href: '/buy/wholesale', label: 'Business supply guide' },
    ],
  },
  {
    slug: 'what-are-cream-chargers',
    title: 'What Are Cream Chargers? Complete UK Culinary Guide',
    description:
      'Learn what cream chargers are, why food-grade N2O is used, how dispensers work, common sizes, culinary uses, storage and responsible disposal.',
    keywords: [
      'what are cream chargers',
      'what is a cream charger',
      'how do cream chargers work',
      'what gas is in cream chargers',
      'what is n2o used for in cooking',
      'culinary n2o guide',
    ],
    category: 'guide',
    eyebrow: 'Culinary fundamentals',
    heading: 'WHAT ARE',
    accent: 'CREAM CHARGERS?',
    intro:
      'A cream charger is a pressurised container of food-grade nitrous oxide used with approved culinary equipment to aerate cream, foams and suitable mixtures. Formats range from small cartridges to larger cylinders for professional kitchens.',
    sections: [
      {
        title: 'How the culinary process works',
        paragraphs: [
          'Inside a closed whipper, nitrous oxide dissolves into a suitable chilled mixture under pressure. When the mixture is dispensed, pressure falls and the gas expands into fine bubbles, creating an aerated texture.',
          'Temperature, fat or stabiliser content, headspace, pressure and nozzle design all affect the final result. That is why the equipment and recipe instructions matter more than simply adding more gas.',
        ],
      },
      {
        title: 'Common culinary uses',
        cards: [
          { title: 'Whipped toppings', text: 'Creams for desserts, drinks and plated service.' },
          { title: 'Espumas and foams', text: 'Sweet or savoury preparations designed for a siphon.' },
          { title: 'Mousses and sauces', text: 'Aerated textures made from well-strained, suitable bases.' },
          { title: 'Rapid infusions', text: 'Controlled flavour extraction used by trained food and beverage teams.' },
        ],
      },
      {
        title: 'What responsible ownership includes',
        points: [
          'Buy a food-grade product from a supplier that verifies legitimate use.',
          'Use only compatible, manufacturer-approved culinary equipment.',
          'Keep pressurised containers cool, dry, secured and away from children.',
          'Train staff on setup, cleaning, storage and emergency isolation.',
          'Ensure containers are empty and follow local rules for recycling or disposal.',
        ],
      },
    ],
    faqs: [
      { q: 'What gas is inside cream chargers?', a: 'Culinary cream chargers contain food-grade nitrous oxide, also identified as N2O or the food additive E942.' },
      { q: 'Are cream chargers the same as soda chargers?', a: 'No. Soda chargers commonly use carbon dioxide, which behaves differently and is intended for carbonation rather than whipping cream.' },
      { q: 'What sizes are available?', a: 'Common formats include small 8g cartridges and larger professional cylinders around 580g–670g or 2kg.' },
      { q: 'Are cream chargers reusable?', a: 'Small cartridges and many large culinary cylinders are not refillable by the user. Follow the product instructions and use an appropriate empty-container recycling route.' },
    ],
    related: [
      { href: '/buy/n2o-vs-co2', label: 'N2O vs CO2' },
      { href: '/buy/how-to-use-a-cream-whipper', label: 'Using a cream whipper' },
      { href: '/buy/cream-charger-sizes', label: 'Cream-charger sizes' },
      { href: '/buy/recycle-cream-chargers', label: 'Recycling guide' },
    ],
  },
  {
    slug: 'n2o-vs-co2',
    title: 'N2O vs CO2 Chargers | Which Gas for Whipped Cream?',
    description:
      'Compare nitrous oxide and carbon dioxide cartridges for culinary use, including whipping, foams, carbonation, taste and equipment compatibility.',
    keywords: [
      'n2o vs co2 cream chargers',
      'nitrous oxide vs carbon dioxide',
      'cream chargers vs soda chargers',
      'can co2 whip cream',
      'n2o vs n2',
      'which gas for whipped cream',
    ],
    category: 'comparison',
    eyebrow: 'Culinary gas comparison',
    heading: 'N2O VS CO2',
    accent: 'WHICH GAS DOES WHAT?',
    intro:
      'Nitrous oxide and carbon dioxide can both appear in small food-service cartridges, but they create different results. N2O is used for aeration and culinary foams; CO2 is used primarily for carbonation.',
    sections: [
      {
        title: 'The practical difference',
        table: {
          headers: ['Property', 'N2O', 'CO2'],
          rows: [
            ['Primary culinary role', 'Whipping, foams and suitable infusions', 'Carbonating water and beverages'],
            ['Taste effect', 'Generally neutral in intended food use', 'Creates acidity and a carbonated bite'],
            ['Typical equipment', 'Cream whipper or culinary siphon', 'Soda siphon or carbonation system'],
            ['Best-known result', 'Fine aerated texture', 'Fizz and dissolved carbonation'],
          ],
        },
      },
      {
        title: 'Why N2O is used for whipped cream',
        paragraphs: [
          'Nitrous oxide dissolves into suitable fat-containing mixtures under pressure and expands when dispensed, producing fine bubbles without the sharp acidity associated with dissolved carbon dioxide.',
          'CO2 reacts with water in a mixture to form carbonic acid. That behaviour is useful in sparkling drinks but can create an undesirable sour, fizzy result in dairy cream.',
        ],
      },
      {
        title: 'Do not choose by cartridge appearance',
        points: [
          'Read the gas label and equipment manual every time.',
          'Do not place a cartridge into equipment unless the manufacturer approves that gas and format.',
          'Keep N2O, CO2 and N2 stock clearly separated in a professional storeroom.',
          'Train staff on the difference so the wrong gas is not used during service.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I use CO2 to whip cream?', a: 'CO2 is intended for carbonation and can make dairy taste acidic or fizzy. Use the gas and cartridge specified by the cream-whipper manufacturer.' },
      { q: 'Are cream chargers and soda chargers interchangeable?', a: 'No. Even if cartridges look similar, the gas, device and intended result differ. Follow the equipment specification.' },
      { q: 'Is N2 the same as N2O?', a: 'No. N2 is nitrogen; N2O is nitrous oxide. They have different properties and equipment uses.' },
      { q: 'Which gas is used for cocktail foam?', a: 'Many cream-whipper foam recipes specify food-grade N2O, but the recipe and device instructions must be followed.' },
    ],
    related: [
      { href: '/buy/what-are-cream-chargers', label: 'Cream-charger basics' },
      { href: '/buy/cocktail-foam-recipes', label: 'Cocktail foam guide' },
      { href: '/buy/food-grade-nitrous-oxide-e942', label: 'Food-grade N2O and E942' },
    ],
  },
  {
    slug: 'cream-whipper-troubleshooting',
    title: 'Cream Whipper Not Working? Troubleshooting Guide',
    description:
      'Diagnose a cream whipper that is not dispensing, leaks gas, produces runny cream, will not pierce a charger or has a blocked nozzle.',
    keywords: [
      'cream whipper not working',
      'whipped cream dispenser not dispensing',
      'cream whipper leaking gas',
      'whipped cream too runny',
      'cream charger not piercing',
      'cream siphon troubleshooting',
    ],
    category: 'equipment',
    eyebrow: 'Kitchen troubleshooting',
    heading: 'CREAM WHIPPER',
    accent: 'TROUBLESHOOTING',
    intro:
      'Most cream-whipper failures come from temperature, overfilling, blocked ingredients, seals or incompatible equipment. Start with the safest checks and never dismantle a dispenser while it may still be pressurised.',
    notice:
      'If a vessel is damaged, leaking continuously, frozen abnormally or cannot be depressurised using the manufacturer procedure, isolate it and contact the manufacturer or a competent technician.',
    sections: [
      {
        title: 'Symptom-to-cause guide',
        table: {
          headers: ['Symptom', 'Common checks', 'Safe next step'],
          rows: [
            ['Runny or flat output', 'Temperature, fat content, fill level, shaking', 'Chill and repeat the approved recipe process'],
            ['No product dispenses', 'Orientation, blockage, pressure status', 'Follow the manual depressurising and cleaning steps'],
            ['Gas leaks at the head', 'Gasket seating, damage, cross-threading', 'Close/isolate; replace only approved parts'],
            ['Charger does not pierce', 'Holder alignment and cartridge type', 'Stop; verify the device and cartridge specification'],
          ],
        },
      },
      {
        title: 'Safe diagnostic order',
        points: [
          'Stop service and read the model-specific manual.',
          'Keep the dispenser pointed away from people and heat.',
          'Determine whether pressure may remain before loosening any component.',
          'Use only the approved pressure-release method.',
          'After depressurising, inspect the nozzle, gasket and threads for residue or damage.',
          'Clean, dry and reassemble only with approved parts.',
        ],
      },
      {
        title: 'Prevent repeat failures',
        cards: [
          { title: 'Strain mixtures', text: 'Seeds, pulp and unmelted solids are common causes of nozzle blockage.' },
          { title: 'Respect fill lines', text: 'Headspace is necessary for the gas and mixture to work correctly.' },
          { title: 'Keep seals clean', text: 'Inspect and clean removable gaskets according to the manufacturer schedule.' },
          { title: 'Record equipment', text: 'Keep the model, spare-part and charger specifications available to staff.' },
        ],
      },
    ],
    faqs: [
      { q: 'Why is my whipped cream watery?', a: 'Common reasons include warm ingredients, low fat content, overfilling, insufficient shaking or an unsuitable recipe.' },
      { q: 'Why does my dispenser leak gas?', a: 'A dirty or damaged gasket, loose head, cross-threaded part or incompatible component may be responsible. Isolate the unit and follow its manual.' },
      { q: 'Can I open a blocked whipper?', a: 'Not until it has been fully depressurised using the manufacturer-approved procedure. A blocked dispenser can still contain pressure.' },
      { q: 'Can I replace the gasket with a generic seal?', a: 'Use only a manufacturer-approved spare part for the exact model.' },
    ],
    related: [
      { href: '/buy/how-to-use-a-cream-whipper', label: 'Cream-whipper instructions' },
      { href: '/buy/cream-charger-regulator-compatibility', label: 'Compatibility checks' },
      { href: '/buy/how-many-cream-chargers-do-i-need', label: 'Improve measured yield' },
    ],
  },
  {
    slug: 'cream-charger-recipes',
    title: 'Cream Charger Recipes | Whipper Ideas for UK Kitchens',
    description:
      'Explore whipped cream, mousse, savoury foam and dessert ideas designed for approved culinary whippers, with preparation and food-safety principles.',
    keywords: [
      'cream charger recipes',
      'whipped cream dispenser recipes',
      'cream whipper recipes',
      'n2o recipes',
      'vanilla whipped cream',
      'cream charger mousse',
    ],
    category: 'recipe',
    eyebrow: 'Culinary recipe hub',
    heading: 'CREAM CHARGER',
    accent: 'RECIPE IDEAS',
    intro:
      'A culinary whipper can produce consistent toppings, mousses and foams when the mixture is cold, smooth and suited to the equipment. Use these concepts as starting points and follow your dispenser manufacturer instructions.',
    sections: [
      {
        title: 'Four useful recipe families',
        cards: [
          { title: 'Classic vanilla cream', text: 'Cold double cream, icing sugar, vanilla and a small pinch of salt, strained before filling.' },
          { title: 'Chocolate cream', text: 'A smooth chilled cocoa or chocolate base with no particles that could obstruct the nozzle.' },
          { title: 'Coffee topping', text: 'Cold coffee flavour blended into a stable cream base for desserts and drinks.' },
          { title: 'Savoury espuma', text: 'A well-strained vegetable, cheese or stock base stabilised for the intended serving temperature.' },
        ],
      },
      {
        title: 'A repeatable recipe workflow',
        points: [
          'Choose a recipe written for your whipper capacity and intended temperature.',
          'Dissolve sweeteners and smooth all ingredients before chilling.',
          'Pass the mixture through a fine sieve to protect the valve and nozzle.',
          'Fill only to the marked line and charge exactly as the manufacturer instructs.',
          'Label the dispenser with product, allergens, preparation time and use-by control.',
          'Keep dairy preparations refrigerated and clean the equipment after service.',
        ],
      },
      {
        title: 'Texture troubleshooting',
        table: {
          headers: ['Result', 'Likely issue', 'Adjustment'],
          rows: [
            ['Too runny', 'Mixture too warm or not enough structure', 'Chill fully and review recipe ratios'],
            ['Too stiff', 'Too much fat/stabiliser or excessive agitation', 'Reduce structure and follow shake guidance'],
            ['Uneven flow', 'Particles or incomplete mixing', 'Blend and strain more carefully'],
            ['Collapses quickly', 'Recipe lacks stability or is served too warm', 'Use a tested recipe and control temperature'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Can I put any liquid in a cream whipper?', a: 'No. The mixture must suit the device, temperature and nozzle. Avoid particles, unsafe temperatures and recipes not designed for pressurised equipment.' },
      { q: 'Can I make vegan whipped cream?', a: 'Yes, with a tested high-fat plant-based recipe suitable for a culinary whipper. Results vary significantly by product.' },
      { q: 'Why should I strain the mixture?', a: 'Straining removes particles that can obstruct the valve or nozzle and helps create a consistent texture.' },
      { q: 'How long can charged cream be stored?', a: 'Follow the recipe, food-safety plan and manufacturer instructions. Keep dairy refrigerated and use conservative, documented time controls.' },
    ],
    related: [
      { href: '/buy/cocktail-foam-recipes', label: 'Cocktail foam recipes' },
      { href: '/buy/espuma-and-molecular-gastronomy', label: 'Espuma and molecular gastronomy' },
      { href: '/buy/cream-whipper-troubleshooting', label: 'Troubleshoot a whipper' },
    ],
  },
  {
    slug: 'cocktail-foam-recipes',
    title: 'Cocktail Foam Recipes | Culinary Whipper Guide',
    description:
      'Create stable cocktail foams for professional drinks using tested bases, proper straining, cold preparation, allergen controls and approved culinary equipment.',
    keywords: [
      'cocktail foam recipes',
      'espresso martini foam',
      'cocktail foam with cream whipper',
      'n2o cocktail foam',
      'stable cocktail foam',
      'bar foam recipes',
    ],
    category: 'recipe',
    eyebrow: 'Drinks and garnish guide',
    heading: 'COCKTAIL FOAMS',
    accent: 'WITH A CULINARY WHIPPER',
    intro:
      'A good cocktail foam should be stable enough to sit on the drink, light enough to sip through and consistent across a full service. The base recipe, temperature, filtration and food-safety controls are more important than extra pressure.',
    sections: [
      {
        title: 'Choose the right foam structure',
        cards: [
          { title: 'Cream-based', text: 'Rich, stable toppings for coffee, dessert and after-dinner drinks.' },
          { title: 'Egg-white based', text: 'Light structure with strict allergen, hygiene and storage controls.' },
          { title: 'Plant-based', text: 'Aquafaba or specialist stabiliser recipes for dairy-free menus.' },
          { title: 'Fruit or tea foam', text: 'A clarified, strained base balanced with an appropriate stabiliser.' },
        ],
      },
      {
        title: 'Professional method',
        points: [
          'Start with a tested recipe written for a culinary whipper.',
          'Cool hot ingredients completely before they enter cold-service equipment.',
          'Blend until smooth, then pass the mixture through a fine sieve.',
          'Fill to the marked line and follow the device charging instructions exactly.',
          'Test one portion for flow, flavour and stability before opening service.',
          'Label allergens, preparation time and storage controls clearly.',
        ],
      },
      {
        title: 'Recipe concepts for a menu trial',
        table: {
          headers: ['Concept', 'Base direction', 'Best pairing'],
          rows: [
            ['Espresso cream foam', 'Cold coffee and a stable cream base', 'Espresso martini or iced coffee'],
            ['Citrus tea foam', 'Clarified tea, citrus and tested stabiliser', 'Light highballs and alcohol-free serves'],
            ['Vanilla oat foam', 'Barista oat base and vanilla', 'Coffee cocktails and zero-proof drinks'],
            ['Spiced fruit foam', 'Fine-strained fruit base with controlled acidity', 'Tropical or seasonal menus'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Why does cocktail foam collapse?', a: 'The recipe may lack structure, be too warm, contain too much alcohol or acid, or have been dispensed without enough resting time. Use a tested formula and controlled trial.' },
      { q: 'Can a cocktail foam be dairy-free?', a: 'Yes. Tested aquafaba, oat or specialist-stabiliser recipes can work, with clear allergen and cross-contact controls.' },
      { q: 'Why is my foam too thick to drink through?', a: 'The base may contain too much fat or stabiliser. Adjust the recipe rather than increasing pressure.' },
      { q: 'Can hot liquid go into a cream whipper?', a: 'Only if the exact device is rated for hot preparation and the recipe follows the manufacturer temperature limits.' },
    ],
    related: [
      { href: '/buy/cream-charger-recipes', label: 'Cream-charger recipe hub' },
      { href: '/buy/espuma-and-molecular-gastronomy', label: 'Espuma techniques' },
      { href: '/buy/cream-chargers-for-bars', label: 'Cream chargers for bars' },
    ],
  },
  {
    slug: 'espuma-and-molecular-gastronomy',
    title: 'Espuma Recipes & Molecular Gastronomy with N2O',
    description:
      'A culinary guide to sweet and savoury espumas, mousses and rapid infusions using tested recipes, approved siphons and food-grade N2O.',
    keywords: [
      'espuma recipes',
      'savoury foam recipes',
      'molecular gastronomy foam',
      'n2o espuma',
      'culinary foams',
      'rapid infusion with n2o',
    ],
    category: 'recipe',
    eyebrow: 'Modern culinary techniques',
    heading: 'ESPUMAS &',
    accent: 'MOLECULAR GASTRONOMY',
    intro:
      'Espuma is a broad name for an aerated preparation served from a culinary siphon. Successful versions balance flavour, viscosity, temperature and a stabilising structure while remaining smooth enough to pass safely through the equipment.',
    sections: [
      {
        title: 'Three techniques to understand',
        cards: [
          { title: 'Cold espuma', text: 'Cream, fruit, yoghurt or clarified savoury bases prepared and held under chilled controls.' },
          { title: 'Warm espuma', text: 'Recipes used only in siphons explicitly rated for the specified temperature range.' },
          { title: 'Rapid infusion', text: 'A controlled flavour-extraction technique for trained kitchen or bar teams using a validated process.' },
          { title: 'Aerated mousse', text: 'A richer preparation whose fat, protein or stabiliser creates a spoonable texture.' },
        ],
      },
      {
        title: 'Designing an espuma base',
        points: [
          'Start with the target flavour and serving temperature.',
          'Choose a structure appropriate to the recipe, such as fat, gelatine or a tested hydrocolloid.',
          'Blend thoroughly and strain through a fine sieve or suitable filter.',
          'Use precise weights and document the recipe for repeatability.',
          'Test flow and holding stability before placing the preparation on a menu.',
          'Apply normal allergen, chilling, reheating and cleaning controls.',
        ],
      },
      {
        title: 'Common causes of failure',
        table: {
          headers: ['Problem', 'Likely cause', 'Better approach'],
          rows: [
            ['Blocked nozzle', 'Particles, fibres or set gel', 'Clarify and strain the base more carefully'],
            ['Foam disappears', 'Insufficient structure or wrong temperature', 'Rebalance with a tested recipe'],
            ['Rubbery texture', 'Too much stabiliser', 'Reduce stabiliser and measure precisely'],
            ['Inconsistent batches', 'Volume measures or changing ingredients', 'Use weights and a controlled specification'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'What is the difference between foam and espuma?', a: 'Espuma commonly refers to a siphon-dispensed culinary foam. Foam is the broader category and can be produced by several techniques.' },
      { q: 'Do all espumas need cream?', a: 'No. Recipes can use stock, fruit, vegetables, yoghurt or other bases with a suitable stabilising structure.' },
      { q: 'Can I make a warm espuma?', a: 'Only with a recipe and device approved for that temperature. Never heat equipment beyond the manufacturer limit.' },
      { q: 'Why must an espuma base be strained?', a: 'Even small particles can obstruct the siphon valve or nozzle and create unsafe retained pressure.' },
    ],
    related: [
      { href: '/buy/cream-charger-recipes', label: 'Recipe hub' },
      { href: '/buy/cocktail-foam-recipes', label: 'Cocktail foams' },
      { href: '/buy/cream-whipper-troubleshooting', label: 'Siphon troubleshooting' },
    ],
  },
  {
    slug: 'recycle-cream-chargers',
    title: 'How to Recycle Cream Chargers & Empty N2O Cylinders',
    description:
      'Responsible UK guidance for checking, separating and recycling empty cream-charger cartridges and larger culinary N2O cylinders through approved local routes.',
    keywords: [
      'how to recycle cream chargers',
      'cream charger disposal',
      'dispose of n2o canister',
      'recycle smartwhip cylinder',
      'empty cream charger recycling',
      'large cylinder disposal',
    ],
    category: 'sustainability',
    eyebrow: 'Responsible disposal',
    heading: 'RECYCLE CREAM CHARGERS',
    accent: 'THE SAFE WAY',
    intro:
      'Steel cartridges and cylinders may be recyclable, but pressurised containers need special care. The container must be empty through its intended culinary use, and the local council, waste contractor or metal recycler must accept that format.',
    notice:
      'Never puncture, crush, cut, burn or place a container into recycling while it may contain pressure. Local acceptance rules vary, especially for larger cylinders.',
    sections: [
      {
        title: 'Responsible disposal workflow',
        points: [
          'Use the product fully through its approved culinary equipment and normal process.',
          'Follow the manufacturer procedure for determining that the container is empty.',
          'Keep empty containers separate from unused or uncertain stock.',
          'Check the council recycling-centre or licensed waste-contractor rules for gas containers.',
          'Tell the recycler exactly what the container held and its size.',
          'Retain business waste-transfer records where applicable.',
        ],
      },
      {
        title: 'Small cartridges versus large cylinders',
        table: {
          headers: ['Container', 'Likely route', 'Important check'],
          rows: [
            ['Small steel cartridge', 'Council metal stream or household recycling centre', 'Must be empty and accepted locally'],
            ['Large disposable cylinder', 'Recycling centre, supplier route or licensed metal contractor', 'Declare it as a former pressurised gas container'],
            ['Unused or uncertain cylinder', 'Supplier or specialist hazardous/waste advice', 'Do not put it into general or mixed recycling'],
          ],
        },
      },
      {
        title: 'For cafés, bars and caterers',
        paragraphs: [
          'Commercial users should include empty cylinders in the site waste plan. Agree an accepted container type and collection method with the waste contractor before stock builds up.',
          'Store empties in a labelled, secure area away from live stock. Do not allow staff to throw cylinders into compactors, general waste or unverified mixed-recycling containers.',
        ],
      },
    ],
    faqs: [
      { q: 'Can cream chargers go in the recycling bin?', a: 'Some councils accept fully empty small steel cartridges; others require a recycling centre. Check the current rule for your local authority.' },
      { q: 'How do I know a cylinder is empty?', a: 'Use only the manufacturer process associated with the intended culinary equipment. Do not puncture or modify the container to test it.' },
      { q: 'Can large SmartWhip-style cylinders go in household recycling?', a: 'Do not assume they can. Ask the council recycling centre or an approved metal/waste contractor about former pressurised gas cylinders.' },
      { q: 'What should I do with an unused cylinder?', a: 'Keep it secured and contact the supplier or a specialist waste service. Do not vent, puncture or place it into general recycling.' },
    ],
    related: [
      { href: '/buy/store-cream-chargers-safely', label: 'Safe storage' },
      { href: '/buy/what-are-cream-chargers', label: 'Cream-charger basics' },
      { href: '/buy/cream-chargers-for-catering', label: 'Catering supply planning' },
    ],
  },
  {
    slug: 'store-cream-chargers-safely',
    title: 'How to Store Cream Chargers & N2O Cylinders Safely',
    description:
      'Storage guidance for culinary cream chargers and N2O cylinders covering heat, impact, security, stock rotation, separation and commercial procedures.',
    keywords: [
      'how to store cream chargers',
      'cream charger storage temperature',
      'n2o cylinder storage',
      'store smartwhip canisters',
      'cream charger shelf life',
      'pressurised canister safety',
    ],
    category: 'safety',
    eyebrow: 'Pressurised-container safety',
    heading: 'STORE CREAM CHARGERS',
    accent: 'COOL, DRY & SECURE',
    intro:
      'Cream chargers are pressurised containers. Safe storage protects the cylinder, preserves traceability and prevents access by children or anyone without a legitimate culinary reason to handle the product.',
    notice:
      'Always follow the label, safety data and manufacturer instructions for the exact product. Those limits override general guidance on this page.',
    sections: [
      {
        title: 'Core storage controls',
        cards: [
          { title: 'Temperature', text: 'Keep away from direct sun, heaters, hot vehicles and any temperature above the labelled limit.' },
          { title: 'Physical security', text: 'Store where cylinders cannot fall, roll, be struck or be handled by unauthorised people.' },
          { title: 'Dry conditions', text: 'Prevent moisture, corrosion and damage to labels or packaging.' },
          { title: 'Stock control', text: 'Keep batches identifiable and rotate stock using label dates and supplier records.' },
        ],
      },
      {
        title: 'Commercial storeroom checklist',
        points: [
          'Maintain a current inventory and nominated responsible person.',
          'Separate live, empty, damaged and returned containers clearly.',
          'Keep away from food contamination risks, ignition sources and incompatible materials.',
          'Post handling instructions and train staff on leaks, damage and emergency isolation.',
          'Inspect incoming deliveries before placing them into stock.',
          'Do not use a cylinder with corrosion, impact damage, missing labels or suspected leakage.',
        ],
      },
      {
        title: 'Transport is not storage',
        paragraphs: [
          'A parked vehicle can heat rapidly and is not a suitable long-term store. Plan delivery so products move promptly into a secure, ventilated location that follows the label requirements.',
          'For business quantities, obtain transport and handling advice appropriate to the product and shipment. Keep purchase and product documentation available to staff receiving the delivery.',
        ],
      },
    ],
    faqs: [
      { q: 'Can cream chargers be stored in a car?', a: 'A vehicle is not suitable long-term storage because temperature can rise quickly. Move products into compliant storage promptly.' },
      { q: 'Should cylinders be stored upright?', a: 'Follow the exact manufacturer instructions. Large cylinders should be secured so they cannot fall or roll.' },
      { q: 'Do cream chargers expire?', a: 'Use the label and batch information. Do not use stock with damaged packaging, corrosion, missing identification or a date outside the manufacturer guidance.' },
      { q: 'What should I do if a cylinder is damaged?', a: 'Do not use it. Isolate the area as appropriate and contact the supplier or emergency services according to the product safety information.' },
    ],
    related: [
      { href: '/buy/recycle-cream-chargers', label: 'Recycling and disposal' },
      { href: '/buy/cream-charger-regulator-compatibility', label: 'Equipment compatibility' },
      { href: '/buy/is-smartwhip-legal', label: 'UK legal guide' },
    ],
  },
  {
    slug: 'food-grade-nitrous-oxide-e942',
    title: 'Food-Grade Nitrous Oxide E942 | Culinary N2O Guide',
    description:
      'Understand food-grade nitrous oxide, the E942 designation, culinary functions, supplier documentation, traceability and responsible UK food-service purchasing.',
    keywords: [
      'food grade nitrous oxide e942',
      'e942 food additive',
      'culinary grade n2o',
      'food grade n2o purity',
      'n2o certification',
      'food safe n2o',
    ],
    category: 'guide',
    eyebrow: 'Food-service specification',
    heading: 'FOOD-GRADE N2O',
    accent: 'AND E942 EXPLAINED',
    intro:
      'E942 is the food-additive designation for nitrous oxide used in authorised food applications. Professional buyers should focus on an identifiable product, appropriate documentation, traceable supply and equipment intended for food preparation.',
    sections: [
      {
        title: 'What food-grade means in practice',
        paragraphs: [
          'A marketing phrase or cylinder colour is not enough to establish suitability. The product should be labelled for food use and supplied with information that allows a business to identify the manufacturer or responsible supplier, batch and intended application.',
          'Kitchen teams should keep this evidence with their food-safety records and ensure the gas-contact equipment is also suitable for food use.',
        ],
      },
      {
        title: 'Questions for a supplier',
        points: [
          'What is the exact product and manufacturer designation?',
          'Is the gas labelled for food use and identifiable as E942 where applicable?',
          'What batch, traceability and safety information accompanies it?',
          'Which regulator and equipment specification applies?',
          'How are damaged, rejected or empty cylinders handled?',
          'What checks are used to confirm legitimate culinary demand?',
        ],
      },
      {
        title: 'Legitimate culinary functions',
        cards: [
          { title: 'Whipping agent', text: 'Aerates suitable cream and dessert preparations.' },
          { title: 'Foaming agent', text: 'Creates controlled sweet and savoury culinary textures.' },
          { title: 'Packaging or processing', text: 'May have authorised food-production functions beyond retail whippers.' },
          { title: 'Professional infusion', text: 'Supports validated food or beverage processes using approved equipment.' },
        ],
      },
    ],
    faqs: [
      { q: 'What does E942 mean?', a: 'E942 is the food-additive identifier for nitrous oxide in authorised food applications.' },
      { q: 'Is every nitrous oxide cylinder food-grade?', a: 'No. Use only a clearly identified product supplied for food use with appropriate documentation.' },
      { q: 'Does food-grade mean it is safe to inhale?', a: 'No. Food-grade describes an authorised food-processing use; it does not make recreational inhalation lawful or safe.' },
      { q: 'What records should a food business keep?', a: 'Keep supplier, product, batch, invoice and relevant safety or food-use documentation according to the business food-safety system.' },
    ],
    related: [
      { href: '/buy/nitrous-oxide', label: 'Food-grade nitrous oxide' },
      { href: '/buy/is-smartwhip-legal', label: 'UK nitrous oxide law' },
      { href: '/buy/what-are-cream-chargers', label: 'Cream-charger guide' },
    ],
    sources: [
      { label: 'UK Government: nitrous oxide legitimate uses', url: 'https://www.gov.uk/government/publications/nitrous-oxide-ban/nitrous-oxide-ban-guidance' },
      { label: 'Food Safety Authority of Ireland: additives list', url: 'https://www.fsai.ie/enforcement-and-legislation/legislation/food-legislation/food-additives/additives-list' },
    ],
  },
  {
    slug: 'cream-chargers-for-catering',
    title: 'Cream Chargers for Catering | UK Business Supply Guide',
    description:
      'Plan culinary cream-charger supply for event catering, weddings and mobile kitchens using demand forecasts, compatible equipment, traceable stock and responsible delivery.',
    keywords: [
      'cream chargers for catering',
      'catering n2o supplier',
      'event catering cream chargers',
      'wedding catering cream chargers',
      'bulk cream chargers for caterers',
      'commercial kitchen n2o',
    ],
    category: 'business',
    eyebrow: 'Catering procurement',
    heading: 'CREAM CHARGERS',
    accent: 'FOR CATERERS',
    intro:
      'Event catering needs predictable output, mobile-safe logistics and a backup plan. Buy against the menu and guest forecast, standardise approved equipment and keep food-grade and delivery documentation with each job.',
    sections: [
      {
        title: 'Plan from portions, not cylinders',
        points: [
          'List every menu item that uses a whipper, foam or infusion.',
          'Run a measured yield trial using the actual event recipe and portion tool.',
          'Multiply accepted portions by the guest and service forecast.',
          'Add a buffer based on historic event variance and replacement lead time.',
          'Assign live and backup equipment before loading the vehicle.',
        ],
      },
      {
        title: 'Event-day controls',
        cards: [
          { title: 'Secure transport', text: 'Protect cylinders from heat, movement, impact and unauthorised access.' },
          { title: 'Cold chain', text: 'Keep dairy and prepared mixtures within the documented food-safety plan.' },
          { title: 'Trained operators', text: 'Limit setup, charging and cleaning to staff familiar with the exact equipment.' },
          { title: 'Return plan', text: 'Bring back live and empty stock for controlled storage and recycling.' },
        ],
      },
      {
        title: 'What a trade quote should state',
        table: {
          headers: ['Quote item', 'Why it matters'],
          rows: [
            ['Exact product and quantity', 'Prevents substitution and equipment mismatch'],
            ['Delivery location and window', 'Supports event loading and contingency planning'],
            ['Food-use documentation', 'Supports traceability and venue due diligence'],
            ['Damage and replacement process', 'Reduces disruption close to service'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'How many cream chargers are needed for an event?', a: 'Use a measured recipe yield and the number of accepted portions, then add a buffer based on real event variation.' },
      { q: 'Can cream chargers be delivered to a venue?', a: 'Delivery depends on supplier coverage, venue access and product handling. Confirm the exact address and receiving contact in advance.' },
      { q: 'What equipment should a caterer carry?', a: 'Use approved whippers, regulators and hoses, plus manufacturer-approved seals and a backup unit appropriate to the menu.' },
      { q: 'How should event stock be stored?', a: 'Follow the label and manufacturer controls, protecting containers from heat, movement, damage and unauthorised access.' },
    ],
    related: [
      { href: '/buy/wholesale', label: 'Wholesale supply' },
      { href: '/buy/how-many-cream-chargers-do-i-need', label: 'Yield planning' },
      { href: '/buy/store-cream-chargers-safely', label: 'Safe storage' },
    ],
    cta: {
      heading: 'Plan culinary supply for an event',
      text: 'Share the event date, menu use, quantity, delivery location and business details. The team can confirm an appropriate trade option.',
      label: 'Request a catering quote',
    },
  },
  {
    slug: 'cream-chargers-for-cafes',
    title: 'Cream Chargers for Cafés & Coffee Shops | UK Guide',
    description:
      'Choose and manage cream chargers for cafés using drink volume, recipe yield, compatible whippers, staff controls, recurring supply and cost-per-serving data.',
    keywords: [
      'cream chargers for cafes',
      'cafe cream chargers',
      'coffee shop whipped cream supply',
      'cream chargers for drinks',
      'recurring cream charger delivery',
      'wholesale chargers for cafes',
    ],
    category: 'business',
    eyebrow: 'Café operations guide',
    heading: 'CREAM CHARGERS',
    accent: 'FOR CAFÉS',
    intro:
      'For a café, the right setup produces a repeatable topping quickly without creating a complicated cleaning or stock process. Start with menu demand, standard recipes and measured cost per accepted drink.',
    sections: [
      {
        title: 'Where a whipper adds value',
        cards: [
          { title: 'Coffee toppings', text: 'Consistent vanilla, chocolate or seasonal cream for hot and iced drinks.' },
          { title: 'Cold foam', text: 'A tested, drinkable foam matched to the recipe and service time.' },
          { title: 'Dessert assembly', text: 'Fast, controlled portions for waffles, cakes and plated sweets.' },
          { title: 'Batch efficiency', text: 'Prepared bases reduce variation when labelling and cold controls are strong.' },
        ],
      },
      {
        title: 'Daily operating standard',
        points: [
          'Use a written recipe with weights, yield and allergen declaration.',
          'Prepare only the quantity supported by the documented holding time.',
          'Keep the dispenser labelled and refrigerated when required.',
          'Train staff on fill level, orientation, portion size and pressure isolation.',
          'Clean and inspect seals and nozzles at the scheduled time.',
          'Record weekly gas use against drinks sold to catch leaks or over-portioning.',
        ],
      },
      {
        title: 'Choosing a supply frequency',
        paragraphs: [
          'Base reorder points on average weekly use, peak weeks and genuine supplier lead time. Keep enough verified stock to cover a normal delay without accumulating unnecessary pressurised inventory.',
          'A recurring trade arrangement should identify the approved brand or specification, order quantity, delivery day, substitution rule and who is authorised to receive it.',
        ],
      },
    ],
    faqs: [
      { q: 'Which cream charger size suits a café?', a: 'Choose from measured weekly output, service peaks, equipment and storage. A mid-size professional cylinder may reduce changeovers, but only if it fits the workflow.' },
      { q: 'How can a café control cream cost?', a: 'Use a tested recipe, fixed portion, measured yield and weekly usage reconciliation against items sold.' },
      { q: 'Can we set up recurring delivery?', a: 'A supplier may offer repeat trade orders. Confirm the exact product, interval, receiving process and legitimate business use.' },
      { q: 'How should staff clean the whipper?', a: 'Follow the device manual, depressurise safely, separate approved removable parts and apply the café food-safety procedure.' },
    ],
    related: [
      { href: '/buy/wholesale', label: 'Wholesale cream chargers' },
      { href: '/buy/cream-charger-recipes', label: 'Recipe ideas' },
      { href: '/buy/how-many-cream-chargers-do-i-need', label: 'Yield and cost guide' },
    ],
    cta: {
      heading: 'Set up a café supply plan',
      text: 'Tell the team your business location, approved equipment, weekly demand and preferred delivery schedule.',
      label: 'Request a café quote',
    },
  },
  {
    slug: 'cream-chargers-for-restaurants',
    title: 'Cream Chargers for Restaurants | Professional Kitchen Guide',
    description:
      'A restaurant guide to culinary N2O for creams, sauces, foams and espumas, with equipment, recipe, traceability, storage and wholesale planning.',
    keywords: [
      'restaurant cream chargers',
      'professional kitchen cream chargers',
      'culinary n2o supplier',
      'cream chargers for desserts',
      'restaurant espuma equipment',
      'wholesale n2o for restaurants',
    ],
    category: 'business',
    eyebrow: 'Restaurant kitchen guide',
    heading: 'CULINARY N2O',
    accent: 'FOR RESTAURANTS',
    intro:
      'Restaurants use culinary whippers for speed and repeatability across pastry, garde manger, bar and plated service. Treat each charged preparation as a controlled recipe with equipment, allergen, temperature and traceability requirements.',
    sections: [
      {
        title: 'Applications across the kitchen',
        cards: [
          { title: 'Pastry', text: 'Whipped toppings, mousses and light dessert components.' },
          { title: 'Savoury station', text: 'Fine-strained sauces, warm or cold espumas in rated equipment.' },
          { title: 'Bar', text: 'Measured cocktail foams and flavour infusions under a documented process.' },
          { title: 'Banqueting', text: 'Repeatable portions prepared around a validated service plan.' },
        ],
      },
      {
        title: 'Chef and procurement checklist',
        points: [
          'Agree one approved cylinder, regulator and whipper specification.',
          'Document recipes by weight, capacity, temperature and acceptable yield.',
          'Keep product and batch traceability with purchasing records.',
          'Train staff on pressure, cleaning, storage and damaged-container isolation.',
          'Review gas use against covers and menu mix.',
          'Maintain a verified backup supply option for business continuity.',
        ],
      },
      {
        title: 'From unit price to kitchen value',
        paragraphs: [
          'A restaurant should compare cost per accepted portion, labour saved, changeover time and waste. A cheaper cylinder is not better if the kitchen loses time through poor fit, uncertain supply or inconsistent output.',
          'Trial a new product outside live service, record the results and update the approved-equipment list only after the chef and safety lead accept the change.',
        ],
      },
    ],
    faqs: [
      { q: 'What can restaurants make with cream chargers?', a: 'Common legitimate uses include whipped cream, mousses, culinary foams, espumas and suitable food or beverage infusions.' },
      { q: 'Should every station use the same whipper?', a: 'Standardisation can simplify training and spares, but equipment must still be rated for each recipe temperature and use.' },
      { q: 'What records should procurement retain?', a: 'Keep supplier, invoice, product, batch and relevant food-use or safety information under the restaurant food-safety system.' },
      { q: 'How should a restaurant compare wholesale suppliers?', a: 'Compare exact product, documentation, delivered cost, availability, replacement process and responsible-sales controls.' },
    ],
    related: [
      { href: '/buy/wholesale', label: 'Wholesale supply' },
      { href: '/buy/espuma-and-molecular-gastronomy', label: 'Espuma techniques' },
      { href: '/buy/food-grade-nitrous-oxide-e942', label: 'Food-grade E942 guide' },
    ],
    cta: {
      heading: 'Discuss restaurant supply',
      text: 'Share the restaurant details, approved equipment, expected quantity and delivery area for a culinary trade enquiry.',
      label: 'Request a restaurant quote',
    },
  },
  {
    slug: 'cream-chargers-for-bars',
    title: 'Cream Chargers for Cocktail Bars | Foam & Infusion Guide',
    description:
      'Plan culinary N2O use in cocktail bars for drink foams and validated infusions, with recipe control, equipment, allergens, storage and trade supply.',
    keywords: [
      'cream chargers for cocktail bars',
      'n2o for cocktail foam',
      'bar cream charger supply',
      'rapid infusion n2o',
      'cocktail garnish foam',
      'wholesale chargers for bars',
    ],
    category: 'business',
    eyebrow: 'Bar programme guide',
    heading: 'CREAM CHARGERS',
    accent: 'FOR COCKTAIL BARS',
    intro:
      'Culinary whippers can make drinks faster and more consistent when foam and infusion recipes are measured, strained, labelled and controlled like any other prepared bar ingredient.',
    sections: [
      {
        title: 'Build a service-ready foam programme',
        points: [
          'Choose two or three foam recipes with clear menu value rather than overloading service.',
          'Measure ingredients by weight and record accepted yield per whipper.',
          'Strain every base and test it through the exact nozzle used on shift.',
          'Document allergen, alcohol, storage and discard controls.',
          'Train staff on portion size so texture and cost remain consistent.',
          'Keep live cylinders and equipment away from customer areas and unauthorised access.',
        ],
      },
      {
        title: 'Useful bar applications',
        cards: [
          { title: 'Espresso foam', text: 'A light coffee garnish designed to remain drinkable.' },
          { title: 'Seasonal fruit foam', text: 'A clarified base that adds aroma and visual contrast.' },
          { title: 'Zero-proof texture', text: 'Foams that add body and theatre to alcohol-free serves.' },
          { title: 'Validated infusion', text: 'A documented culinary process used by trained staff.' },
        ],
      },
      {
        title: 'Control stock like bar equipment',
        paragraphs: [
          'Forecast gas demand from drinks sold and measured recipe yield. Unexplained usage can indicate a leak, over-portioning, poor training or unauthorised access and should be investigated.',
          'Store products under the label conditions in a secure staff area. Responsible supply and control are especially important because nitrous oxide can be misused.',
        ],
      },
    ],
    faqs: [
      { q: 'What gas is used for cocktail foam?', a: 'Many recipes use food-grade N2O in an approved culinary whipper. Follow the exact recipe and device specification.' },
      { q: 'Can a bar use cream chargers for rapid infusion?', a: 'A trained team can use a validated culinary process with approved equipment, documented ingredients and normal licensing and food-safety controls.' },
      { q: 'How do bars prevent foam nozzles blocking?', a: 'Clarify and finely strain the base, use the correct stabiliser and clean the equipment according to its manual.' },
      { q: 'How should bars secure N2O stock?', a: 'Use a controlled staff-only store, inventory checks and responsible receiving and usage procedures.' },
    ],
    related: [
      { href: '/buy/cocktail-foam-recipes', label: 'Cocktail foam recipes' },
      { href: '/buy/wholesale', label: 'Trade supply' },
      { href: '/buy/store-cream-chargers-safely', label: 'Safe stock storage' },
    ],
    cta: {
      heading: 'Plan a responsible bar supply',
      text: 'Share the licensed business details, culinary equipment, expected volume and delivery area for a trade enquiry.',
      label: 'Request a bar quote',
    },
  },
  {
    slug: 'nitrous-oxide-terms-and-uk-law',
    title: 'What Are Nangs, NOS & Whippets? UK Nitrous Oxide Law',
    description:
      'Understand slang terms including nangs, NOS, whippets and laughing gas, the UK legal position, health risks and why legitimate culinary supply is different.',
    keywords: [
      'what are nangs',
      'nang meaning',
      'nos meaning',
      'what are whippets',
      'laughing gas slang',
      'uk nitrous oxide law',
      'nitrous oxide risks',
      'legitimate culinary nitrous oxide use',
    ],
    category: 'safety',
    eyebrow: 'Terminology, law and harm prevention',
    heading: 'NANGS, NOS & WHIPPETS',
    accent: 'WHAT THE TERMS MEAN',
    intro:
      '“Nangs”, “NOS”, “whippets” and “laughing gas” are informal terms associated with nitrous oxide. Some also refer to legitimate culinary products, but online searches for these terms often relate to wrongful inhalation. This page explains the distinction without promoting misuse.',
    notice:
      'ApexWhips does not supply nitrous oxide for psychoactive use and does not sell inhalation paraphernalia. If intended use appears unlawful or unsafe, supply must be refused.',
    sections: [
      {
        title: 'Terminology in context',
        table: {
          headers: ['Term', 'How it is commonly used', 'Important distinction'],
          rows: [
            ['Nangs', 'Slang used especially in Australia and New Zealand', 'Often signals recreational rather than culinary intent'],
            ['NOS', 'A brand-derived or generic slang term for nitrous oxide', 'Not a reliable description of a food-grade product'],
            ['Whippets', 'Slang associated with small cream-charger cartridges', 'The cartridge has a legitimate food use; inhalation is not that use'],
            ['Laughing gas', 'Informal name used in medical and recreational contexts', 'Medical administration and culinary use are separate regulated contexts'],
          ],
        },
      },
      {
        title: 'The UK legal position',
        paragraphs: [
          'Since 8 November 2023, nitrous oxide has been controlled as a Class C drug under the Misuse of Drugs Act 1971. Possession is unlawful where it is intended for wrongful inhalation. Production or supply can also be an offence where a person knows, or is reckless as to whether, the substance is likely to be wrongfully inhaled.',
          'Legitimate uses continue, including food and catering applications. The lawful product and the buyer intent both matter: a culinary label does not protect a transaction when the circumstances indicate likely misuse.',
        ],
      },
      {
        title: 'Why responsible sellers ask questions',
        points: [
          'The intended recipe or professional food use should be credible.',
          'Quantity, purchase frequency, delivery address and time can change the risk assessment.',
          'A seller should not bundle balloons, crackers or other inhalation paraphernalia.',
          'Suspicious or inconsistent answers are a reason to refuse supply.',
          'Businesses should train staff, keep records and review unusual purchasing patterns.',
        ],
      },
      {
        title: 'Health and safety',
        paragraphs: [
          'Wrongful inhalation can cause oxygen deprivation, loss of consciousness, cold burns and serious neurological injury. Repeated or heavy exposure has been associated with vitamin B12 inactivation and nerve damage.',
          'If someone is unwell after suspected nitrous oxide use, seek urgent medical help. In the UK, call 999 for an emergency or use NHS 111 when urgent advice is needed and the situation is not life-threatening.',
        ],
      },
    ],
    faqs: [
      { q: 'Are nangs legal in the UK?', a: 'Slang does not determine legality. Possession intended for wrongful inhalation is unlawful, while legitimate catering and other recognised uses continue. See current Home Office guidance.' },
      { q: 'Is NOS the same as food-grade N2O?', a: 'NOS is an informal and ambiguous term. A legitimate food product should be specifically identified, labelled and supplied for culinary use.' },
      { q: 'Can nitrous oxide still be used for whipped cream?', a: 'Yes, legitimate catering use continues under UK law. Suppliers and buyers must not be reckless about likely wrongful inhalation.' },
      { q: 'Why will a responsible seller refuse some orders?', a: 'The law and Home Office guidance expect reasonable steps to verify legitimate use. Suspicious circumstances can make supply unsafe or unlawful.' },
      { q: 'Where can I read the official rules?', a: 'Use the current Home Office nitrous oxide ban guidance and the legislation or circular linked below.' },
    ],
    related: [
      { href: '/buy/is-smartwhip-legal', label: 'Is SmartWhip legal in the UK?' },
      { href: '/buy/food-grade-nitrous-oxide-e942', label: 'Food-grade N2O and E942' },
      { href: '/buy/store-cream-chargers-safely', label: 'Safe storage' },
    ],
    sources: [
      { label: 'Home Office: nitrous oxide ban guidance', url: 'https://www.gov.uk/government/publications/nitrous-oxide-ban/nitrous-oxide-ban-guidance' },
      { label: 'Home Office circular: control under the Misuse of Drugs Act', url: 'https://www.gov.uk/government/publications/circular-0062023-control-of-nitrous-oxide-under-the-misuse-of-drugs-act-1971' },
      { label: 'GOV.UK: drug possession and supply penalties', url: 'https://www.gov.uk/penalties-drug-possession-dealing' },
    ],
  },
];

export const BUY_CONTENT_PAGE_PATHS = BUY_CONTENT_PAGES.map((page) => `/buy/${page.slug}`);

export function getBuyContentPage(slug: string) {
  return BUY_CONTENT_PAGES.find((page) => page.slug === slug);
}

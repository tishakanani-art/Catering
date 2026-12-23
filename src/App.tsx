import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const nav = [
  { name: 'Home', id: 'home', icon: 'home' },
  { name: 'Menu', id: 'menu', icon: 'menu' },
  { name: 'Services', id: 'services', icon: 'services' },
  { name: 'Gallery', id: 'gallery', icon: 'gallery' },
] as const

const categories = [
  { id: 'juices', name: 'Juices', photo: 'juices', desc: 'Bright, refreshing fruit blends.' },
  { id: 'starters', name: 'Starters', photo: 'starters', desc: 'Small bites with big flavour.' },
  { id: 'main-course', name: 'Main Course', photo: 'paneer', desc: 'Slow-cooked classics and signature curries.' },
  { id: 'breads', name: 'Breads', photo: 'breads', desc: 'Warm breads, straight from the tandoor.' },
  { id: 'rice', name: 'Rice', photo: 'rice', desc: 'Fragrant grains, layered with spice.' },
  { id: 'chaat', name: 'Chaat', photo: 'chaat', desc: 'Street-food favourites, served with flair.' },
  { id: 'desserts', name: 'Desserts', photo: 'desserts', desc: 'A sweet note to end the feast.' },
]

type Dish = { id: string; category: string; name: string; photo: string; veg: boolean; desc: string; ingredients: string[] }
const dishes: Dish[] = [
  { id: 'mango-cooler', category: 'juices', name: 'Alphonso Mango Cooler', photo: 'juices', veg: true, desc: 'Silky Alphonso mango with fresh lime and a fragrant touch of cardamom, served over ice.', ingredients: ['Alphonso mango', 'Lime', 'Cardamom', 'Cane sugar', 'Water', 'Ice'] },
  { id: 'watermelon', category: 'juices', name: 'Watermelon & Rose Refresher', photo: 'juices', veg: true, desc: 'Cold-pressed watermelon lifted with rose water, lime and a cooling sprig of mint.', ingredients: ['Watermelon', 'Rose water', 'Lime', 'Mint', 'Ice'] },
  { id: 'paneer-tikka', category: 'starters', name: 'Charred Paneer Tikka', photo: 'starters', veg: true, desc: 'Yogurt-marinated paneer, charred at the edges and served with a bright coriander chutney.', ingredients: ['Paneer', 'Yogurt', 'Bell pepper', 'Red onion', 'Ginger', 'Garlic', 'Cumin', 'Kashmiri chilli', 'Garam masala', 'Mustard oil', 'Coriander', 'Green chilli', 'Lemon', 'Salt'] },
  { id: 'tandoori-chicken', category: 'starters', name: 'Tandoori Chicken', photo: 'chicken', veg: false, desc: 'Smoky chicken, marinated in spiced yogurt and finished with fresh lemon.', ingredients: ['Chicken', 'Yogurt', 'Ginger', 'Garlic', 'Lemon', 'Kashmiri chilli', 'Cumin', 'Garam masala', 'Mustard oil', 'Salt'] },
  { id: 'paneer', category: 'main-course', name: 'Paneer Makhani', photo: 'paneer', veg: true, desc: 'Soft paneer in a velvety tomato and cashew gravy, finished with a swirl of cream and dried fenugreek.', ingredients: ['Paneer', 'Tomatoes', 'Cashews', 'Butter', 'Cream', 'Ginger', 'Garlic', 'Kashmiri chilli', 'Garam masala', 'Dried fenugreek', 'Sugar', 'Salt'] },
  { id: 'naan', category: 'breads', name: 'Tandoori Butter Naan', photo: 'breads', veg: true, desc: 'Hand-stretched naan blistered in the tandoor and brushed with melted butter.', ingredients: ['Wheat flour', 'Yogurt', 'Yeast', 'Sugar', 'Water', 'Salt', 'Butter', 'Coriander'] },
  { id: 'biryani', category: 'rice', name: 'Saffron Vegetable Biryani', photo: 'rice', veg: true, desc: 'Basmati layered with garden vegetables, caramelised onions and saffron, then gently steamed.', ingredients: ['Basmati rice', 'Carrots', 'Green beans', 'Peas', 'Onions', 'Saffron', 'Milk', 'Yogurt', 'Ghee', 'Bay leaf', 'Cardamom', 'Cloves', 'Cinnamon', 'Mint', 'Coriander', 'Salt'] },
  { id: 'papdi-chaat', category: 'chaat', name: 'Dahi Papdi Chaat', photo: 'chaat', veg: true, desc: 'Crisp wafers, cool yogurt and sweet-tangy chutneys, finished with pomegranate and sev.', ingredients: ['Wheat papdi', 'Potatoes', 'Chickpeas', 'Yogurt', 'Tamarind', 'Jaggery', 'Mint', 'Coriander', 'Green chilli', 'Pomegranate', 'Gram flour sev', 'Roasted cumin', 'Chaat masala', 'Salt'] },
  { id: 'saffron-dessert', category: 'desserts', name: 'Saffron Ras Malai', photo: 'desserts', veg: true, desc: 'Tender milk dumplings in saffron-cardamom cream, scattered with pistachios and rose petals.', ingredients: ['Whole milk', 'Lemon juice', 'Sugar', 'Water', 'Saffron', 'Cardamom', 'Pistachios', 'Dried rose petals'] },
]

const services = [
  { id: 'weddings', name: 'Weddings', photo: 'weddings', desc: 'A generous wedding feast that reflects your traditions, with thoughtful courses from the first welcome drink to the last sweet bite.', arrangements: 'Welcome drinks, roaming appetisers and a multi-course celebration menu.', buffet: 'Brass chafing dishes, live tandoor stations and a dedicated dessert counter.', decor: 'Ivory draping, lush greenery, candlelight and understated gold accents.' },
  { id: 'corporate', name: 'Corporate Events', photo: 'buffet', desc: 'Polished, easy-to-navigate dining for conferences, team celebrations and formal receptions.', arrangements: 'Coffee breaks, pass-around bites and paced lunch or dinner service.', buffet: 'Separate hot and cold stations with clear dish labels and an efficient service flow.', decor: 'Neutral linens, clean signage and understated botanical accents.' },
  { id: 'birthdays', name: 'Birthdays', photo: 'desserts', desc: 'Playful, generous spreads for milestone birthdays and family celebrations.', arrangements: 'Shareable starters, crowd-pleasing mains and a centrepiece dessert table.', buffet: 'Easy-to-reach snack stations and a separate sweets and cake display.', decor: 'Seasonal colour, fresh flowers and a styled centrepiece for the cake.' },
  { id: 'engagements', name: 'Engagements', photo: 'decor', desc: 'An intimate, elegant spread designed for mingling and sharing a meal with loved ones.', arrangements: 'Welcome refreshments, small plates and a relaxed sharing menu.', buffet: 'A compact, styled buffet with a signature chaat or dessert station.', decor: 'Dusty rose florals, soft ivory linens and warm candlelight.' },
  { id: 'special-occasions', name: 'Special Occasions', photo: 'menu', desc: 'From festive gatherings to private dinners, a menu and setting that suit the occasion.', arrangements: 'Family-style dining, festive platters or a paced plated menu.', buffet: 'Modular stations that suit intimate rooms or larger celebrations.', decor: 'Seasonal foliage, warm metals and layered table linens.' },
]

const gallery = [
  { photo: 'menu', title: 'A table full of flavour', group: 'Food Presentations' },
  { photo: 'weddings', title: 'An ivory garden reception', group: 'Events' },
  { photo: 'buffet', title: 'The heritage buffet', group: 'Buffet Arrangements' },
  { photo: 'decor', title: 'Candlelight & rose', group: 'Decorations' },
  { photo: 'desserts', title: 'A saffron finish', group: 'Food Presentations' },
  { photo: 'banquet', title: 'A signature banquet spread', group: 'Buffet Arrangements' },
  { photo: 'rice', title: 'Saffron biryani', group: 'Food Presentations' },
  { photo: 'chaat', title: 'Chaat, plated to share', group: 'Food Presentations' },
]
const filters = ['All Photos', 'Food Presentations', 'Events', 'Buffet Arrangements', 'Decorations']

const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-14'
const eyebrow = 'text-sm font-semibold uppercase tracking-[0.22em] text-gold'
const arrowLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold group-hover:text-ink'

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/></>,
    menu: <><path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M19 21V3c-3 2-4 5-4 9h4"/></>,
    services: <><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9ZM5 15v6m-3-3h6m13-4v6m-3-3h6"/></>,
    gallery: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m3 17 5-5 4 4 4-5 5 5"/></>,
    right: <path d="M3 12h17m-6-6 6 6-6 6"/>,
    left: <path d="M21 12H4m6 6-6-6 6-6"/>,
    close: <path d="m5 5 14 14M19 5 5 19"/>,
    expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Mark({ size = 43 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="none" className="shrink-0 text-gold" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="24" r="22"/><circle cx="24" cy="24" r="18.5" strokeWidth=".55"/>
    <path d="M24 36c0-8 3-12 8-17M24 33c-1-7-4-11-9-14m9 10V14m0 6c-4-4-3-8 0-11 3 3 4 7 0 11Zm-3 7c-6-1-9-5-9-10 5 1 9 4 9 10Zm6 0c6-1 9-5 9-10-5 1-9 4-9 10Z"/><path d="M18 36h12"/>
  </svg>
}

function Brand({ centered = false }: { centered?: boolean }) {
  return <span className={centered ? 'flex flex-col items-center gap-4' : 'inline-flex items-center gap-2.5'}>
    <Mark size={centered ? 78 : 43}/>
    <span className={centered ? 'text-center' : ''}>
      <span className={`block font-display leading-none font-semibold ${centered ? 'text-5xl' : 'text-[25px]'}`}>Saffron &amp; Sage</span>
      <span className="mt-1.5 block text-xs font-semibold uppercase leading-tight tracking-[0.16em] text-gold">Signature Catering</span>
    </span>
  </span>
}

function Photo({ name, label = '', className = '', eager = false, contain = false }: { name: string; label?: string; className?: string; eager?: boolean; contain?: boolean }) {
  const [failed, setFailed] = useState('')
  if (failed === name) return <div role={label ? 'img' : undefined} aria-label={label || undefined} className={`grid place-items-center bg-[#ded2bd] text-[#5c452d] ${className}`}><span className="flex items-center gap-2 text-sm"><Icon name="gallery"/> Photo unavailable</span></div>
  return <img src={`${import.meta.env.BASE_URL}images/${name}.webp`} alt={label} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(name)} className={`${contain ? 'object-contain' : 'object-cover'} ${className}`}/>
}

function Flourish() {
  return <div aria-hidden="true" className="flex items-center justify-center gap-2.5 text-gold"><span className="h-px w-10 bg-current"/><span className="size-1.5 rotate-45 border border-current"/><span className="h-px w-10 bg-current"/></div>
}

function Intro({ tag, title, children }: { tag: string; title: string; children: ReactNode }) {
  return <div className="mx-auto max-w-2xl text-center">
    <p className={eyebrow}>{tag}</p>
    <h1 className="mt-2 font-display text-5xl leading-[1.04] font-semibold tracking-[-0.025em] sm:text-6xl">{title}</h1>
    <div className="mt-4"><Flourish/></div>
    <div className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{children}</div>
  </div>
}

function ImageCard({ id, title, desc, photo, action, children }: { id: string; title: string; desc: string; photo: string; action: string; children?: ReactNode }) {
  return <a href={`#${id}`} className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-[0_3px_14px_#492e1510] transition-shadow hover:shadow-[0_8px_24px_#492e1524]">
    <div className="relative overflow-hidden">
      <Photo name={photo} className="aspect-[1.75] w-full transition-transform duration-500 group-hover:scale-105"/>
      {children && <div className="absolute top-3 left-3">{children}</div>}
    </div>
    <div className="flex flex-1 flex-col px-5 pt-4 pb-3">
      <h3 className="font-display text-[30px] leading-tight font-semibold">{title}</h3>
      <p className="mt-1 mb-2 flex-1 text-sm leading-relaxed text-muted">{desc}</p>
      <span className={arrowLink}>{action}<Icon name="right" size={17}/></span>
    </div>
  </a>
}

const collections = [
  { id: 'menu', title: 'The Menu', desc: 'From vibrant starters to decadent desserts, discover the flavours we bring to the table.', photo: 'menu', action: 'View menu' },
  { id: 'services', title: 'Our Services', desc: 'Thoughtfully tailored catering for weddings, celebrations and corporate gatherings.', photo: 'weddings', action: 'View services' },
  { id: 'gallery', title: 'The Gallery', desc: 'A closer look at our food, tablescapes and the occasions we’ve brought to life.', photo: 'buffet', action: 'View gallery' },
]

function Home() {
  return <>
    <section className="relative isolate flex min-h-[480px] items-center overflow-hidden bg-[#271812] text-[#fff8eb] sm:min-h-[485px]">
      <Photo name="banquet" eager className="absolute inset-0 -z-20 h-full w-full object-[58%_center] sm:object-center" label="A candlelit Indian banquet with paneer, saffron rice and naan"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#1d100ce8_0%,#21130dd1_30%,#24160e65_62%,#22130b1a_100%)] sm:bg-[linear-gradient(90deg,#1e110cd9_0%,#25160eb0_36%,#20130c26_70%,transparent_100%)]"/>
      <div className={`${wrap} py-14`}>
        <div className="max-w-[750px]">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#efd19a]"><span className="h-px w-7 bg-current"/> The Art of Indian Catering</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,11.6vw,4.45rem)] leading-[0.93] font-medium tracking-[-0.035em] sm:text-[clamp(3.8rem,6.1vw,6rem)]">Exceptional food.<br/><em className="font-normal text-[#f1d198]">Memorable moments.</em></h1>
          <p className="mt-6 max-w-[400px] text-base leading-relaxed text-[#fbf0df]">Inspired Indian cuisine and beautifully considered celebrations, from the first bite to the final detail.</p>
          <a href="#menu" className="mt-7 inline-flex min-h-12 items-center gap-4 rounded-sm bg-[#e5c485] px-5 text-sm font-semibold text-[#352311] transition-colors hover:bg-[#f2d9a8]">Explore the Menu <Icon name="right" size={18}/></a>
        </div>
      </div>
    </section>
    <section className={`${wrap} py-12 sm:pt-[49px] sm:pb-16`}>
      <div className="mx-auto max-w-2xl text-center">
        <p className={eyebrow}>Welcome to Saffron &amp; Sage</p>
        <h2 className="mt-2 font-display text-[clamp(2.5rem,4.2vw,3.55rem)] leading-none font-semibold tracking-[-0.025em]">Made for the moments that matter</h2>
        <div className="mt-4"><Flourish/></div>
        <p className="mx-auto mt-4 max-w-[600px] text-sm leading-relaxed text-muted sm:text-base">We bring the warmth of Indian hospitality to the table with distinctive food, artful presentation and care in every detail.</p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:gap-6">{collections.map(item => <ImageCard key={item.id} {...item}/>)}</div>
    </section>
  </>
}

function Back({ to, children }: { to: string; children: ReactNode }) {
  return <a href={`#${to}`} className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold"><Icon name="left" size={17}/>{children}</a>
}

function Badge({ veg }: { veg: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs font-semibold ${veg ? 'bg-[#eaf2e5] text-[#2f5028]' : 'bg-[#f9e8e1] text-[#812e20]'}`}><span aria-hidden="true" className="grid size-3 place-items-center rounded-[2px] border border-current"><span className="size-1.5 rounded-full bg-current"/></span>{veg ? 'Vegetarian' : 'Non-vegetarian'}</span>
}

function Menu({ categoryId, dishId }: { categoryId?: string; dishId?: string }) {
  const category = categories.find(item => item.id === categoryId)
  const dish = dishes.find(item => item.id === dishId && item.category === categoryId)
  if (dish && category) return <Detail back={`menu/${category.id}`} backText={`Back to ${category.name}`} tag={category.name} title={dish.name} photo={dish.photo} desc={dish.desc} badge={<Badge veg={dish.veg}/>}>
    <h2 className="font-display text-3xl font-semibold">Complete ingredients</h2>
    <ul className="mt-4 flex flex-wrap gap-2">{dish.ingredients.map(item => <li key={item} className="rounded-sm border border-line px-3 py-2 text-sm text-muted">{item}</li>)}</ul>
  </Detail>
  if (category) return <section className={`${wrap} pt-6 pb-16`}>
    <Back to="menu">Back to the menu</Back>
    <Intro tag="Explore the menu" title={category.name}>{category.desc}</Intro>
    <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{dishes.filter(item => item.category === category.id).map(item => <ImageCard key={item.id} id={`menu/${category.id}/${item.id}`} title={item.name} photo={item.photo} desc={`${item.desc} Featuring ${item.ingredients.slice(0, 3).map(ingredient => ingredient.toLowerCase()).join(', ')}.`} action="View ingredients"><Badge veg={item.veg}/></ImageCard>)}</div>
  </section>
  return <section className={`${wrap} py-12 sm:py-16`}>
    <Intro tag="From our kitchen" title="The Menu">Explore the flavours of our kitchen, from fresh fruit coolers and tandoor favourites to slow-cooked classics and sweets.</Intro>
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{categories.map(item => <ImageCard key={item.id} {...item} id={`menu/${item.id}`} title={item.name} action="Explore dishes"/>)}</div>
  </section>
}

function Detail({ back, backText, tag, title, photo, desc, badge, children }: { back: string; backText: string; tag: string; title: string; photo: string; desc: string; badge?: ReactNode; children: ReactNode }) {
  return <section className={`${wrap} pt-5 pb-16 sm:pt-8`}>
    <Back to={back}>{backText}</Back>
    <article className="grid overflow-hidden rounded-xl border border-line bg-paper lg:grid-cols-[1.05fr_1fr]">
      <Photo name={photo} label={title} eager className="aspect-[1.5] w-full lg:aspect-auto lg:h-full lg:min-h-[495px]"/>
      <div className="px-6 py-8 sm:p-10 lg:p-12">
        <p className={eyebrow}>{tag}</p>
        <h1 className="mt-2 font-display text-5xl leading-none font-semibold sm:text-6xl">{title}</h1>
        {badge && <div className="mt-4">{badge}</div>}
        <p className="mt-4 text-base leading-relaxed text-muted">{desc}</p>
        <div className="mt-7 border-t border-line pt-6">{children}</div>
      </div>
    </article>
  </section>
}

function Services({ id }: { id?: string }) {
  const service = services.find(item => item.id === id)
  if (service) return <Detail back="services" backText="Back to services" tag="Our catering services" title={service.name} photo={service.photo} desc={service.desc}>
    <dl className="grid gap-5">{[['Catering arrangements', service.arrangements], ['Buffet setups', service.buffet], ['Decoration themes', service.decor]].map(([title, desc]) => <div key={title}><dt className="font-display text-[25px] leading-tight font-semibold">{title}</dt><dd className="mt-1 text-sm leading-relaxed text-muted">{desc}</dd></div>)}</dl>
  </Detail>
  return <section className={`${wrap} py-12 sm:py-16`}>
    <Intro tag="Gather beautifully" title="Our Services">Catering for occasions big and small, with menus, service styles and tablescapes that feel right for each gathering.</Intro>
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{services.map(item => <ImageCard key={item.id} {...item} id={`services/${item.id}`} title={item.name} action="View service"/>)}</div>
  </section>
}

function Gallery() {
  const [filter, setFilter] = useState(filters[0])
  const [active, setActive] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const photos = filter === filters[0] ? gallery : gallery.filter(item => item.group === filter)
  const selected = photos[active]
  const move = (direction: number) => setActive(index => (index + direction + photos.length) % photos.length)
  return <section className={`${wrap} py-12 sm:py-16`}>
    <Intro tag="A closer look" title="The Gallery">See how the food, flowers and finishing touches come together at our tables.</Intro>
    <div role="group" aria-label="Filter photos" className="mt-7 flex flex-wrap justify-center gap-2">{filters.map(item => <button type="button" key={item} aria-pressed={item === filter} onClick={() => { setFilter(item); setActive(0) }} className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors ${item === filter ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink hover:border-gold'}`}>{item}</button>)}</div>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{photos.map((item, index) => <button type="button" key={item.photo} onClick={event => { trigger.current = event.currentTarget; setActive(index); dialog.current?.showModal() }} aria-label={`Preview ${item.title}`} className="group relative isolate min-w-0 cursor-pointer overflow-hidden rounded-lg bg-[#2a1a12] text-left text-white">
      <Photo name={item.photo} className="aspect-[1.42] w-full transition-transform duration-500 group-hover:scale-105"/>
      <span className="absolute inset-0 bg-gradient-to-t from-[#160d09f0] via-transparent to-transparent"/>
      <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-[#24170ed9]"><Icon name="expand" size={17}/></span>
      <span className="absolute inset-x-4 bottom-4 font-display text-[26px] leading-tight font-semibold">{item.title}</span>
    </button>)}</div>
    <dialog ref={dialog} className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-[#1b120e] p-0 text-[#fff8eb] backdrop:bg-[#1b120e]" aria-label="Full-screen gallery preview" onClose={() => trigger.current?.focus()} onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1) }
    }}>
      {selected && <div className="flex h-full flex-col p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm" aria-live="polite">{active + 1} / {photos.length}</p>
          <button type="button" autoFocus aria-label="Close preview" onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#d3b98f]"><Icon name="close"/></button>
        </div>
        <div className="mx-auto mt-3 flex min-h-0 w-full flex-1 items-center justify-center"><Photo name={selected.photo} label={selected.title} eager contain className="h-full w-full"/></div>
        <div className="mt-3 grid grid-cols-[44px_1fr_44px] items-center gap-3 text-center">
          <button type="button" disabled={photos.length < 2} aria-label="Previous photo" onClick={() => move(-1)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#d3b98f] disabled:invisible"><Icon name="left"/></button>
          <div aria-live="polite"><h2 className="font-display text-2xl font-semibold sm:text-3xl">{selected.title}</h2><p className="text-sm text-[#efd5a6]">{selected.group}</p></div>
          <button type="button" disabled={photos.length < 2} aria-label="Next photo" onClick={() => move(1)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#d3b98f] disabled:invisible"><Icon name="right"/></button>
        </div>
      </div>}
    </dialog>
  </section>
}

const readRoute = () => window.location.hash.replace(/^#\/?/, '') || 'home'

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [splash, setSplash] = useState(() => !window.location.hash && !sessionStorage.getItem('ss-intro'))
  const main = useRef<HTMLElement>(null)
  const [section, id, detail] = route.split('/')
  const current = nav.some(item => item.id === section) ? section : 'home'
  useEffect(() => {
    function updateRoute() {
      setRoute(readRoute())
      setSplash(false)
    }
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])
  useEffect(() => {
    if (!splash) return
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('ss-intro', '1')
      setSplash(false)
    }, 850)
    return () => window.clearTimeout(timer)
  }, [splash])
  useEffect(() => {
    if (!splash) window.scrollTo(0, 0)
  }, [route, splash])
  useEffect(() => {
    const focusMain = () => window.requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    window.addEventListener('hashchange', focusMain)
    return () => window.removeEventListener('hashchange', focusMain)
  }, [])

  if (splash) return <main className="grid min-h-dvh place-items-center bg-ivory px-5">
    <div className="text-center"><Brand centered/><button type="button" className="mt-6 min-h-11 cursor-pointer px-3 text-sm font-semibold text-gold" onClick={() => { sessionStorage.setItem('ss-intro', '1'); setSplash(false) }}>Enter the portfolio <span aria-hidden="true">→</span></button></div>
  </main>

  return <div className="flex min-h-dvh flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pb-0">
    <a href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus(); main.current?.scrollIntoView() }} className="sr-only z-50 focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-sm focus:bg-paper focus:p-3">Skip to content</a>
    <header className="border-b border-line bg-ivory">
      <div className={`${wrap} flex h-[70px] items-center justify-center md:h-[79px] md:justify-between`}>
        <a href="#home" className="inline-flex min-h-11 items-center" aria-label="Saffron & Sage home"><Brand/></a>
        <nav aria-label="Main navigation" className="hidden items-stretch gap-9 self-stretch md:flex lg:gap-11">
          {nav.map(item => <a key={item.id} href={`#${item.id}`} aria-current={item.id === current ? 'page' : undefined} className={`relative inline-flex min-w-11 items-center justify-center text-sm font-semibold transition-colors hover:text-gold ${item.id === current ? 'text-gold after:absolute after:inset-x-0 after:bottom-[19px] after:h-px after:bg-gold' : 'text-ink'}`}>{item.name}</a>)}
        </nav>
      </div>
    </header>
    <main id="main-content" tabIndex={-1} ref={main} className="flex-1 outline-none">
      {current === 'menu' ? <Menu categoryId={id} dishId={detail}/> : current === 'services' ? <Services id={id}/> : current === 'gallery' ? <Gallery/> : <Home/>}
    </main>
    <footer className="border-t border-line bg-[#f2eadd]">
      <div className={`${wrap} flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left`}>
        <a href="#home" className="inline-flex min-h-11 items-center" aria-label="Saffron & Sage home"><Brand/></a>
        <p className="text-sm text-muted">A showcase of Indian cuisine and thoughtful hospitality.</p>
      </div>
    </footer>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-ivory pb-[env(safe-area-inset-bottom)] shadow-[0_-3px_16px_#31231214] md:hidden">
      {nav.map(item => <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? 'page' : undefined} className={`flex min-h-[67px] flex-col items-center justify-center gap-1 border-t-2 text-sm ${current === item.id ? 'border-gold font-semibold text-gold' : 'border-transparent text-muted'}`}><Icon name={item.icon}/>{item.name}</a>)}
    </nav>
  </div>
}

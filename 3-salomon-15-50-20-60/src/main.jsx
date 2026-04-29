import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const h = React.createElement;

const works = [
  {
    title: '雾线奔跑',
    tag: 'Trail Running / 04:58 AM',
    image: '/assets/work-trail-runner.png',
    copy: '在风和坡度之间寻找节奏，用最少的镜头语言记录身体与山脊的对话。'
  },
  {
    title: '蓝时冰壁',
    tag: 'Alpine Climb / 5,260 M',
    image: '/assets/work-ice-wall.png',
    copy: '将装备、皮肤与冰面压缩进同一种冷静的质感，留下高海拔的呼吸声。'
  },
  {
    title: '雪脊穿越',
    tag: 'Expedition Film / North Ridge',
    image: '/assets/work-snow-ridge.png',
    copy: '航拍构图让人变得很小，也让路径本身成为作品的主角。'
  }
];

const brands = ['Arc’teryx', 'The North Face', 'Columbia', 'Jack Wolfskin', 'Mammut', 'Patagonia', 'Salomon', '始祖鸟', '北面', '哥伦比亚', '狼爪', '猛犸象', '巴塔哥尼亚', '萨洛蒙'];

const socials = [
  ['小红书', '15万', 'RED'],
  ['微博', '50万', 'WB'],
  ['哔哩哔哩', '20万', 'BILI'],
  ['抖音', '60万', 'DY'],
  ['YouTube', '5万', 'YT'],
  ['Instagram', '2万', 'IG']
];

function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const next = Math.min(1, Math.max(0, -rect.top / Math.max(distance, 1)));
      setProgress(next);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ref]);

  return progress;
}

function Hero() {
  const ref = useRef(null);
  const progress = useScrollProgress(ref);
  const zoom = 1 + progress * 0.24;
  const lift = progress * -46;
  const fade = Math.max(0, 1 - progress * 1.25);

  return h('section', { className: 'hero-scroll', ref },
    h('div', { className: 'hero-sticky' },
      h('div', {
        className: 'hero-frame',
        style: { transform: `scale(${zoom}) translate3d(0, ${lift}px, 0)` }
      },
        h('img', { src: '/assets/hero-ridge.png', alt: '山脊日出中的户外创作者' }),
        h('div', { className: 'hero-film-layer' }),
        h('div', { className: 'hero-scanline' })
      ),
      h('header', { className: 'nav' },
        h('div', { className: 'brand-mark' }, '野人户外'),
        h('div', { className: 'nav-meta' }, 'VISUAL FIELD ARCHIVE')
      ),
      h('div', {
        className: 'hero-copy',
        style: { opacity: fade, transform: `translateY(${progress * -28}px)` }
      },
        h('p', { className: 'eyebrow' }, 'YEREN OUTDOOR / 山野影像创作者'),
        h('h1', null, '把人的尺度，交还给山。'),
        h('p', { className: 'lead' }, '摄影、远征与装备叙事，在极简画面里保留风、岩石和黎明的温度。')
      ),
      h('div', { className: 'hero-progress', 'aria-hidden': 'true' },
        h('span', { style: { transform: `scaleX(${0.18 + progress * 0.82})` } })
      )
    )
  );
}

function Works() {
  return h('section', { className: 'works section-shell' },
    h('div', { className: 'section-kicker' }, 'SELECTED WORKS'),
    works.map((work, index) => h('article', { className: 'work-item reveal', key: work.title },
      h('div', { className: `work-media ${index === 2 ? 'wide' : ''}` },
        h('img', { src: work.image, alt: work.title })
      ),
      h('div', { className: 'work-copy' },
        h('p', null, work.tag),
        h('h2', null, work.title),
        h('span', null, work.copy)
      )
    ))
  );
}

function BrandWall() {
  const rows = useMemo(() => [
    [...brands].sort(() => 0.5 - Math.random()),
    [...brands].sort(() => 0.5 - Math.random()).reverse(),
    [...brands].sort(() => 0.5 - Math.random())
  ], []);

  return h('section', { className: 'brand-wall' },
    h('div', { className: 'brand-title' },
      h('span', null, 'COLLABORATION SIGNALS'),
      h('p', null, '合作品牌像山谷电波一样穿过画面。')
    ),
    h('div', { className: 'marquee-stack', 'aria-label': '合作品牌墙' },
      rows.map((row, index) => h('div', { className: `marquee-row row-${index + 1}`, key: index },
        h('div', { className: 'marquee-track' },
          [...row, ...row].map((brand, brandIndex) => h('span', { key: `${brand}-${brandIndex}` }, brand))
        )
      ))
    )
  );
}

function Socials() {
  return h('section', { className: 'socials' },
    h('img', { className: 'social-bg', src: '/assets/work-snow-ridge.png', alt: '' }),
    h('div', { className: 'social-overlay' }),
    h('div', { className: 'social-content' },
      h('div', { className: 'social-heading' },
        h('p', null, 'FIELD COMMUNITY'),
        h('h2', null, '持续增长的山野社群')
      ),
      h('div', { className: 'social-grid' },
        socials.map(([name, value, icon]) => h('article', { className: 'social-card', key: name },
          h('div', { className: 'social-icon' }, icon),
          h('span', null, name),
          h('strong', null, value)
        ))
      )
    )
  );
}

function Slogan() {
  return h('section', { className: 'slogan' },
    h('p', null, 'OUTSIDE IS NOT A PLACE. IT IS A FREQUENCY.'),
    h('h2', null, '向外走，直到风景开始回应你。')
  );
}

function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.28 }
    );

    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return h(React.Fragment, null,
    h(Hero),
    h('main', null,
      h(Works),
      h(BrandWall),
      h(Socials),
      h(Slogan)
    )
  );
}

createRoot(document.getElementById('root')).render(h(App));

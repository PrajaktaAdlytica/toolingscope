// Each group is tied to its own viewport entry so the mobile stack
// reveals content as it comes into view.
const left = {x:-46, opacity:.22};
const right = {x:46, opacity:.22};
const rise = {y:36, opacity:.20};
const drop = {y:-27, opacity:.28};
const curtain = {y:24, scale:.975, opacity:.28, clipPath:'inset(0% 0% 16% 0% round 10px)'};
const fromLeft = {x:-24, opacity:.24, clipPath:'inset(0% 14% 0% 0% round 9px)'};
const fromRight = {x:25, opacity:.24, clipPath:'inset(0% 0% 0% 14% round 9px)'};

export function animateHomeChapters(gsap){
  const compact = window.matchMedia('(max-width: 680px)').matches;
  function part(chapter, selector, start, options={}){
    const elements=[...document.querySelectorAll(`[data-home-chapter="${chapter}"] ${selector}`)];
    const {individual=false,stagger=.10,end='top 54%'}=options;
    const groups=individual||compact?elements.map(el=>[el]):[elements];
    groups.filter(group=>group.length).forEach(group=>{
      const initial={...start};
      const final={duration:.65,stagger,ease:'power2.out'};
      if(initial.x!==undefined){
        initial.x=compact?initial.x*.34:initial.x;
        final.x=0;
      }
      if(initial.y!==undefined)final.y=0;
      if(initial.scale!==undefined)final.scale=1;
      if(initial.opacity!==undefined)final.opacity=1;
      if(initial.clipPath)final.clipPath='inset(0% 0% 0% 0% round 0px)';
      group.forEach(el=>el.dataset.scrollBeat='');
      gsap.fromTo(group, initial, {
        ...final,
        scrollTrigger:{trigger:group[0],start:'top 96%',end,scrub:.38,invalidateOnRefresh:true}
      });
    });
  }
  function heading(chapter, style=left){
    part(chapter,'.section-heading > *',style,{stagger:.12,end:'top 61%'});
  }

  // Incoming RFQ: opposing visual and copy, then the three source problems.
  part('problem','p.eyebrow, h2, .lede',left,{stagger:.13});
  part('problem','.editorial',fromRight);
  part('problem','.note-list > div',rise,{stagger:.14});

  heading('workflow',drop);
  part('workflow','.story-visual',fromLeft,{end:'top 70%'});
  part('workflow','.story-card',right,{individual:true});
  part('workflow','.story-card .source-id',drop,{individual:true,end:'top 61%'});

  // The existing GSAP horizontal pin moves the four cards.
  heading('products',left);
  part('products','.wrap > .actions',rise);
  part('products','.rail-window .offer-copy',rise,{end:'top 65%',stagger:.07});

  heading('evidence',drop);
  part('evidence','.workbench-preview',curtain,{end:'top 67%'});
  part('evidence','.preview-body > img',fromLeft);
  part('evidence','.preview-rows > div, .preview-rows > a',right,{stagger:.14});

  heading('review',left);
  part('review','.review-map > div',fromRight,{stagger:.15});
  part('review','a.text-link',rise);

  heading('uses',right);
  part('uses','.use-card',curtain,{stagger:.19,end:'top 57%'});
  part('uses','.use-card .card-tool',drop,{stagger:.15,end:'top 64%'});

  heading('feedback',left);
  part('feedback','.paper-figure',fromRight);
  part('feedback','.paper-figure figcaption',rise);
  part('feedback','.btn',rise);

  heading('pilot',left);
  part('pilot','.dossier',curtain);
  part('pilot','.dossier dl > div',right,{stagger:.14});
  part('pilot','.actions .btn',rise,{stagger:.12});

  heading('pricing',drop);
  part('pricing','.price-card',rise,{stagger:.20,end:'top 62%'});
  part('pricing','.price-card h3',{scale:.94,y:18,opacity:.36},{stagger:.13});

  heading('questions',left);
  part('questions','.faq details',right,{stagger:.11});
  part('questions','.btn',rise);

  part('closing','.closing-content > p, .closing-content > h2',fromLeft,{stagger:.14});
  part('closing','.actions > *',rise,{stagger:.13});

  part('footer','.foot-intro, .foot-group',rise,{stagger:.16,end:'top 65%'});
  part('footer','.footer-end > *',drop,{stagger:.10,end:'bottom 99%'});
}

(() => {
  const scene=document.querySelector('.collage-hero');
  const copy=document.querySelector('.collage-hero-copy');
  const actions=document.querySelector('.collage-hero-actions');
  const mobileArt=document.querySelector('.collage-mobile-art-space');
  const riders=document.querySelector('.collage-riders');
  const meadow=document.querySelector('.collage-meadow');
  const sun=document.querySelector('.collage-sun');
  const description=document.querySelector('.collage-hero-description');
  const mountains=document.querySelector('.collage-mountains');
  const petersburg=document.querySelector('.collage-petersburg');
  const sea=document.querySelector('.collage-sea');
  const architecture=document.querySelector('.collage-architecture');
  const mobileMountains=[...document.querySelectorAll('.collage-mobile-mountain')];
  const hands=document.querySelector('.collage-hands');
  const replay=document.querySelector('.collage-replay');
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const layers=[...document.querySelectorAll('.collage-scene img, .collage-riders img')];
  let finishTimer;
  let layoutFrame;
  let ready=false;
  let autoPlayAllowed=true;
  function layoutScene(){
    layoutFrame=undefined;
    const heroTop=scene.getBoundingClientRect().top;
    const actionBottom=actions.getBoundingClientRect().bottom-heroTop;
    const mobile=window.matchMedia('(max-width: 900px), (max-width: 1100px) and (max-height: 600px)').matches;
    const phone=window.matchMedia('(max-width: 767px)').matches;
    const descriptionBox=description.getBoundingClientRect();
    const handHeight=hands.getBoundingClientRect().height;
    const handWidth=hands.getBoundingClientRect().width;
    hands.style.setProperty('--hand-width',Math.round(handWidth)+'px');
    hands.style.setProperty('--sleeve-reach',Math.max(0,Math.ceil((scene.clientWidth-handWidth)/2)+2)+'px');
    hands.style.setProperty('--sleeve-overlap',Math.round(handWidth*.055)+'px');
    // Desktop silhouettes meet on the palm; sleeves continue beyond the side edges.
    const handTop=phone? actions.getBoundingClientRect().top-heroTop-handHeight*.83-10 : mobile? Math.min(mobileArt.getBoundingClientRect().top-heroTop-12,actions.getBoundingClientRect().top-heroTop-handHeight-12) : actionBottom+16-handHeight*.29;
    const minimum=mobile? '0px' : Math.ceil(handTop+handHeight*.8+40)+'px';
    if(scene.style.minHeight!==minimum)scene.style.minHeight=minimum;
    hands.style.top=Math.round(handTop)+'px';
    const ground=riders.getBoundingClientRect().bottom-heroTop-1;
    const crest=Number(meadow.dataset.crest);
    const meadowWidth=Math.max(scene.clientWidth*(mobile?3.1:1.06),2*(scene.clientHeight-ground+16)/(1-crest));
    const meadowHeight=meadowWidth/2;
    meadow.style.width=Math.round(meadowWidth)+'px';
    meadow.style.height=Math.round(meadowHeight)+'px';
    meadow.style.top=Math.round(ground-meadowHeight*crest)+'px';
    mountains.style.top=Math.round(ground-mountains.getBoundingClientRect().height*Number(mountains.dataset.crest))+'px';
    petersburg.style.top=Math.round(ground-petersburg.getBoundingClientRect().height*.8)+'px';
    sea.style.top=Math.round(ground-sea.getBoundingClientRect().height*(mobile ? .68 : .73))+'px';
    architecture.style.top=Math.round(ground-(mobile?75:38))+'px';
    mobileMountains.forEach(layer=>{layer.style.top=Math.round(ground-125)+'px';});
    if(phone){
      const depth=Math.min(260,Math.max(184,scene.clientWidth*.52));
      mobileMountains[0].style.top=Math.round(ground-depth-42)+'px';
      mobileMountains[1].style.top=Math.round(ground-depth-30)+'px';
      petersburg.style.top=Math.round(ground-petersburg.getBoundingClientRect().height*.64)+'px';
      sea.style.top=Math.round(ground-sea.getBoundingClientRect().height*.42+8)+'px';
      architecture.style.top=Math.round(ground-132)+'px';
    }
    // Natural emblem geometry; only the ray layer is translucent.
    scene.style.setProperty('--mobile-terrain-start',Math.round(descriptionBox.bottom-heroTop+14)+'px');
    const sunCenter=descriptionBox.top-heroTop+descriptionBox.height/2+(mobile?0:28);
    const sunTop=phone? Math.max(14,sunCenter-sun.offsetHeight*.55898) : sunCenter-sun.offsetHeight*.55898;
    sun.style.top=Math.round(sunTop)+'px';
  }
  function scheduleLayout(){if(layoutFrame===undefined)layoutFrame=requestAnimationFrame(layoutScene);}
  const observer=new ResizeObserver(scheduleLayout);
  observer.observe(scene);observer.observe(copy);
  window.addEventListener('resize',scheduleLayout,{passive:true});
  document.fonts.ready.then(scheduleLayout);
  layoutScene();
  const settle=()=>{clearTimeout(finishTimer);scene.classList.remove('is-playing','will-animate');scene.dataset.animation='complete';};
  function play(){
    if(!ready||motion.matches)return;
    clearTimeout(finishTimer);layoutScene();
    scene.classList.remove('is-playing','will-animate');
    void scene.offsetWidth;
    scene.classList.add('is-playing');scene.dataset.animation='playing';replay.disabled=true;
    finishTimer=setTimeout(()=>{settle();replay.disabled=false;},4400);
  }
  replay.addEventListener('click',play);
  motion.addEventListener('change',()=>{if(motion.matches)settle();replay.hidden=motion.matches;replay.disabled=!ready;});
  replay.hidden=motion.matches;
  if(!motion.matches)scene.classList.add('will-animate');else scene.dataset.animation='complete';
  Promise.allSettled(layers.map(img=>img.decode())).then(()=>{
    ready=layers.every(img=>img.complete&&img.naturalWidth>0);
    layoutScene();
    if(!ready){settle();replay.hidden=true;return;}
    replay.disabled=false;
    if(motion.matches||!autoPlayAllowed)settle();else requestAnimationFrame(()=>requestAnimationFrame(play));
  });
  // A failed artwork request never blocks text, navigation or page actions.
  setTimeout(()=>{if(!ready){autoPlayAllowed=false;settle();}},6000);
})();

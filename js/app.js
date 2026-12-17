const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const dialog = $('#detail-dialog');
const dialogContent = $('#dialog-content');
let lastTrigger;
let toastTimer;
const mail = 'Kunaki-ano@mail.ru';

function openDialog(content, trigger) {
  lastTrigger = trigger || document.activeElement;
  dialogContent.innerHTML = content;
  document.body.classList.add('modal-open');
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.dialog-close').focus({preventScroll:true});
}
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  $('.toast').hidden = true;
  lastTrigger?.focus({preventScroll:true});
});
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {if (event.target === dialog && (event.clientX < dialog.getBoundingClientRect().left || event.clientX > dialog.getBoundingClientRect().right || event.clientY < dialog.getBoundingClientRect().top || event.clientY > dialog.getBoundingClientRect().bottom)) dialog.close();});
function toast(message) {
  const el = $('.toast');
  (dialog.open ? dialog : document.body).append(el);
  clearTimeout(toastTimer); el.textContent = message; el.hidden = false;
  toastTimer = setTimeout(() => el.hidden = true, 4000);
}

const menuToggle = $('.menu-toggle');
function closeMenu() {menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Открыть меню');$('#mobile-menu').hidden = true;}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute('aria-label',open?'Открыть меню':'Закрыть меню');
  $('#mobile-menu').hidden = open;
});
$$('#mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {if(event.key === 'Escape')closeMenu();});
document.addEventListener('click', event => {if(!$('.header').contains(event.target))closeMenu();});
window.matchMedia('(min-width:1101px)').addEventListener('change', event => {if(event.matches)closeMenu();});
function headerState() {$('.header').classList.toggle('scrolled', window.scrollY > 10);}
window.addEventListener('scroll',headerState,{passive:true}); headerState();

const directions = {
  social:{number:'01',title:'Социальные инициативы и волонтёрство',description:'Быть рядом — уже многое. Объединяем людей, готовых делиться временем, опытом и заботой.',items:['Добровольческая и гуманитарная деятельность','Социальная поддержка и помощь людям','Содействие социальной адаптации','Общественные и волонтёрские инициативы']},
  culture:{number:'02',title:'Культура и творчество',description:'Создаём пространство для творческого диалога. Помогаем талантам находить единомышленников, а идеям — свою аудиторию.',items:['Концерты и выставки','Музыкальные и литературные проекты','Поэзия, живопись и другие виды творчества','Культурно-просветительские мероприятия']},
  media:{number:'03',title:'Кино, музыка и медиа',description:'У каждой истории есть голос. Поддерживаем инициативы, которые позволяют услышать и увидеть друг друга.',items:['Художественные и документальные фильмы','Музыкальные и телевизионные проекты','Кинопоказы','Сценарные, издательские и творческие проекты']},
  family:{number:'04',title:'Семья, образование и просвещение',description:'Учиться, пробовать новое и проводить время вместе. Поддерживаем идеи, которые связывают поколения.',items:['Семейные мероприятия','Мастер-классы и лекции','Образовательные и просветительские программы','Мероприятия для детей и взрослых']},
  veterans:{number:'05',title:'Поддержка ветеранов боевых действий',description:'Помогаем находить новые возможности, восстанавливать социальные связи и реализовывать свои способности.',items:['Социальная адаптация','Поддержка культурной, творческой и профессиональной деятельности','Спортивные и просветительские инициативы','Содействие юридической помощи']},
  community:{number:'06',title:'Общественные и патриотические проекты',description:'Уважение к корням и открытость друг другу. Поддерживаем инициативы, сохраняющие культуру и историческую память.',items:['Межнациональное сотрудничество','Сохранение культурных традиций и исторической памяти','Военно-патриотические мероприятия','Общественные инициативы']}
};
function showDirection(key, trigger) {
  const d = directions[key]; if(!d)return;
  openDialog(`<div class="eyebrow">НАПРАВЛЕНИЕ ${d.number} / КУНАКИ</div><h2 id="dialog-title">${d.title}</h2><p>${d.description}</p><ul>${d.items.map(i=>`<li>${i}</li>`).join('')}</ul><p class="dialog-note">Направления основаны на уставе организации. Конкретные инициативы и возможности участия можно обсудить с командой.</p>`,trigger);
}
const projects = {
  pokrov:{type:'СОЦИАЛЬНАЯ ИНИЦИАТИВА · ПОКРОВ',title:'Помощь детскому дому в Покрове',body:'Одна из первых инициатив «Кунаки» — помощь в ремонте и отделке актового зала детского дома в городе Покрове.',body2:'Инициатива относится к социальным проектам организации.',note:'Свяжитесь с командой, чтобы узнать о текущем этапе проекта и возможностях участия.'},
  poetry:{
    type:'ПРИ ПОДДЕРЖКЕ АНО «КУНАКИ»',
    title:'«От сердца к сердцу без брони»',
    body:'Культурно-патриотический проект Александра Гущева для школьников разных возрастов и студентов. Его цель — пробудить у ребят интерес к литературе и искусству, воспитать любовь к Родине и уважение к истории своей страны.',
    body2:'На уроках мужества ребята встречаются с участниками специальной военной операции и волонтёрами. Они задают вопросы, обсуждают реальные истории о дружбе и взаимовыручке, исполняют патриотические песни и создают иллюстрации к книгам.',
    sections:[
      {
        title:'Как проходят встречи',
        paragraphs:[
          'Для каждой школы, колледжа или вуза организаторы подбирают программу с учётом возраста ребят. Вместе с ними во встречах участвуют родители и педагоги.',
          'Александр Гущев — участник СВО, доброволец БАРС-15 и подразделения специального назначения «Ахмат». Он читает свои стихи и рассказывает о событиях, которым они посвящены. Ребята могут спросить автора, что помогало ему справляться со страхом и как товарищи поддерживали друг друга.',
          'Участники гуманитарных миссий показывают видеосюжеты и рассказывают, как собирают и доставляют помощь на фронт, поддерживают раненых и помогают мирным жителям.'
        ]
      },
      {
        title:'Книги с рисунками детей',
        paragraphs:[
          'На благотворительные средства вышли два сборника стихов Александра Гущева о войне и мире, дружбе и потерях. Иллюстрации к ним нарисовали школьники из Самарской области и Донецка.'
        ]
      },
      {
        title:'Где проходят встречи',
        paragraphs:[
          'Встречи проекта уже прошли в Тольятти, Самаре, Новокуйбышевске и сёлах Ставропольского района Самарской области.',
          'Вместе с гуманитарными миссиями команда проводит встречи для детей и раненых военнослужащих в госпиталях Самарской области и Донецка.',
          'Александр Гущев также участвовал в патриотических мероприятиях в Уфе, Санкт-Петербурге и Краснодаре.'
        ]
      },
      {
        title:'Планы и сотрудничество',
        paragraphs:[
          'Команда планирует проводить встречи в новых городах и сёлах, выпускать сборники и организовывать конкурсы детских иллюстраций и творческих работ.',
          'АНО «КУНАКИ» поддерживает авторский проект Александра Гущева. К сотрудничеству приглашаем школы, колледжи, вузы, культурные площадки, общественные организации, авторов и добровольцев.'
        ]
      }
    ],
    note:`По вопросам встреч и сотрудничества пишите на <a href="mailto:${mail}">${mail}</a>.`
  },
  future:{type:'ПЛАНИРУЕТСЯ · КУЛЬТУРА И МЕДИА',title:'Новые истории — впереди',body:'В перспективе «Кунаки» планируют представить творческие, музыкальные и кинематографические проекты.',body2:'Если у вас есть замысел, опыт или желание найти команду, расскажите о себе. Начать можно с короткого письма — вместе обсудим возможности сотрудничества.',note:'Этот блок посвящён планируемым направлениям. Даты и конкретные проекты пока не объявлены.'}
};
function showProject(key,trigger) {
  const p=projects[key];if(!p)return;
  const copyButton = p.sections ? `
    <button class="project-copy" type="button" data-copy="${key}" aria-label="Скопировать описание проекта" title="Скопировать описание">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="8" y="8" width="13" height="13" rx="2"/>
        <path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/>
      </svg>
    </button>` : '';
  const sections = (p.sections || []).map(section => `
    <details class="project-details">
      <summary>${section.title}</summary>
      ${section.paragraphs.map(text => `<p>${text}</p>`).join('')}
    </details>`).join('');
  openDialog(`<div class="eyebrow">${p.type}${copyButton}</div><h2 id="dialog-title">${p.title}</h2><p>${p.body}</p><p>${p.body2}</p>${sections}<p class="dialog-note">${p.note}</p>`,trigger);
}
function openLinkedProject() {
  const card = document.getElementById(location.hash.slice(1));
  if (!card?.classList.contains('project-card')) return;
  if (card.hidden) $('[data-filter="all"]').click();
  const cover = $('.project-cover', card);
  showProject(cover.dataset.project, cover);
}
window.addEventListener('hashchange', openLinkedProject);
window.addEventListener('load', openLinkedProject);
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  $$('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  const filter=button.dataset.filter;
  $$('.project-card').forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);
  $('#filter-announcement').textContent=`Показано инициатив: ${$$('.project-card').filter(c=>!c.hidden).length}`;
}));

const legalText="Карточка организации АНО «Кунаки»\nПолное наименование организации: Автономная некоммерческая организация «Центр Поддержки Культурных и Социальных Инициатив «КУНАКИ»\nСокращенное наименование: АНО «ЦПКСИ «КУНАКИ»\nИНН / КПП: 3700039908 / 370001001\nОГРН, дата регистрации: 1263700003973, 24.08.2026\nРуководитель: Директор Овсянников Алексей Валерьевич, / действует на основании Устава\nОКПО: 72483518\nЮр.адрес: 153003, Ивановская область, г.Иваново, ул.Зверева, д.8\nПочтовый адрес:: 153003, Ивановская область, г.Иваново, ул.Зверева, д.8\nСистема налогообложения: УСН (6%, доходы)\nПлатежные реквизиты: р/сч 40703810920000011274 / ООО «Банк Точка» / БИК 044525104, к/сч 30101810745374525104\nОКВЭД: 94.99, 59.13, 59.14, 69.10, 88.99, 90.01, 90.02, 90.03, 93.19, 94.99.3, 94.99.4, 94.99.9\nТелефон: +7 (922) 604-09-96\ne-mail: Kunaki-ano@mail.ru\nРег.номер в ОСФР: 1406128023\nОператор ЭДО/ Идентификатор ЭДО: ООО «Компания «Тензор» / СБИС / 2BE634ffd5d000c4bcbb20e21a0cd617cfd";
const specialDialogs={
  manifesto:()=>`<div class="eyebrow">МАНИФЕСТ КУНАКИ</div><h2 id="dialog-title">Всё начинается<br>с человека.</h2><p>С его идеи, характера, таланта, поступка и желания что-то изменить.</p><p>Каждый человек обладает собственной силой. Но когда встречаются люди, объединённые общими ценностями и стремлением создавать что-то значимое, эта сила становится больше.</p><p>Мы верим в людей, в силу команды и в возможности, которые рождаются благодаря единству.</p><p>Мы объединяем людей, поддерживаем инициативы и помогаем идеям становиться реальностью.</p><p><strong>Потому что за каждым большим делом всегда стоят люди.</strong></p>`,
  documents:()=>`<div class="eyebrow">ОФИЦИАЛЬНАЯ ИНФОРМАЦИЯ</div><h2 id="dialog-title">Документы<br>и реквизиты</h2><p>Автономная некоммерческая организация «Центр Поддержки Культурных и Социальных Инициатив «КУНАКИ»</p><dl class="legal-list"><dt>Кратко</dt><dd>АНО «ЦПКСИ «КУНАКИ»</dd><dt>ИНН / КПП</dt><dd>3700039908 / 370001001</dd><dt>ОГРН</dt><dd>1263700003973</dd><dt>Регистрация</dt><dd>24 августа 2026 года</dd><dt>Адрес</dt><dd>153003, Ивановская область,<br>г. Иваново, ул. Зверева, д. 8</dd><dt>Директор</dt><dd>Овсянников Алексей Валерьевич</dd><dt>Банк</dt><dd>ООО «Банк Точка»</dd><dt>Расчётный счёт</dt><dd>40703810920000011274</dd><dt>БИК</dt><dd>044525104</dd><dt>Корр. счёт</dt><dd>30101810745374525104</dd><dt>Телефон</dt><dd><a href="tel:+79226040996">+7 (922) 604-09-96</a></dd><dt>Почта</dt><dd><a href="mailto:${mail}">${mail}</a></dd></dl><button class="copy-button" data-copy="legal">Скопировать реквизиты</button><div class="document-links"><a href="assets/documents/organization-card.pdf" target="_blank" rel="noopener noreferrer">Карточка организации (PDF)</a><a href="assets/documents/organization-card.docx" download="Kartochka_organizatsii_ANO_KUNAKI_11.docx">Скачать DOCX</a></div>`,
  credits:()=>`<div class="eyebrow">ОБ ИЗОБРАЖЕНИЯХ</div><h2 id="dialog-title">Истории в коллаже</h2><p>Панорамы регионов и чёрно-белые руки — художественные иллюстрации, созданные с помощью ИИ для этой вариации сайта. Это не фотоотчёты о проектах и не сведения о географии работы АНО.</p><p>Фотографии в разделе «Команда» предоставлены для сайта. Изображения людей в других разделах иллюстративные и не являются портретами команды.</p><div class="credit-list"><p><a href="assets/credits/collage-sources.json" target="_blank" rel="noopener noreferrer">Происхождение коллажей</a> · <a href="assets/credits/photo-sources.json" target="_blank" rel="noopener noreferrer">Другие изображения</a></p><p>Знак солнца и леттеринг извлечены из оригинального логобука. Обратный белый леттеринг соответствует утверждённой версии на зелёном.</p><p>Шрифт Manrope: <a href="assets/fonts/OFL.txt" target="_blank" rel="noopener noreferrer">лицензия SIL Open Font License</a>.</p><p>Значки соцсетей — <a href="assets/credits/social-icons-license.txt" target="_blank" rel="noopener noreferrer">Font Awesome, CC BY 4.0</a>.</p></div>`
};
async function copyValue(key) {
  const project = projects[key];
  const value = project ? [project.title, project.body, project.body2].join('\n\n') : legalText;
  try {
    if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);
    else {const input=document.createElement('textarea');input.value=value;input.style.cssText='position:fixed;opacity:0';(dialog.open?dialog:document.body).append(input);input.select();const success=document.execCommand('copy');input.remove();if(!success)throw Error('copy');}
    toast(project ? 'Описание проекта скопировано' : 'Реквизиты скопированы');
  }catch{toast('Не удалось скопировать. Выделите нужный текст вручную.');}
}
document.addEventListener('click',event=>{
  const target=event.target.closest('button');if(!target)return;
  if(target.dataset.direction)showDirection(target.dataset.direction,target);
  else if(target.dataset.project)showProject(target.dataset.project,target);
  else if(target.dataset.dialog&&specialDialogs[target.dataset.dialog])openDialog(specialDialogs[target.dataset.dialog](),target);
  else if(target.dataset.copy)copyValue(target.dataset.copy);
});
// Indicate the currently visible section in both navigation menus.
const sectionNavLinks = $$('.desktop-nav a[href^="#"], #mobile-menu a[href^="#"]');
const pageSections = $$('main section[id]');
let sectionNavFrame = false;
function updateSectionNav(){
  let current = '';
  const threshold = $('.header').offsetHeight + 90;
  pageSections.forEach(section=>{if(section.getClientRects().length && section.getBoundingClientRect().top <= threshold)current = section.id;});
  if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)current='contacts';
  sectionNavLinks.forEach(link=>{if(link.hash === '#' + current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  sectionNavFrame = false;
}
window.addEventListener('scroll',()=>{if(!sectionNavFrame){sectionNavFrame=true;requestAnimationFrame(updateSectionNav);}},{passive:true});
updateSectionNav();

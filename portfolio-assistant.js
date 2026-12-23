(function(){
 const launch=document.createElement('button');launch.className='portfolio-chat-launch';launch.type='button';launch.textContent='Ask about Mark ↗';launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-controls','portfolio-chat');
 const panel=document.createElement('section');panel.className='portfolio-chat';panel.id='portfolio-chat';panel.setAttribute('aria-label','Portfolio guide');
 panel.innerHTML='<div class="portfolio-chat-head"><div><strong>Mark’s Portfolio Guide</strong><small>Quick answers about my work and background</small></div><button class="portfolio-chat-close" type="button" aria-label="Close chat">×</button></div><div class="portfolio-chat-log" role="log" aria-live="polite"></div><div class="portfolio-chat-prompts"><button type="button">Projects</button><button type="button">Skills</button><button type="button">Education</button><button type="button">Contact</button></div><div class="portfolio-chat-note">Preview assistant · Answers are based on information published on this portfolio.</div><form class="portfolio-chat-form"><input aria-label="Ask a question" maxlength="500" placeholder="Ask a question…" required><button type="submit">Send</button></form>';
 document.body.append(launch,panel);
 const log=panel.querySelector('.portfolio-chat-log'),form=panel.querySelector('form'),input=form.querySelector('input');
 function add(text,who){const el=document.createElement('div');el.className='portfolio-chat-msg '+who;el.textContent=text;log.append(el);log.scrollTop=log.scrollHeight;}
 function answer(q){
  const s=q.toLowerCase();
  if(/^(hi|hello|hey|habari|sasa)\b/.test(s))return 'Hello! I can help you explore Mark’s background, projects, technical capabilities and contact details. What would you like to know?';
  if(/project|built|build|sentinel|schoolos|weather|portfolio/.test(s))return 'Selected work includes the Taydence Weather Intelligence API (a tested API integration prototype), a documented CCTV diagnostics case study, Sentinel (in development) and SchoolOS (in progress). The portfolio distinguishes tested work from concepts still being developed. See the Projects section for details.';
  if(/skill|technology|technical|program|code|cctv|network/.test(s))return 'The portfolio highlights Computer Science foundations, web technologies, CCTV systems, systems thinking, product development and technical learning. Mark has documented hands-on CCTV and VMS experience; the site does not claim senior software-engineering experience.';
  if(/education|study|university|degree|uopeople|computer science/.test(s))return 'Mark is currently pursuing a Bachelor of Science in Computer Science through the University of the People. The portfolio also lists CCTV Installation and Management training and other professional development.';
  if(/taydence|business|service|website|hire|quote/.test(s))return 'Taydence Integrated Solutions is a founder-led, currently unregistered Kenyan venture. CCTV and electronic security are current operational services. Website design and development is also offered; larger custom software products remain in development. Website enquiries can be submitted through the Web Services section.';
  if(/contact|email|phone|reach|linkedin|github/.test(s))return 'You can contact Mark at mugunmark527@gmail.com or +254 745 444 796. GitHub: github.com/mugunkmark254. Use the Contact section for the available links.';
  if(/location|where|kenya|eldoret/.test(s))return 'Mark is based in Eldoret, Kenya.';
  if(/experience|work|career|job|employment/.test(s))return 'The Background section summarises Mark’s documented study and work history, including National Youth Service, hospitality operations and technical training. For a role-specific assessment, contact Mark directly.';
  return 'I can currently answer questions about Mark’s published projects, skills, education, Taydence and contact details. Try asking about one of those topics, or email mugunmark527@gmail.com for a specific enquiry.';
 }
 function send(q,who){if(!q.trim())return;add(q,'user');add(answer(q),'bot');}
 launch.addEventListener('click',()=>{const open=panel.classList.toggle('open');launch.setAttribute('aria-expanded',String(open));if(open&&!log.children.length)add('Hi! I’m the portfolio guide. Ask me about Mark’s projects, skills, education or how to get in touch.','bot');if(open)input.focus();});
 panel.querySelector('.portfolio-chat-close').addEventListener('click',()=>{panel.classList.remove('open');launch.setAttribute('aria-expanded','false');launch.focus();});
 form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;send(q);input.value='';input.focus();});
 panel.querySelectorAll('.portfolio-chat-prompts button').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));
})();

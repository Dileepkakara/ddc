
const LOGO_SRC='';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/><circle class="icon-accent" cx="19" cy="5" r="1.25"/></svg>`;
const S=[
['AI & Automation','AI agents, chatbots, WhatsApp, voice and workflows','Put routine conversations and processes on autopilot.','M12 8V5m-2 0h4m-6 3h8a2 2 0 0 1 2 2v7H6v-7a2 2 0 0 1 2-2zm1 3h.01M15 11h.01M9 17v2m6-2v2M4 12h2m12 0h2'],
['Web Development','Business sites, web apps, e-commerce, enterprise','Fast, dependable sites and platforms on the web.','M8 8l-4 4 4 4m8-8 4 4-4 4m-5-7-2 6'],
['Mobile App Development','Android, iOS, Flutter, React Native','Apps that feel at home on every phone.','M6 3h12v18H6zM11 18h2'],
['Software Development','Custom software, ERP, CRM, SaaS, enterprise','Systems shaped around the way you operate.','m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5m-18 5 9 5 9-5'],
['Cloud & DevOps','AWS, migration, infrastructure, CI/CD, servers','Move, ship and run with confidence.','M19.5 14.5A4.5 4.5 0 0 0 18 6h-1A7 7 0 0 0 4 9a4 4 0 0 0 1 8h4m4-2v6m-2-4 2-2 2 2'],
['Cybersecurity & Maintenance','Web and app security, assessment, upkeep','Find weak points early and keep things healthy.','M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4'],
['UI/UX & Digital Design','Product, brand, website and app design','Make complex products clear and enjoyable.','M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4h-1a1 1 0 0 1 0-2H16a5 5 0 0 0 5-5c0-3.9-4-7-9-7zM7 10h.01M10 7h.01M15 7h.01M18 10h.01'],
['Digital Marketing','SEO, performance, social, reputation','Help the right people find and trust you.','M3 11v2a1 1 0 0 0 1 1h2l9 5V5l-9 5H4a1 1 0 0 0-1 1zm3 3 1 5h3l-2-4m10-6a4 4 0 0 1 0 6']];
$('#list').innerHTML=S.map(s=>`<a href="#services">${ic(s[3])}<span><b>${s[0]}</b><small>${s[1]}</small></span></a>`).join('');
$('#cards').innerHTML=S.map(s=>`<a class="card service-card rv" href="#contact">${ic(s[3])}<h3>${s[0]}</h3><p>${s[2]}</p><span>Explore →</span></a>`).join('');
const I=[
['Healthcare','Secure, connected experiences for care teams and patients.','M3 21h18M5 21V5h14v16M9 8h1m4 0h1m-6 4h1m4 0h1m-5-8v4m-2-2h4m-2 9v-3h4v3'],
['Education','Digital learning tools built for students and educators.','m2 9 10-5 10 5-10 5-10-5m4 2v5c3 3 9 3 12 0v-5m4 2v5'],
['Real Estate','Property platforms that simplify discovery and operations.','M3 21h18M5 21V7l7-4 7 4v14M9 10h1m4 0h1m-6 4h1m4 0h1m-4 7v-4h4v4'],
['Finance','Reliable financial products with clear, useful experiences.','M3 3v18h18M7 14l4-4 4 3 5-7m-1 0h1v1'],
['Retail & E-commerce','Connected commerce from product discovery to checkout.','M5 8h14l-1 13H6L5 8zm4 0V6a3 3 0 0 1 6 0v2'],
['Hospitality','Seamless guest journeys and smarter operations.','M4 21V5l8-3 8 3v16m-16 0h16M8 9h1m6 0h1m-7 4h1m6 0h1m-6 8v-4h4v4'],
['Logistics','Visibility and efficiency across the supply chain.','M2 7h12v10H2zM14 10h4l4 4v3h-8m-9 0a2 2 0 1 0 4 0m7 0a2 2 0 1 0 4 0'],
['Startups & Enterprises','Flexible foundations for ambitious new ideas.','M12 2c3 2 5 5 5 9v4l-5 4-5-4v-4c0-4 2-7 5-9zm-3 13-4 2-1 4 6-3m7-3 4 2 1 4-6-3m-6-8h.01']];
$('#inds').innerHTML=I.map((i,n)=>`<article class="card industry-card rv"><div class="industry-top"><span class="industry-icon">${ic(i[2])}</span><span class="industry-number">0${n+1}</span></div><h3>${i[0]}</h3><p>${i[1]}</p><span class="industry-arrow" aria-hidden="true">↗</span></article>`).join('');
$('#fs').innerHTML=S.map(s=>`<a href="#services">${s[0]}</a>`).join('');
$('#fi').innerHTML=I.map(i=>`<a href="#industries">${i[0]}</a>`).join('');
$('#steps').innerHTML=['Discover|Learn the goal','Strategize|Plan the route','Design|Shape the experience','Develop|Build in stages','Validate|Test and refine','Launch|Release with care','Evolve|Improve over time'].map((x,n)=>{const[a,b]=x.split('|');return`<div class="step"><b>0${n+1} ${a}</b><small>${b}</small></div>`}).join('');
if(LOGO_SRC)$$('.logo').forEach(a=>a.innerHTML=`<img src="${LOGO_SRC}" alt="DOUBLE DIGIT">`);
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.12});
$$('.rv,#steps').forEach(e=>io.observe(e));
const themeButton=$('#theme-toggle'),systemTheme=matchMedia('(prefers-color-scheme: dark)');
const savedTheme=()=>{try{const value=localStorage.getItem('ddc-theme');return value==='light'||value==='dark'?value:null}catch(error){console.warn('Theme preference could not be read.',error);return null}};
const syncThemeButton=theme=>{const target=theme==='dark'?'light':'dark';themeButton.setAttribute('aria-label',`Switch to ${target} theme`);themeButton.setAttribute('title',`Switch to ${target} theme`);themeButton.setAttribute('aria-pressed',String(theme==='dark'))};
const setTheme=(theme,persist=true)=>{document.documentElement.dataset.theme=theme;syncThemeButton(theme);if(persist){try{localStorage.setItem('ddc-theme',theme)}catch(error){console.warn('Theme preference could not be saved.',error)}}};
syncThemeButton(document.documentElement.dataset.theme||'light');
themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const followSystemTheme=e=>{if(!savedTheme())setTheme(e.matches?'dark':'light',false)};
if(systemTheme.addEventListener)systemTheme.addEventListener('change',followSystemTheme);else if(systemTheme.addListener)systemTheme.addListener(followSystemTheme);
const svc=$('#svc'),mega=$('#mega'),links=$('.links'),bg=$('#burger'),wide=matchMedia('(min-width:901px)');
const set=o=>{mega.classList.toggle('open',o);svc.setAttribute('aria-expanded',o)};
const menu=o=>{links.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close navigation':'Open navigation')};
let t,h=0;
svc.onclick=()=>set(wide.matches&&Date.now()-h<400?true:!mega.classList.contains('open'));
svc.onmouseenter=()=>{if(wide.matches){clearTimeout(t);h=Date.now();set(true)}};
svc.onmouseleave=()=>{if(wide.matches)t=setTimeout(()=>set(false),400)};
mega.onmouseenter=()=>{if(wide.matches)clearTimeout(t)};
mega.onmouseleave=()=>{if(wide.matches)t=setTimeout(()=>set(false),400)};
bg.onclick=()=>menu(!links.classList.contains('open'));
$$('nav a').forEach(a=>a.addEventListener('click',()=>{set(false);menu(false)}));
addEventListener('keydown',e=>{if(e.key==='Escape'){const wasOpen=links.classList.contains('open');set(false);menu(false);if(wasOpen&&!wide.matches)bg.focus()}});
addEventListener('click',e=>{if(!e.target.closest('nav')){set(false);menu(false)}});
links.addEventListener('focusout',e=>{if(wide.matches&&e.relatedTarget&&e.relatedTarget!==svc&&!mega.contains(e.relatedTarget))set(false)});
addEventListener('scroll',()=>$('header').classList.toggle('top',scrollY<40),{passive:true});$('header').classList.add('top');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const heroCopy=$('.hero-copy');
if(!calm&&heroCopy){let frame;addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>heroCopy.style.setProperty('--hero-shift',`${-Math.min(scrollY,420)*.05}px`))},{passive:true})}
if(!calm)$$('.btn').forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.x-r.width/2)*.12}px,${(e.clientY-r.y-r.height/2)*.2}px)`};b.onmouseleave=()=>b.style.transform=''});
const enquiryForm=$('#enquiry-form');
if(enquiryForm){
const enquiryFields=[$('#enquiry-name'),$('#enquiry-email'),$('#enquiry-service'),$('#enquiry-details')];
const enquiryFeedback=$('#enquiry-feedback'),enquiryDraft=$('#enquiry-draft'),enquirySubmit=enquiryForm.querySelector('button[type="submit"]'),enquirySubmitLabel=enquirySubmit.querySelector('span');
const validateEnquiryField=field=>{
const value=field.value.trim();
let message='';
if(field.required&&!value)message=field.id==='enquiry-service'?'Choose a service.':'This field is required.';
else if(field.type==='email'&&value&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))message='Enter a valid work email address.';
const error=$(`#${field.id}-error`);
field.setAttribute('aria-invalid',String(Boolean(message)));
error.textContent=message;
return !message;
};
enquiryForm.addEventListener('input',event=>{
if(!enquiryFields.includes(event.target))return;
if(event.target.getAttribute('aria-invalid')==='true')validateEnquiryField(event.target);
if(enquiryFeedback.dataset.state==='error'){enquiryFeedback.textContent='';enquiryFeedback.removeAttribute('data-state')}
});
enquiryForm.addEventListener('change',event=>{
if(enquiryFields.includes(event.target)&&event.target.getAttribute('aria-invalid')==='true')validateEnquiryField(event.target);
});
enquiryForm.addEventListener('submit',event=>{
event.preventDefault();
enquiryDraft.hidden=true;
enquiryDraft.removeAttribute('href');
enquiryFeedback.textContent='';
enquiryFeedback.removeAttribute('data-state');
const invalidFields=enquiryFields.filter(field=>!validateEnquiryField(field));
if(invalidFields.length){
enquiryFeedback.dataset.state='error';
enquiryFeedback.textContent='Please correct the highlighted fields before continuing.';
invalidFields[0].focus();
return;
}
const name=$('#enquiry-name').value.trim(),email=$('#enquiry-email').value.trim(),company=$('#enquiry-company').value.trim(),service=$('#enquiry-service').value,details=$('#enquiry-details').value.trim();
const subject=encodeURIComponent(`Business enquiry - ${service}`);
const body=encodeURIComponent(`Full Name: ${name}\nWork Email: ${email}\nCompany: ${company||'Not provided'}\nService: ${service}\n\nProject Details:\n${details}`);
enquirySubmit.disabled=true;
enquirySubmit.setAttribute('aria-busy','true');
enquirySubmitLabel.textContent='PREPARING DRAFT...';
window.setTimeout(()=>{
enquiryDraft.href=`mailto:contact@doibledigit.in?subject=${subject}&body=${body}`;
enquiryDraft.hidden=false;
enquiryFeedback.dataset.state='info';
enquiryFeedback.textContent='Your email draft is ready. Nothing has been sent yet; open the draft to review and send it.';
enquirySubmit.disabled=false;
enquirySubmit.removeAttribute('aria-busy');
enquirySubmitLabel.textContent='SEND ENQUIRY';
},120);
});
enquiryDraft.addEventListener('click',()=>{
enquiryFeedback.textContent='Your email app should open with the draft. The message is not sent until you send it there; this site cannot verify delivery.';
});
}

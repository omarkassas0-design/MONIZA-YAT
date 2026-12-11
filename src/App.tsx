
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Anchor, ArrowDown, ArrowRight, CalendarDays, Check, ChevronDown, Clock3, Globe2, Instagram, Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Ship, Users, X } from 'lucide-react';
import { isSupabaseConfigured, supabase } from './lib/supabase';

type Lang = 'en' | 'tr';
type Yacht = { name: string; tagline: string; description: string; capacity: number; length: string; cabins: number; crew: number; image_url: string; gallery: string[]; whatsapp: string; phone: string; email: string; location: string };

const copy = {
 en: {nav:['The Yacht','Experiences','Gallery','Contact'],eyebrow:'PRIVATE YACHT EXPERIENCES · ISTANBUL',heroTitle:'The Bosphorus,\nall to yourself.',heroText:'A more personal way to discover Istanbul. Step aboard MONIZA and let the city unfold from the water.',explore:'DISCOVER THE YACHT',reserve:'ENQUIRE NOW',scroll:'SCROLL TO EXPLORE',introKicker:'A PRIVATE WORLD ON THE WATER',introTitle:'Not just a journey.\nA moment that stays.',introText:'From the first welcome to the final view of the skyline, every detail is considered. MONIZA is your private setting for unhurried moments, meaningful celebrations and unforgettable views of Istanbul.',discover:'MEET MONIZA',specs:'THE YACHT',specTitle:'Designed for your time at sea.',capacity:'GUESTS',length:'LENGTH',cabins:'CABINS',crew:'CREW',experiences:'MADE FOR YOUR MOMENTS',expTitle:'Your occasion, beautifully at sea.',expText:'Whether it is a quiet escape or a day worth celebrating, we make the Bosphorus feel like yours.',e1:'Bosphorus Cruise',e1d:'See Istanbul from its most beautiful perspective, with the freedom to set your own pace.',e2:'Celebrations',e2d:'Birthdays, anniversaries and intimate gatherings, thoughtfully arranged on board.',e3:'Romantic Moments',e3d:'A private setting for proposals, anniversaries and memories made for two.',e4:'Private Escape',e4d:'Enjoy the water, the skyline and the company you choose — nothing more, nothing less.',gallery:'A CLOSER LOOK',galleryTitle:'The MONIZA feeling.',booking:'LET’S PLAN YOUR TIME AT SEA',bookingTitle:'Your MONIZA experience starts here.',bookingText:'Tell us a little about your plans. Our team will get back to you to shape the details.',name:'Full name',email:'Email address',phone:'Phone number',date:'Preferred date',guests:'Number of guests',occasion:'Occasion',message:'Tell us about your plans',send:'SEND ENQUIRY',sending:'SENDING…',success:'Thank you. Your enquiry has been received.',error:'Something went wrong. Please try again or contact us on WhatsApp.',contact:'GET IN TOUCH',contactTitle:'We would love to hear from you.',location:'Istanbul, Türkiye',footer:'A private yacht. Your own Istanbul.',rights:'All rights reserved.',choose:'Choose an occasion',admin:'ADMIN LOGIN'},
 tr: {nav:['Yatımız','Deneyimler','Galeri','İletişim'],eyebrow:'ÖZEL YAT DENEYİMİ · İSTANBUL',heroTitle:'Boğaz,\nsadece size özel.',heroText:'İstanbul’u keşfetmenin daha özel bir yolu. MONIZA’ya adım atın ve şehrin güzelliğini denizden yaşayın.',explore:'YATI KEŞFEDİN',reserve:'REZERVASYON TALEBİ',scroll:'KEŞFETMEK İÇİN KAYDIRIN',introKicker:'DENİZDE ÖZEL BİR DÜNYA',introTitle:'Sadece bir yolculuk değil.\nUnutulmaz bir an.',introText:'İlk karşılamadan eşsiz şehir manzarasına kadar her detay özenle düşünülür. MONIZA; özel anlarınız, kutlamalarınız ve İstanbul’un büyüleyici manzaraları için size ait bir alan.',discover:'MONIZA İLE TANIŞIN',specs:'YATIMIZ',specTitle:'Denizde geçireceğiniz zaman için tasarlandı.',capacity:'MİSAFİR',length:'UZUNLUK',cabins:'KAMARA',crew:'MÜRETTEBAT',experiences:'ANLARINIZA ÖZEL',expTitle:'Her özel an, denizde daha güzel.',expText:'İster huzurlu bir kaçamak ister kutlamaya değer bir gün olsun, Boğaz’ı sizin için özel kılıyoruz.',e1:'Boğaz Turu',e1d:'İstanbul’u en güzel açıdan keşfedin; kendi temponuzda, size özel bir yolculuk.',e2:'Kutlamalar',e2d:'Doğum günleri, yıl dönümleri ve özel davetler için teknede özenle hazırlanan organizasyonlar.',e3:'Romantik Anlar',e3d:'Evlilik teklifi ve yıldönümleri için sadece size ait romantik bir atmosfer.',e4:'Özel Kaçamak',e4d:'Denizin, şehir manzarasının ve sevdiklerinizin tadını çıkarın.',gallery:'YAKINDAN KEŞFEDİN',galleryTitle:'MONIZA’nın ayrıcalığı.',booking:'DENİZDEKİ ZAMANINIZI PLANLAYALIM',bookingTitle:'MONIZA deneyiminiz burada başlıyor.',bookingText:'Planlarınızdan kısaca bahsedin. Ekibimiz detayları birlikte planlamak için sizinle iletişime geçsin.',name:'Ad soyad',email:'E-posta adresi',phone:'Telefon numarası',date:'Tercih edilen tarih',guests:'Misafir sayısı',occasion:'Organizasyon türü',message:'Planlarınızdan bahsedin',send:'TALEP GÖNDER',sending:'GÖNDERİLİYOR…',success:'Teşekkürler. Talebiniz bize ulaştı.',error:'Bir hata oluştu. Lütfen tekrar deneyin veya WhatsApp üzerinden ulaşın.',contact:'BİZE ULAŞIN',contactTitle:'Sizinle tanışmak isteriz.',location:'İstanbul, Türkiye',footer:'Özel bir yat. Size ait bir İstanbul.',rights:'Tüm hakları saklıdır.',choose:'Organizasyon seçin',admin:'YÖNETİCİ GİRİŞİ'}
};

const fallbackYacht: Yacht = {
 name:'MONIZA',
 tagline:'A private world on the water',
 description:'Discover Istanbul from the Bosphorus aboard MONIZA. Thoughtfully hosted private yacht experiences, made around you.',
 capacity:12,
 length:'—',
 cabins:1,
 crew:2,
 image_url:'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=2200&q=90',
 gallery:[
  'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85'
 ],
 whatsapp:import.meta.env.VITE_WHATSAPP_NUMBER || '',
 phone:'',
 email:'',
 location:'Istanbul, Türkiye'
};

function App(){
 const [lang,setLang]=useState<Lang>('en');
 const [dateMonth,setDateMonth]=useState('');
 const [dateDay,setDateDay]=useState('');
 const [dateYear,setDateYear]=useState(String(new Date().getFullYear()));
 const dateValue=dateMonth && dateDay ? `${dateYear}-${dateMonth.padStart(2,'0')}-${dateDay.padStart(2,'0')}` : '';
 const today=new Date();
 const dateLocale=lang==='en'?'en-US-u-nu-latn':'tr-TR-u-nu-latn';
 const [yacht,setYacht]=useState<Yacht>(fallbackYacht);
 const [mobileOpen,setMobileOpen]=useState(false);
 const [sending,setSending]=useState(false);
 const [notice,setNotice]=useState('');
 const [adminOpen,setAdminOpen]=useState(location.pathname==='/admin');
 const [session,setSession]=useState<any>(null);
 const [loginEmail,setLoginEmail]=useState('');
 const [loginPassword,setLoginPassword]=useState('');
 const [loginError,setLoginError]=useState('');
 const [reservations,setReservations]=useState<any[]>([]);
 const [adminTab,setAdminTab]=useState('overview');
 const [editYacht,setEditYacht]=useState<Yacht>(fallbackYacht);
 const [saving,setSaving]=useState(false);

 const t=copy[lang];
 const wa=yacht.whatsapp || import.meta.env.VITE_WHATSAPP_NUMBER || '';

 useEffect(()=>{
  if(!isSupabaseConfigured)return;
  supabase.from('yachts').select('*').limit(1).maybeSingle().then(({data})=>{
   if(data){
    const merged={...fallbackYacht,...data};
    setYacht(merged);
    setEditYacht(merged);
   }
  });
  supabase.auth.getSession().then(({data})=>setSession(data.session));
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));
  return ()=>subscription.unsubscribe();
 },[]);

 useEffect(()=>{
  if(session&&isSupabaseConfigured){
   supabase.from('reservations').select('*').order('created_at',{ascending:false}).then(({data})=>setReservations(data||[]));
  }
 },[session]);

 const whatsappUrl=wa
  ? `https://wa.me/${wa.replace(/\D/g,'')}?text=${encodeURIComponent(lang==='en'?'Hello MONIZA, I would like to enquire about a private yacht experience.':'Merhaba MONIZA, özel yat deneyimi hakkında bilgi almak istiyorum.')}`
  : '#booking';

 const submit=async(e:FormEvent<HTMLFormElement>)=>{
  e.preventDefault();
  setSending(true);
  setNotice('');
  const fd=new FormData(e.currentTarget);
  const payload={
   name:fd.get('name'),
   email:fd.get('email'),
   phone:fd.get('phone'),
   preferred_date:dateValue||null,
   guests:Number(fd.get('guests')||1),
   occasion:fd.get('occasion'),
   message:fd.get('message'),
   status:'new'
  };
  try{
   if(!isSupabaseConfigured)throw new Error('Supabase is not configured');
   const {error}=await supabase.from('reservations').insert(payload);
   if(error)throw error;
   setNotice(t.success);
   e.currentTarget.reset();
   setDateMonth('');
   setDateDay('');
   setDateYear(String(new Date().getFullYear()));
  }catch{
   setNotice(t.error);
  }finally{
   setSending(false);
  }
 };

 const signIn=async(e:FormEvent)=>{
  e.preventDefault();
  setLoginError('');
  if(!isSupabaseConfigured){
   setLoginError('Connect Supabase first. See README.md.');
   return;
  }
  const {error}=await supabase.auth.signInWithPassword({email:loginEmail,password:loginPassword});
  if(error)setLoginError(error.message);
 };

 const saveYacht=async()=>{
  setSaving(true);
  const {data:existing}=await supabase.from('yachts').select('id').limit(1).maybeSingle();
  const result=existing
   ? await supabase.from('yachts').update(editYacht).eq('id',existing.id)
   : await supabase.from('yachts').insert(editYacht);
  setSaving(false);
  if(!result.error){
   setYacht(editYacht);
   alert('Yacht details saved.');
  }else{
   alert(result.error.message);
  }
 };

 const stats=useMemo(()=>({
  total:reservations.length,
  new:reservations.filter(r=>r.status==='new').length,
  confirmed:reservations.filter(r=>r.status==='confirmed').length
 }),[reservations]);

 if(adminOpen){
  return <div className="admin-shell">
   <aside className="admin-side">
    <a className="brand admin-brand" href="/">
     <span className="brand-mark"><Anchor size={20}/></span>
     <span>MONIZA<small>YACHT</small></span>
    </a>
    <p className="side-label">WORKSPACE</p>
    {session&&['overview','yacht','reservations'].map(tab=>
     <button className={`side-link ${adminTab===tab?'active':''}`} onClick={()=>setAdminTab(tab)} key={tab}>
      {tab==='overview'?'◫':tab==='yacht'?'⚓':'▤'}
      <span>{tab==='overview'?'Overview':tab==='yacht'?'Yacht details':'Enquiries'}</span>
     </button>
    )}
    <button className="side-link" onClick={()=>location.href='/'}>↗ <span>View website</span></button>
    {session&&<button className="side-link logout" onClick={()=>supabase.auth.signOut()}>↪ <span>Sign out</span></button>}
   </aside>
   <main className="admin-main">
    {!session
     ? <div className="login-wrap">
        <div className="login-card">
         <span className="eyebrow">PRIVATE ADMINISTRATION</span>
         <h1>Welcome back.</h1>
         <p>Sign in to manage the MONIZA website.</p>
         <form onSubmit={signIn}>
          <label>Email address<input type="email" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} required/></label>
          <label>Password<input type="password" value={loginPassword} onChange={e=>setLoginPassword(e.target.value)} required/></label>
          {loginError&&<p className="form-error">{loginError}</p>}
          <button className="btn btn-gold full" type="submit">SIGN IN <ArrowRight size={16}/></button>
         </form>
         <a className="back-link" href="/">← Back to website</a>
        </div>
       </div>
     : <>
        <div className="admin-top">
         <div>
          <span className="eyebrow">MONIZA YACHT / ADMIN</span>
          <h1>{adminTab==='overview'?'Overview':adminTab==='yacht'?'Yacht details':'Enquiries'}</h1>
         </div>
         <span className="admin-user"><ShieldCheck size={16}/> Administrator</span>
        </div>
        {adminTab==='overview'&&<>
         <div className="stat-grid">
          <div className="stat-card"><span>Total enquiries</span><strong>{stats.total}</strong></div>
          <div className="stat-card"><span>New enquiries</span><strong>{stats.new}</strong></div>
          <div className="stat-card"><span>Confirmed</span><strong>{stats.confirmed}</strong></div>
         </div>
         <div className="admin-panel">
          <h3>Recent enquiries</h3>
          <ReservationTable rows={reservations.slice(0,6)} refresh={()=>supabase.from('reservations').select('*').order('created_at',{ascending:false}).then(({data})=>setReservations(data||[]))}/>
         </div>
        </>}
        {adminTab==='yacht'&&<div className="admin-panel edit-form">
         <h3>Manage your yacht</h3>
         <p>There is one yacht profile on this website. Update its details here.</p>
         <div className="edit-grid">
          {(['name','tagline','description','capacity','length','cabins','crew','image_url','gallery','whatsapp','phone','email','location'] as (keyof Yacht)[]).map(k=>
           <label key={k} className={['description','image_url','gallery'].includes(k)?'wide':''}>
            {k.replace('_',' ')}
            {k==='description'
             ? <textarea rows={3} value={String(editYacht[k])} onChange={e=>setEditYacht({...editYacht,[k]:e.target.value})}/>
             : k==='gallery'
              ? <textarea rows={4} placeholder="One image URL per line" value={editYacht.gallery.join('\n')} onChange={e=>setEditYacht({...editYacht,gallery:e.target.value.split('\n').map(v=>v.trim()).filter(Boolean)})}/>
              : <input value={String(editYacht[k]??'')} onChange={e=>setEditYacht({...editYacht,[k]:['capacity','cabins','crew'].includes(k)?Number(e.target.value):e.target.value})}/>
            }
           </label>
          )}
         </div>
         <button className="btn btn-gold" onClick={saveYacht} disabled={saving}>{saving?'SAVING…':'SAVE CHANGES'}</button>
        </div>}
        {adminTab==='reservations'&&<div className="admin-panel">
         <h3>All enquiries</h3>
         <ReservationTable rows={reservations} refresh={()=>supabase.from('reservations').select('*').order('created_at',{ascending:false}).then(({data})=>setReservations(data||[]))}/>
        </div>}
       </>
    }
   </main>
  </div>;
 }

 return <div className="site-shell">
  <header className="site-header">
   <a className="brand" href="#home">
    <span className="brand-mark"><Anchor size={20}/></span>
    <span>MONIZA<small>YAT · YACHT</small></span>
   </a>
   <nav className="desktop-nav">
    {t.nav.map((n,i)=><a key={n} href={['#yacht','#experiences','#gallery','#contact'][i]}>{n}</a>)}
   </nav>
   <div className="header-actions">
    <button className="lang-switch" onClick={()=>setLang(lang==='en'?'tr':'en')}>
     <Globe2 size={15}/>{lang==='en'?'TR':'EN'}<ChevronDown size={13}/>
    </button>
    <a href="#booking" className="header-cta">{t.reserve}<ArrowRight size={15}/></a>
    <button className="menu-btn" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button>
   </div>
  </header>

  {mobileOpen&&<nav className="mobile-nav">
   {t.nav.map((n,i)=><a key={n} onClick={()=>setMobileOpen(false)} href={['#yacht','#experiences','#gallery','#contact'][i]}>{n}</a>)}
   <a href="#booking">{t.reserve}</a>
  </nav>}

  <section className="hero" id="home" style={{backgroundImage:`linear-gradient(90deg,rgba(8,19,29,.76),rgba(8,19,29,.18)),linear-gradient(0deg,rgba(8,19,29,.45),transparent 45%),url('${yacht.image_url}')`}}>
   <div className="hero-content">
    <span className="eyebrow gold-line">{t.eyebrow}</span>
    <h1>{t.heroTitle.split('\n').map((s,i)=><span key={i}>{s}{i===0&&<br/>}</span>)}</h1>
    <p>{t.heroText}</p>
    <div className="hero-buttons">
     <a className="btn btn-gold" href="#yacht">{t.explore}<ArrowRight size={16}/></a>
     <a className="text-link" href="#booking">{t.reserve}</a>
    </div>
   </div>
   <div className="hero-bottom"><span>{t.scroll}</span><span className="hero-line"/><span>41°00′ N&nbsp; 29°00′ E</span></div>
   <div className="hero-index">01 <span>/</span> 01</div>
  </section>

  <section className="intro section-pad" id="yacht">
   <div className="intro-image">
    <img src={yacht.gallery?.[0]||fallbackYacht.gallery[0]} alt="MONIZA yacht on the water"/>
    <span className="image-note">ISTANBUL · TÜRKİYE</span>
   </div>
   <div className="intro-copy">
    <span className="eyebrow">{t.introKicker}</span>
    <h2>{t.introTitle.split('\n').map((s,i)=><span key={i}>{s}{i===0&&<br/>}</span>)}</h2>
    <p>{yacht.description||t.introText}</p>
    <a className="under-link" href="#specs">{t.discover}<ArrowRight size={16}/></a>
   </div>
  </section>

  <section className="spec-section" id="specs">
   <div className="spec-photo" style={{backgroundImage:`url('${yacht.image_url}')`}}/>
   <div className="spec-content">
    <span className="eyebrow">{t.specs}</span>
    <h2>{t.specTitle}</h2>
    <div className="spec-grid">
     <div><Users/><strong>{yacht.capacity}</strong><span>{t.capacity}</span></div>
     <div><Ship/><strong>{yacht.length}</strong><span>{t.length}</span></div>
     <div><Anchor/><strong>{yacht.cabins}</strong><span>{t.cabins}</span></div>
     <div><ShieldCheck/><strong>{yacht.crew}</strong><span>{t.crew}</span></div>
    </div>
    <a href="#booking" className="btn btn-outline-light">{t.reserve}<ArrowRight size={16}/></a>
   </div>
  </section>

  <section className="experiences section-pad" id="experiences">
   <div className="section-heading">
    <div><span className="eyebrow">{t.experiences}</span><h2>{t.expTitle}</h2></div>
    <p>{t.expText}</p>
   </div>
   <div className="experience-grid">
    {[
     {n:'01',title:t.e1,desc:t.e1d,icon:<Ship/>},
     {n:'02',title:t.e2,desc:t.e2d,icon:<CalendarDays/>},
     {n:'03',title:t.e3,desc:t.e3d,icon:<Anchor/>},
     {n:'04',title:t.e4,desc:t.e4d,icon:<WavesIcon/>}
    ].map(x=><div className="experience-card" key={x.n}>
     <span className="exp-num">{x.n}</span>
     <div className="exp-icon">{x.icon}</div>
     <h3>{x.title}</h3>
     <p>{x.desc}</p>
     <a href="#booking" aria-label={x.title}><ArrowRight size={18}/></a>
    </div>)}
   </div>
  </section>

  <section className="gallery-section" id="gallery">
   <div className="gallery-head">
    <div><span className="eyebrow">{t.gallery}</span><h2>{t.galleryTitle}</h2></div>
    <span className="gallery-count">MONIZA / 001</span>
   </div>
   <div className="gallery-grid">
    <img src={yacht.gallery?.[0]||fallbackYacht.gallery[0]} alt="Yacht exterior"/>
    <img src={yacht.gallery?.[1]||fallbackYacht.gallery[1]} alt="Yacht at sea"/>
    <img src={yacht.gallery?.[2]||fallbackYacht.gallery[2]} alt="Yacht experience"/>
   </div>
  </section>

  <section className="booking-section section-pad" id="booking">
   <div className="booking-copy">
    <span className="eyebrow">{t.booking}</span>
    <h2>{t.bookingTitle}</h2>
    <p>{t.bookingText}</p>
    <div className="booking-detail"><MapPin/><span>{yacht.location||t.location}</span></div>
    <div className="booking-detail"><Clock3/><span>Private experiences · By reservation</span></div>
   </div>
   <form className="booking-form" onSubmit={submit}>
    <div className="form-row">
     <label>{t.name}<input name="name" required placeholder={lang==='en'?'Your name':'Adınız'}/></label>
     <label>{t.email}<input name="email" type="email" required placeholder="you@example.com"/></label>
    </div>
    <div className="form-row">
     <label>{t.phone}<input name="phone" required placeholder="+90"/></label>
     <label>{t.date}
      <div className="date-selects" style={{display:'grid',gridTemplateColumns:'1.2fr .8fr 1fr',gap:'8px'}}>
       <select aria-label={lang==='en'?'Month':'Ay'} value={dateMonth} onChange={e=>{setDateMonth(e.target.value);setDateDay('')}}>
        <option value="">{lang==='en'?'Month':'Ay'}</option>
        {Array.from({length:12},(_,i)=>i+1).filter(m=>Number(dateYear)>today.getFullYear()||m>=today.getMonth()+1).map(m=>{
         const v=String(m).padStart(2,'0');
         return <option key={v} value={v}>{new Intl.DateTimeFormat(dateLocale,{month:'long'}).format(new Date(2026,m-1,1))}</option>
        })}
       </select>
       <select aria-label={lang==='en'?'Day':'Gün'} value={dateDay} onChange={e=>setDateDay(e.target.value)}>
        <option value="">{lang==='en'?'Day':'Gün'}</option>
        {Array.from({length:dateMonth?new Date(Number(dateYear),Number(dateMonth),0).getDate():31},(_,i)=>i+1).filter(d=>!(Number(dateYear)===today.getFullYear()&&Number(dateMonth)===today.getMonth()+1)||d>=today.getDate()).map(d=>{
         const v=String(d).padStart(2,'0');
         return <option key={v} value={v}>{v}</option>
        })}
       </select>
       <select aria-label={lang==='en'?'Year':'Yıl'} value={dateYear} onChange={e=>{setDateYear(e.target.value);setDateMonth('');setDateDay('')}}>
        {Array.from({length:6},(_,i)=>{
         const v=String(today.getFullYear()+i);
         return <option key={v} value={v}>{v}</option>
        })}
       </select>
      </div>
      <input type="hidden" name="date" value={dateValue}/>
     </label>
    </div>
    <div className="form-row">
     <label>{t.guests}<input name="guests" type="number" min="1" max={yacht.capacity} defaultValue="2"/></label>
     <label>{t.occasion}
      <select name="occasion" defaultValue="">
       <option value="" disabled>{t.choose}</option>
       {(lang==='en'?['Bosphorus cruise','Birthday','Proposal / Anniversary','Private event','Other']:['Boğaz turu','Doğum günü','Evlilik teklifi / Yıl dönümü','Özel etkinlik','Diğer']).map(o=><option key={o}>{o}</option>)}
      </select>
     </label>
    </div>
    <label>{t.message}<textarea name="message" rows={3} placeholder={lang==='en'?'Anything we should know?':'Eklemek istedikleriniz…'}/></label>
    <button className="btn btn-gold submit-btn" disabled={sending}>{sending?t.sending:t.send}<ArrowRight size={16}/></button>
    {notice&&<p className={notice===t.success?'form-success':'form-error'}>{notice}</p>}
    <small className="form-privacy">By submitting, you agree to be contacted about your enquiry.</small>
   </form>
  </section>

  <footer id="contact">
   <div className="footer-main">
    <div>
     <a className="brand footer-brand" href="#home"><span className="brand-mark"><Anchor size={20}/></span><span>MONIZA<small>YAT · YACHT</small></span></a>
     <p>{t.footer}</p>
    </div>
    <div className="footer-contact">
     <span className="eyebrow">{t.contact}</span>
     <h3>{t.contactTitle}</h3>
     <a href={wa?`https://wa.me/${wa.replace(/\D/g,'')}`:'#booking'}><MessageCircle size={16}/> WhatsApp</a>
     {yacht.phone&&<a href={`tel:${yacht.phone}`}><Phone size={16}/>{yacht.phone}</a>}
     {yacht.email&&<a href={`mailto:${yacht.email}`}><Mail size={16}/>{yacht.email}</a>}
     <span><MapPin size={16}/>{yacht.location||t.location}</span>
    </div>
    <div className="footer-social">
     <span className="eyebrow">FOLLOW OUR JOURNEY</span>
     <a href="#gallery"><Instagram/> Instagram</a>
     <a className="admin-link" href="/admin">{t.admin}</a>
    </div>
   </div>
   <div className="footer-bottom">
    <span>© {new Date().getFullYear()} MONIZA YACHT. {t.rights}</span>
    <span>ISTANBUL · TÜRKİYE</span>
   </div>
  </footer>

  <a className="whatsapp-float" href={whatsappUrl} target={wa?'_blank':undefined} rel="noreferrer" aria-label="Chat on WhatsApp">
   <MessageCircle size={27}/><span className="wa-tooltip">WhatsApp</span>
  </a>
 </div>;
}

function WavesIcon(){return <span className="waves-symbol">≈</span>}

function ReservationTable({rows,refresh}:{rows:any[];refresh:()=>void}){
 const update=async(id:string,status:string)=>{
  await supabase.from('reservations').update({status}).eq('id',id);
  refresh();
 };
 return <div className="table-wrap">
  <table>
   <thead><tr><th>CLIENT</th><th>DATE</th><th>GUESTS</th><th>OCCASION</th><th>STATUS</th></tr></thead>
   <tbody>
    {rows.map(r=><tr key={r.id}>
     <td><strong>{r.name}</strong><small>{r.email}</small></td>
     <td>{r.preferred_date||'—'}</td>
     <td>{r.guests}</td>
     <td>{r.occasion||'—'}</td>
     <td>
      <select value={r.status} onChange={e=>update(r.id,e.target.value)}>
       <option value="new">New</option>
       <option value="contacted">Contacted</option>
       <option value="confirmed">Confirmed</option>
       <option value="cancelled">Cancelled</option>
      </select>
     </td>
    </tr>)}
    {!rows.length&&<tr><td colSpan={5} className="empty">No enquiries yet.</td></tr>}
   </tbody>
  </table>
 </div>;
}

export default App;

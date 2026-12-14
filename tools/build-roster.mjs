import {readFileSync,writeFileSync} from 'node:fs';
import {chdir} from 'node:process';
import {fileURLToPath} from 'node:url';
chdir(fileURLToPath(new URL('..',import.meta.url)));
  // Roster data, from the "Cooking Vlogs Roaster TEC" sheet (November 2026).
  // yt.followers / yt.avg are optional: leave them out to hide the YouTube numbers.
  // tint = the colour behind the card text (pick one from the photo).
  const C = [
    {
      id:'tpf', name:'The Pahadi Family', handle:'thepahaadifamily', people:'',
      cat:'Cooking vlog', hook:'Life in the hills', city:'Himachal', tint:'#b8683f',
      about:'A family in the Himachal hills cooking dishes from every corner of India, from Rajasthani dahi mirchi to sarson ka saag, with mini vlogs of everyday life in the mountains.',
      img:'roster/tpf-portrait.jpg', pos:'center',
      reels:['roster/tpf-reel-1.jpg','roster/tpf-reel-2.jpg','roster/tpf-reel-3.jpg'],
      ig:{url:'https://www.instagram.com/thepahaadifamily/', followers:'90K+', avg:'1.1M+'},
      yt:{url:'https://www.youtube.com/@thepahaadifamily', followers:'1.5M+', avg:'7.7M+'},
      fit:['Food & FMCG','Kitchen appliances','Quick commerce','Home & lifestyle','Travel & stays'],
      brands:[]
    },
    {
      id:'kk', name:'KK Family Drama', handle:'thekkfamilydrama', people:'Kamlesh & Kavita',
      cat:'Cooking vlog', hook:'Saas-bahu comedy', city:'Gurugram', tint:'#a3354f',
      about:'A saas-bahu duo cooking, joking and bickering in a real Indian home. Snack hacks, festive recipes and family drama that the whole house watches together.',
      img:'roster/kk-portrait.jpg', pos:'center 30%',
      reels:['roster/kk-reel-1.jpg','roster/kk-reel-2.jpg','roster/kk-reel-3.jpg'],
      ig:{url:'https://www.instagram.com/thekkfamilydrama/', followers:'144K+', avg:'1.3M+'},
      yt:{url:'https://www.youtube.com/@kkfamilydrama22', followers:'1.2M+', avg:'5.6M+'},
      fit:['Food & FMCG','Quick commerce','Kitchen appliances','Home & lifestyle','Ethnic wear'],
      brands:['Ecovacs']
    },
    {
      id:'tmv', name:'Tedhe Medhe Vlogs', handle:'_.tedhemedhevlogs', people:'', ex:true,
      cat:'Cooking vlog', hook:'Festive family vlogs', city:'Delhi', tint:'#46658a',
      about:'A Delhi family cooking everyday Indian meals and festive specials at home, mixed with mini vlogs of festivals, outings and family moments.',
      img:'roster/tmv-portrait.jpg', pos:'center',
      reels:['roster/tmv-reel-1.jpg','roster/tmv-reel-2.jpg','roster/tmv-reel-3.jpg'],
      ig:{url:'https://www.instagram.com/_.tedhemedhevlogs/', followers:'18.8K+', avg:'232K+'},
      yt:{url:'https://www.youtube.com/@TEDHEMEDHEVLOGS-7', followers:'332K+', avg:'1M+'},
      fit:['Food & FMCG','Quick commerce','Kitchen appliances','Festive & gifting','Home & lifestyle'],
      brands:[]
    },
    {
      id:'fm', name:'Food Mintos', handle:'foodmintos', people:'', ex:true,
      cat:'Recipes', hook:'Hands-only recipes', city:'Agra', tint:'#7d5a2c',
      about:'Short, hands-only recipe videos: healthy twists, kids’ tiffin ideas, street-food favourites and festive sweets.',
      img:'roster/fm-portrait.jpg', pos:'center 22%',
      reels:['roster/fm-reel-1.jpg','roster/fm-reel-2.jpg','roster/fm-reel-3.jpg'],
      ig:{url:'https://www.instagram.com/foodmintos/', followers:'62.3K+', avg:'670K+'},
      yt:{url:'https://www.youtube.com/@foodmintos'},
      fit:['Healthy food & snacks','Grocery & quick commerce','Kitchen tools','Kids & family brands'],
      brands:[]
    },
    {
      id:'dv', name:'Devlok', handle:'devlokvlogs', people:'Devender',
      cat:'Family vlog', hook:'Siblings, cats & chaos', city:'Dehradun', tint:'#4d6650',
      about:'Family mini vlogs with siblings, two pet cats, home cooking, room makeovers and the everyday chaos of a busy Indian home.',
      img:'roster/dv-portrait.jpg', pos:'center 35%',
      reels:['roster/dv-reel-1.jpg','roster/dv-reel-2.jpg','roster/dv-reel-3.jpg'],
      ig:{url:'https://www.instagram.com/devlokvlogs/', followers:'104K+', avg:'144K+'},
      yt:{url:'https://www.youtube.com/@Devlok01', followers:'773K+', avg:'720K+'},
      fit:['Pet care','Food & FMCG','Home & decor','Beauty & skincare','Home gadgets'],
      brands:['Ramoji Film City']
    }
  ];

  var IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>';
  var YT = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 15l5.2-3L10 9v6zm11.6-7.8c.4 1.5.4 4.8.4 4.8s0 3.3-.4 4.8c-.2.8-.9 1.5-1.7 1.7C18.4 19 12 19 12 19s-6.4 0-7.9-.5c-.8-.2-1.5-.9-1.7-1.7C2 15.3 2 12 2 12s0-3.3.4-4.8c.2-.8.9-1.5 1.7-1.7C5.6 5 12 5 12 5s6.4 0 7.9.5c.8.2 1.5.9 1.7 1.7z"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>';

  var hasYT = function(c){ return !!(c.yt && c.yt.followers); };
  // Cards
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>';
  var EXCL = '<span class="excl">' + STAR + 'Exclusive</span>';
  function cardHTML(c){
    var top = hasYT(c) ? c.yt.avg : c.ig.avg;
    return '<li class="reveal"><a class="card" href="/' + c.slug + '" data-id="' + c.id + '" style="--tint:' + c.tint + '" aria-haspopup="dialog" aria-label="View ' + c.name + (c.ex ? ' (exclusive)' : '') + ' profile">' +
      '<span class="ph"><img src="' + c.img + '" alt="' + c.name + (c.people ? ', ' + c.people : '') + '" style="object-position:' + c.pos + '" loading="' + (c.ex ? 'eager' : 'lazy') + '">' +
        (c.ex ? EXCL : '') +
        '<span class="tag">' + c.cat + '</span>' +
        '<span class="hl"><i>' + PLAY + '</i>' + top + ' avg views</span></span>' +
      '<span class="body">' +
        '<span class="pill">' + c.hook + '</span>' +
        '<span class="nm">' + c.name + '</span>' +
        '<span class="city">' + c.city + '</span>' +
        '<span class="stats">' +
          (hasYT(c) ? '<span><i>' + YT + '</i>' + c.yt.followers + '<span class="sr-only"> YouTube subscribers</span></span>' : '') +
          '<span><i>' + IG + '</i>' + c.ig.followers + '<span class="sr-only"> Instagram followers</span></span>' +
          '<span class="go" aria-hidden="true">' + ARROW + '</span>' +
        '</span>' +
      '</span>' +
    '</a></li>';
  }

const base = 'https://www.theengagecraft.com';
const ideas = {
  fm: ['Hands-only recipes', 'A school tiffin in three steps', 'Open on an empty lunchbox. Show how a spread or snack becomes part of a quick roll, then cut back to the packed box. Keep the ingredient and the texture visible in close-up.'],
  tmv: ['Festive family vlogs', 'The last-minute guest list', 'Start with news that relatives are on their way. A quick grocery order fills the gaps in a festive menu, and the family cooks together before the doorbell rings.'],
  kk: ['Family comedy', 'Two versions of the same snack', 'Kamlesh and Kavita each make a favourite snack with the same kitchen appliance. Let their running commentary carry the demonstration, then ask viewers which version they would try.'],
  dv: ['Family vlogs', 'The cats get the final vote', 'Start with a new pet product or home gadget arriving at the house. The siblings argue about who it’s really for while the cats decide, then show it in everyday use around the home.'],
  tpf: ['Cooking in Himachal', 'A regional recipe in a mountain kitchen', 'Follow one pantry staple from the shelf to a pot of sarson ka saag. Show the family’s technique, the finished dish and the view from the kitchen as everyone sits down to eat.']
};
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const json = obj => JSON.stringify(obj,null,2).replaceAll('<','\\u003c');
const wa = msg => 'https://wa.me/919828022182?text=' + encodeURIComponent(msg);
const email = subject => 'mailto:biing@theengagecraft.com?subject='+encodeURIComponent(subject);
for(const c of C) c.slug = c.name.toLowerCase().replaceAll(' ','-');
const sorted = C.filter(c=>c.ex).concat(C.filter(c=>!c.ex));
let roster = readFileSync('roster.html','utf8');
function fill(tag,id,content){
  const re = new RegExp('(<'+tag+' [^>]*id="'+id+'"[^>]*>)[\\s\\S]*?(</'+tag+'>)');
  if(!re.test(roster)) throw Error('Missing '+id);
  roster = roster.replace(re,(_,open,close)=>open+'\n'+content+'\n'+close);
}
fill('script','roster-data',json(C));
fill('script','roster-schema',json({
  '@context':'https://schema.org','@type':'ItemList',name:'Food and family influencers in India',
  itemListElement:sorted.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,url:base+'/'+c.slug}))
}));
for(const [id,ex] of [['grid-ex',true],['grid',false]]){
  fill('ul',id,C.filter(c=>!!c.ex===ex).map(c=>cardHTML(c).replaceAll(' & ',' &amp; ')).join('\n'));
}
writeFileSync('roster.html',roster);

function page(slug,title,desc,entity,body,img='og-image.png'){
  const url=base+'/'+slug;
  const fullTitle=escape(title+' | The Engage Craft');
  writeFileSync(slug+'.html',`<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${escape(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Engage Craft">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${escape(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}/${img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&amp;family=Instrument+Serif:ital@1&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/talent.css">
<script type="application/ld+json">${json({'@context':'https://schema.org',url,...entity})}</script>
</head>
<body>
<header><a href="/"><img src="/logo-light.png" alt="The Engage Craft" width="532" height="145"></a>
<nav><a href="/roster">Roster</a><a href="/influencer">For brands</a><a href="/talent-management">For creators</a></nav></header>
<main>${body}</main>
<footer><a href="/">The Engage Craft</a><a href="/roster">Food &amp; family creators</a><a href="/creators">AI &amp; tech creators</a><a href="mailto:biing@theengagecraft.com">biing@theengagecraft.com</a></footer>
</body></html>
`);
}
function actions(message,label,subject){
  return `<div class="actions"><a class="button" href="${wa(message)}">${label} ↗</a><a href="${email(subject)}">Email our team</a></div>`;
}
function portrait(c){
  return `<img class="portrait" src="/${c.img}" alt="${escape(c.name)}" style="object-position:${c.pos}" fetchpriority="high">`;
}
for(const c of C){
  const [format,idea,copy]=ideas[c.id];
  const name=escape(c.name);
  const stats = [['Instagram followers',c.ig.followers],['Avg. views per Reel',c.ig.avg]];
  if(hasYT(c)) stats.push(['YouTube subscribers',c.yt.followers],['Avg. views per Short',c.yt.avg]);
  const book=actions('Hi The Engage Craft, we’d like to check rates and availability for '+c.name+'.\nBrand and product: \nFormat: \nLaunch date: \nBudget: ','Enquire on WhatsApp',c.name+' brand collaboration');
  page(c.slug,c.name+' – Brand Collaborations',`Book ${c.name} for ${format.toLowerCase()} through The Engage Craft. See content examples, audience numbers and campaign ideas. Ask for rates and dates.`,
    {'@type':'WebPage',name:c.name+' brand collaborations',mainEntity:{'@type':'Thing',name:c.name,description:c.about,image:base+'/'+c.img,sameAs:[c.ig.url,c.yt.url]}},
    `<section class="hero">
<div><a class="kicker" href="/roster">← Food &amp; family roster</a>
<h1>${name}</h1><p class="byline">${c.people?escape(c.people)+' · ':''}${c.city} · ${format}${c.ex?' · Exclusive to The Engage Craft':''}</p>
<p>${escape(c.about)}</p>${book}
<div class="social"><a href="${c.ig.url}">@${c.handle} ↗</a><a href="${c.yt.url}">YouTube ↗</a></div></div>
${portrait(c)}</section>
<section class="paper"><div class="wrap"><h2>Audience snapshot</h2>
<dl>${stats.map(([label,n])=>`<div><dt>${label}</dt><dd>${n}</dd></div>`).join('')}</dl>
<small>November 2026 · Historical averages. Ask for current insights before booking.</small></div></section>
<section class="split"><div class="stills">${c.reels.map((src,i)=>`<img src="/${src}" loading="lazy" alt="${name} video still ${i+1}">`).join('')}</div>
<div><p class="kicker">Sample campaign idea</p><h2>${idea}</h2><p>${copy}</p>
<p><strong>Brand fit</strong> · ${c.fit.map(escape).join(' · ')}</p>
${c.brands.length?'<p>Previous collaboration · '+c.brands.join(', ')+'</p>':''}
<a href="/influencer">Plan a campaign →</a></div></section>`,c.img);
}
const service = name=>({'@type':'Service',name,areaServed:'India',provider:{'@type':'Organization','@id':base+'/#agency',name:'The Engage Craft'}});
function pair(a,b){
  return '<div class="pair">'+[a,b].map(id=>{const c=C.find(x=>x.id===id);return `<a href="/${c.slug}">${portrait(c)}<span>${c.name} ↗</span></a>`}).join('')+'</div>';
}
page('influencer','Food & Family Influencer Marketing Agency in India',
  'Hire Indian cooking influencers and family vloggers for Instagram Reels and YouTube Shorts. Get a creator shortlist, campaign quote and reporting from The Engage Craft.',
  service('Food and family influencer marketing'),
  `<section class="hero"><div><p class="kicker">Influencer marketing · India</p>
<h1>Find the right creator for <em>your brand.</em></h1>
<p>Launch a snack, demonstrate a kitchen appliance or bring a festive offer into a family vlog. We match your brief with Indian food and family creators and manage the campaign from first quote to final report.</p>
${actions('Hi The Engage Craft, please shortlist creators for our campaign.\nProduct: \nAudience and region: \nBudget: \nDates: \nReels or Shorts: \nAd usage: ','Send a brief on WhatsApp','Creator campaign brief')}</div>${pair('fm','kk')}</section>
<section class="paper"><div class="wrap"><p class="kicker">Casting guide</p><h2>What should viewers see?</h2>
${['fm','kk','tmv','tpf'].map((id,i)=>{const c=C.find(x=>x.id===id);return `<article><h3><a href="/${c.slug}">${c.name} ↗</a></h3><p>${['For a visible product demonstration, use a hands-only recipe. A tight shot of a spread going into a tiffin roll can explain the product in seconds.','For a household product, give two generations a reason to disagree. The saas-bahu format makes room for a demonstration inside a familiar family joke.','For festive gifting or quick commerce, build the story around a Delhi family preparing for guests. The order or unboxing gives the product a natural entrance.','For a staple or regional ingredient, follow a recipe from preparation to a shared meal in the hills of Himachal.'][i]}</p></article>`}).join('')}
<div class="actions"><a class="button" href="/roster">Compare creator numbers →</a><a href="/creators">Explore AI &amp; tech</a></div></div></section>
<section class="wrap"><h2>How to get a campaign quote</h2>
<article><h3>Share the brief</h3><p>Send your product link, audience, target regions, budget range and launch date. If you need paid ad usage or category exclusivity, include the duration so we can price it in.</p></article>
<article><h3>Review the shortlist</h3><p>We check creator availability and rates. Compare the proposed Reels or Shorts, the concept and the posting schedule before approving the plan.</p></article>
<article><h3>Approve and measure</h3><p>We coordinate scripts and content review, then share the live links and report on reach and engagement. For sales campaigns, send a tracking link or creator code with the brief.</p></article>
<div class="actions"><a href="/roster#contact">Request rates and availability →</a><a href="/influencer-cost-calculator">Compare costs with our CPV and CPM calculator</a></div></section>`);
page('talent-management','Creator Talent Management Agency in India',
  'Apply to The Engage Craft for food and family creator management in India. Get help with brand partnerships, rate negotiation, briefs, approvals and payments.',
  service('Creator talent management'),
  `<section class="hero"><div><p class="kicker">Creator talent management · India</p>
<h1>You create. <em>We handle the deals.</em></h1>
<p>Make recipe Reels, cooking Shorts or family vlogs? Join The Engage Craft’s food and family roster. We find brand partners, negotiate rates and follow up on payments.</p>
${actions('Hi The Engage Craft, I’d like to apply for representation.\nName and city: \nInstagram or YouTube: \nLanguages: \nRecent work: \nTypical views: \nExisting representation: ','Apply on WhatsApp','Creator management application')}</div>${pair('tmv','tpf')}</section>
<section class="paper"><div class="wrap"><p class="kicker">Working together</p><h2>What a talent manager does</h2>
<article><h3>Find relevant brands</h3><p>We look at your format and audience when matching briefs. A hands-only recipe might suit a kitchen tool, while a family comedy sketch could introduce a new snack.</p></article>
<article><h3>Negotiate the details</h3><p>We discuss rates, deliverables and posting dates with the brand. Before agreeing, check how long the brand wants to use your video and whether the deal restricts work with other brands.</p></article>
<article><h3>Manage the follow-up</h3><p>We coordinate the brief, script feedback and approvals, then follow up with the brand on payment after publication.</p></article>
<a href="/roster">Meet the creators we manage →</a></div></section>
<section class="wrap"><h2>What to send with your application</h2>
<p>Share your Instagram or YouTube link, city and the languages you create in. Pick two videos that show your usual style. Include typical recent views and audience locations if available.</p>
<p>If someone already handles your partnerships, tell us which platforms or categories they cover. Ask about commission, exclusivity and payment terms before signing.</p>
${actions('Hi The Engage Craft, I’d like to apply for talent management. My channel link is ','Share your channel','Creator management application')}</section>`);
page('influencer-cost-calculator','Influencer CPV & CPM Calculator in INR',
  'Calculate cost per view and cost per thousand impressions for Instagram Reels and YouTube Shorts in Indian rupees. Compare creator quotes with a worked example.',
  {'@type':'WebApplication',name:'Influencer cost calculator',applicationCategory:'BusinessApplication',operatingSystem:'Any',
   offers:{'@type':'Offer',price:0,priceCurrency:'INR'}},readFileSync('tools/calculator.fragment','utf8'));
const paths=['','influencer-cost-calculator','roster','influencer','talent-management','creators','clips',...sorted.map(c=>c.slug)];
writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p=>'  <url><loc>'+base+'/'+p+'</loc></url>').join('\n')}
</urlset>
`);

// Keep the tech roster readable before its interactive filters initialise.
const tech=readFileSync('creators.html','utf8');
const rows=tech.split('var C=[')[1].split('];')[0].split("{h:'").slice(1);
const links=rows.map(row=>{
  const field=key=>row.match(new RegExp("\\b"+key+":'([^']+)'"))[1];
  return `<a class="card" style="color:inherit" href="${escape(field('ig'))}">${escape(field('n'))} · ${escape(field('ni'))}</a>`;
});
if(!links.length) throw Error('No tech profiles found');
const nl=tech.includes('\r\n')?'\r\n':'\n';
writeFileSync('creators.html',tech.replace(/(<div class="grid" id="grid">)[\s\S]*?<\/div>/,
  (_,open)=>[open,...links,'</div>'].join(nl)));

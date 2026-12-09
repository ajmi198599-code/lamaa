import {planDetails} from './plans.mjs';
export function estimate(config, order) {
 const p=config.packages.find(p=>p.id===order.package);
 if(!p||!config.workers.includes(order.workers)||!config.hours.includes(order.hours)||!Number.isFinite(p.rate)||p.rate<0) throw new Error("Invalid package or quantity");
 const {visits}=planDetails(order);
 return Math.round(p.rate*order.workers*order.hours*visits*100)/100;
}

export function localDate(now=new Date()) { const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Riyadh",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);return ["year","month","day"].map(k=>parts.find(p=>p.type===k).value).join("-");}

export function validate(config, o, now=new Date()) {
 const errors=[];
 try{estimate(config,o)}catch{errors.push("package")}
 const date=String(o.date||"");
 const parsed=new Date(date+"T00:00:00Z");
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==date||date<localDate(now)) errors.push("date");
 if(!config.times.includes(o.time)||new Date(date+"T"+o.time+":00+03:00")<=now) errors.push("time");
 if(!config.areas.some(a=>a.id===o.area)) errors.push("area");
 if(!String(o.address||"").trim()||String(o.address).length>200) errors.push("address");
 if(String(o.notes||"").length>300) errors.push("notes");
 if(o.supplies!==undefined&&!['own','quote'].includes(o.supplies)) errors.push('supplies');
 if(!o.consent) errors.push("consent");
 return errors;
}

export function makeMessage(config,o,lang) {
 const {mode,visits,nationality}=planDetails(o);
 const a=lang==="ar", p=config.packages.find(p=>p.id===o.package), area=config.areas.find(x=>x.id===o.area);
 return [a?"طلب حجز لمعة — غير مؤكد":"LAMAA booking request — unconfirmed",(a?"نوع الخدمة: ":"Service: ")+mode[lang],(a?"عدد الزيارات: ":"Visits: ")+visits,(a?"الجنسية المفضلة (حسب التوفر): ":"Nationality preference (subject to availability): ")+nationality[lang],(a?"مواد التنظيف: ":"Supplies: ")+(o.supplies==="quote"?(a?"طلب عرض سعر منفصل":"Separate quote requested"):(a?"متوفرة لدى العميل":"Customer supplied")),(a?"طلب نفس العاملة إن توفرت: ":"Same cleaner if available: ")+(o.sameWorker?(a?"نعم":"Yes"):(a?"لا":"No")),(a?"الحزمة: ":"Package: ")+p[lang],(a?"العاملات: ":"Cleaners: ")+o.workers,(a?"الساعات: ":"Hours: ")+o.hours,(a?"الموعد الأول المطلوب: ":"Requested first visit: ")+o.date+" "+o.time+" (AST)",(a?"الحي: ":"Area: ")+area[lang],(a?"العنوان: ":"Address: ")+o.address,(a?"ملاحظات: ":"Notes: ")+(o.notes||"—"),(a?"السعر التجريبي التقديري: ":"Demo estimate: ")+estimate(config,o)+" SAR"].join("\n");
}

export function whatsappUrl(number,message){return /^[1-9]\d{7,14}$/.test(number)? "https://wa.me/"+number+"?text="+encodeURIComponent(message):null;}

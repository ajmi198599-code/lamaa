// Demonstration only. Rates and availability are not approved.
export const modes=[
 {id:'single',ar:'زيارة واحدة',en:'Single visit',visits:[1]},
 {id:'recurring',ar:'باقة زيارات منتظمة',en:'Recurring visits',visits:[4,8,12]},
 {id:'credits',ar:'رصيد زيارات لمعة',en:'Flexible visit credits',visits:[4,8,12]}
];
export const nationalities=[
 {id:'any',ar:'بدون تفضيل',en:'No preference'},
 {id:'ph',ar:'الفلبين (مثال تجريبي)',en:'Philippines (demo example)'}
];
export const v2Labels={
 ar:{mode:'نوع الخدمة',visits:'عدد الزيارات',nationality:'الجنسية المفضلة (حسب التوفر)',subscriptions:'باقات شهرية ورصيد زيارات',subscriptionIntro:'خيارات تجريبية؛ لا يوجد اشتراك نشط أو رصيد مدفوع. المواعيد والتوفر تحتاج تأكيداً.',firstVisit:'الموعد الأول المطلوب',perVisit:'لكل زيارة',planTotal:'إجمالي الباقة التقديري',choosePlan:'اختيار الباقة',uniform:'تصور الزي الرسمي الجديد: بيج وحجاب أبيض',uniformNote:'مرجع تصميم فقط؛ الصور النهائية قيد الاعتماد.',support:'الدعم وإعادة الحجز',supportNote:'انسخ طلباً جديداً أو أعد استخدام تفاصيله في الجلسة الحالية. التقييمات والسجل الدائم وإدارة الاشتراكات تحتاج نظاماً خلفياً.'},
 en:{mode:'Service type',visits:'Number of visits',nationality:'Preferred nationality (subject to availability)',subscriptions:'Monthly packages and visit credits',subscriptionIntro:'Demo options; no active subscription or paid balance. Dates and availability require confirmation.',firstVisit:'Requested first visit',perVisit:'Per visit',planTotal:'Estimated package total',choosePlan:'Choose plan',uniform:'New uniform concept: beige and white hijab',uniformNote:'Design reference only; final photography pending.',support:'Support and rebooking',supportNote:'Copy a new request or reuse its details during this session. Ratings, permanent history and subscription management require a backend.'}
};
export function planDetails(o){
 const mode=modes.find(x=>x.id===(o.mode??'single'));
 const visits=o.visits??1;
 const nationality=nationalities.find(x=>x.id===(o.nationality??'any'));
 if(!mode||!mode.visits.includes(visits)||!nationality)throw new Error('Invalid service preferences');
 return {mode,visits,nationality};
}

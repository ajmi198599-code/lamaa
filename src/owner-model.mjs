export function scenario(x){
 const {customers,visits,price,cost,fixed}=x;
 if(![customers,visits,price,cost,fixed].every(n=>Number.isFinite(n)&&n>=0)||!Number.isInteger(customers)||!Number.isInteger(visits)||visits<1||visits>31)throw new Error('Invalid scenario');
 const totalVisits=customers*visits,revenue=totalVisits*price,variable=totalVisits*cost,margin=revenue-variable,net=margin-fixed,breakeven=price>cost?Math.ceil(fixed/(price-cost)):null;
 return {totalVisits,revenue,variable,margin,net,breakeven};
}
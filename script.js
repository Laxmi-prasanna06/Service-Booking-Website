"use strict";
// Project constraints: non-empty text, unique ID in SERVICE-0001 form,
// duration > 0, price >= 0 and HH:MM time (00:00 to 23:59).
function validateServices(items) {
  if (!Array.isArray(items) || items.length === 0) return { ok:false, error:"No services available. Please provide service data." };
  const used = new Set();
  for (const s of items) {
    if (!s || typeof s.service_id !== "string" || !/^SERVICE-\d{4}$/.test(s.service_id) || used.has(s.service_id) ||
        typeof s.name !== "string" || !s.name.trim() ||
        !Number.isInteger(s.duration_min) || s.duration_min <= 0 ||
        typeof s.price !== "number" || !Number.isFinite(s.price) || s.price < 0 ||
        typeof s.available_slot !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(s.available_slot)) {
      return {ok:false,error:"Invalid service data. Check ID, name, duration, price and time."};
    }
    used.add(s.service_id);
  }
  return {ok:true,error:""};
}
function renderServices(items) {
  const cards=document.getElementById("cards"), count=document.getElementById("count"), message=document.getElementById("message");
  const result=validateServices(items); cards.replaceChildren();
  if(!result.ok){count.textContent="0 services";message.textContent=result.error;return;}
  message.textContent="";
  const search=document.getElementById("search").value.trim().toLowerCase();
  const slot=document.getElementById("slot").value;
  const sort=document.getElementById("sort").value;
  const filtered=items.filter(s=>(s.name.toLowerCase().includes(search)||s.service_id.toLowerCase().includes(search))&&(!slot||s.available_slot===slot));
  if(sort==="priceAsc") filtered.sort((a,b)=>a.price-b.price);
  else if(sort==="durationAsc") filtered.sort((a,b)=>a.duration_min-b.duration_min);
  else filtered.sort((a,b)=>a.service_id.localeCompare(b.service_id));
  count.textContent=`${filtered.length} of ${items.length} services`;
  if(filtered.length===0)message.textContent="No matching services found.";
  for(const s of filtered) {
    const card=document.createElement("article");card.className="card";
    const id=document.createElement("p");id.className="id";id.textContent=s.service_id;card.append(id);
    const title=document.createElement("h3");title.textContent=s.name;card.append(title);
    for(const [label,value] of [["Duration",`${s.duration_min} min`],["Price",`${s.price} (demo)`],["Available",s.available_slot]]){
      const row=document.createElement("div");row.className="info";
      const text=document.createElement("span");text.textContent=label;
      const strong=document.createElement("strong");strong.textContent=value;
      row.append(text,strong);card.append(row);
    }
    const button=document.createElement("button");button.type="button";button.textContent="Choose service";
    button.setAttribute("aria-label",`Choose ${s.name}, ${s.service_id}`);
    button.addEventListener("click",()=>openBooking(s));card.append(button);cards.append(card);
  }
}
function openBooking(service){
  document.getElementById("selected-service").textContent=`${service.name} (${service.service_id}) at ${service.available_slot}.`;
  document.getElementById("customer").value="";
  document.getElementById("booking").showModal();
}
document.getElementById("cancel").addEventListener("click",()=>document.getElementById("booking").close());
document.getElementById("booking-form").addEventListener("submit",e=>{
  e.preventDefault();
  if(!e.currentTarget.reportValidity()) return;
  document.getElementById("booking").close();
  alert("Demo confirmed! No real booking was created or saved.");
});
for(const id of ["search","slot","sort"])document.getElementById(id).addEventListener(id==="search"?"input":"change",()=>renderServices(SERVICES));
renderServices(SERVICES);

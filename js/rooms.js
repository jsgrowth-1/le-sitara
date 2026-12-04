/* Room data. Quantities are from the brief; prices/availability are NOT invented — set them in the admin (Phase 5).
   WARNING: 6+6+3+4+4 = 23 before Tiny Rooms vs 22 advertised — confirm real counts. */
window.ROOMS = [
 {id:'suite',name:'Suite Room',qty:6,guests:'To be confirmed',beds:'To be confirmed',desc:'A spacious heritage suite looking onto the courtyard.'},
 {id:'triple',name:'Triple Bed Room',qty:6,guests:3,beds:'3 beds',desc:'Comfortable room for small families and friends.'},
 {id:'floor',name:'Floor',qty:3,guests:'To be confirmed',beds:'To be confirmed',desc:'A private floor with shared living comfort.'},
 {id:'four',name:'Four Bed Room',qty:4,guests:4,beds:'4 beds',desc:'Roomy stay for larger families.'},
 {id:'inter',name:'Interconnected Room',qty:4,guests:'To be confirmed',beds:'To be confirmed',desc:'Two connecting rooms, ideal for family groups.'},
 {id:'tiny',name:'Tiny Room',qty:null,guests:'To be confirmed',beds:'To be confirmed',desc:'A compact, quiet room.'}
].map(r=>Object.assign({price:null,available:null,img:`assets/images/rooms/${r.id}.jpg`,facilities:['Free Wi-Fi','Free Parking','24/7 AC']},r));
(function(){
 const fmt=r=>({price:r.price?`₹${r.price} / night`:'Rates on request',av:r.available===null?'Check availability':r.available?'Available':'Fully booked'});
 const list=document.getElementById('room-list');
 if(list)list.innerHTML=ROOMS.map(r=>{const f=fmt(r);return `<article class="tile"><div class="img"><img src="${r.img}" alt="${r.name} at Le Sitara" loading="lazy" width="800" height="600"></div><div class="body"><h3>${r.name}</h3><p class="meta">Guests: ${r.guests} · Beds: ${r.beds}</p><p>${r.desc}</p><p class="meta">${r.facilities.join(' · ')}</p><p><strong>${f.price}</strong> <span class="tag">${f.av}</span></p><div class="actions"><a class="btn btn-outline" href="room-details.html?id=${r.id}">View Details</a><a class="btn btn-primary" href="booking.html?room=${r.id}">Book Now</a></div></div></article>`}).join('');
 const d=document.getElementById('room-detail');
 if(d){const r=ROOMS.find(x=>x.id===new URLSearchParams(location.search).get('id'))||ROOMS[0],f=fmt(r);document.title=`${r.name} | Le Sitara Homestay Kanyakumari`;
  d.innerHTML=`<div class="split"><div class="arch" style="border-radius:var(--r);aspect-ratio:4/3"><img src="${r.img}" alt="${r.name}" width="800" height="600"></div><div><h1>${r.name}</h1><p class="lead">${r.desc}</p><p class="meta" style="margin:1rem 0">Guests: ${r.guests}<br>Beds: ${r.beds}<br>Facilities: ${r.facilities.join(', ')}</p><p><strong>${f.price}</strong> <span class="tag">${f.av}</span></p><p style="margin-top:1.2rem"><a class="btn btn-primary" href="booking.html?room=${r.id}">Book Now</a></p></div></div>`}
})();

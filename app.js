const backdrop=document.getElementById('modalBackdrop');
const modalBody=document.getElementById('modalBody');
const toast=document.getElementById('toast');
const menu=document.getElementById('nav');
document.getElementById('menuToggle').addEventListener('click',()=>menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3000)}
function openModal(type){
  const templates={
    donate:`<h2 id="modalTitle">Share surplus food</h2><p>Tell us what you have. This prototype will demonstrate the listing flow; it does not send a real donation request.</p><form id="demoForm"><div class="field"><label for="food">Food item</label><input id="food" required placeholder="e.g. Vegetable rice"></div><div class="field"><label for="quantity">Quantity / servings</label><input id="quantity" required placeholder="e.g. 10 servings"></div><div class="field"><label for="prepared">When was it prepared?</label><input id="prepared" type="datetime-local" required></div><div class="field"><label for="pickup">Pickup area (not full address)</label><input id="pickup" required placeholder="e.g. Anna Nagar, Chennai"></div><div class="field"><label for="notes">Additional details</label><textarea id="notes" placeholder="Storage and handling details"></textarea></div><p><b>Safety reminder:</b> Only list food that has been safely prepared, stored and transported. Do not donate food if you are unsure it is safe.</p><label class="checkline"><input type="checkbox" required> I confirm the information is accurate and the food is suitable to offer.</label><button class="btn btn-orange" type="submit">Preview donation ↗</button></form>`,
    organisation:`<h2 id="modalTitle">Organisation interest</h2><p>Register your organisation's interest in receiving suitable surplus food. This is a local demo form.</p><form id="demoForm"><div class="field"><label for="org">Organisation name</label><input id="org" required></div><div class="field"><label for="contact">Contact person</label><input id="contact" required></div><div class="field"><label for="email">Email</label><input id="email" type="email" required></div><div class="field"><label for="area">Service area</label><input id="area" placeholder="e.g. Chennai" required></div><div class="field"><label for="types">Food types accepted</label><select id="types"><option>Cooked meals</option><option>Packaged food</option><option>Fresh produce</option><option>Multiple food types</option></select></div><button class="btn btn-orange" type="submit">Submit demo interest ↗</button></form>`,
    login:`<h2 id="modalTitle">Welcome back</h2><p>Sign-in is a visual prototype only. No account or password is created.</p><form id="demoForm"><div class="field"><label for="email">Email</label><input id="email" type="email" required placeholder="you@example.com"></div><div class="field"><label for="password">Password</label><input id="password" type="password" required placeholder="Demo only"></div><button class="btn btn-dark" type="submit">Continue</button></form>`,
    dashboard:`<h2 id="modalTitle">Community impact</h2><p>Sample dashboard figures for presentation purposes.</p><div class="callout"><b>1,240 meals shared</b><span>Illustrative total across demo activity.</span></div><div class="callout"><b>386 kg food redirected</b><span>Illustrative estimate, not measured results.</span></div><div class="callout"><b>18 community partners</b><span>Sample partner count for the prototype.</span></div><button class="btn btn-dark" id="doneButton">Close dashboard</button>`
  };
  modalBody.innerHTML=templates[type]||templates.donate;
  backdrop.hidden=false;
  const form=document.getElementById('demoForm');
  if(form) form.addEventListener('submit',e=>{e.preventDefault();backdrop.hidden=true;showToast('Demo submitted locally — no data was sent.');});
  const done=document.getElementById('doneButton');if(done)done.addEventListener('click',()=>backdrop.hidden=true);
}
document.querySelectorAll('[data-modal]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.modal)));
document.getElementById('closeModal').addEventListener('click',()=>backdrop.hidden=true);
backdrop.addEventListener('click',e=>{if(e.target===backdrop)backdrop.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')backdrop.hidden=true});

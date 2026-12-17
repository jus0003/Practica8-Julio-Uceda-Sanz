const imagenesJS=['img/gato.svg','img/perro.svg','img/zorro.svg','img/panda.svg'];
const itemsJS=document.querySelector('#items-js');
const colorJS=document.querySelector('#color-js');
function aleatoriaJS(){return Math.floor(Math.random()*imagenesJS.length)}
function crearJS(indice){const article=document.createElement('article');article.className='item';const img=document.createElement('img');img.src=imagenesJS[indice];img.alt='Animal';const actions=document.createElement('div');actions.className='item-actions';const change=document.createElement('button');change.className='change';change.textContent='Cambiar';const del=document.createElement('button');del.className='delete secondary';del.textContent='Borrar';actions.append(change,del);article.append(img,actions);return article}
function colorizarJS(){itemsJS.querySelectorAll('.item').forEach(item=>item.style.backgroundColor=colorJS.value)}
[0,1,2].forEach(i=>itemsJS.append(crearJS(i)));colorizarJS();
document.querySelector('#add-js').addEventListener('click',()=>{itemsJS.append(crearJS(aleatoriaJS()));colorizarJS()});
document.querySelector('#reset-js').addEventListener('click',()=>{itemsJS.innerHTML='';[0,1,2].forEach(i=>itemsJS.append(crearJS(i)));colorizarJS()});
colorJS.addEventListener('input',colorizarJS);
itemsJS.addEventListener('click',event=>{const item=event.target.closest('.item');if(!item)return;if(event.target.classList.contains('delete'))item.remove();if(event.target.classList.contains('change'))item.querySelector('img').src=imagenesJS[aleatoriaJS()]});

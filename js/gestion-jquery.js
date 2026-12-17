$(function(){
  const imagenes=['img/gato.svg','img/perro.svg','img/zorro.svg','img/panda.svg'];
  const iniciales=[0,1,2];
  let siguiente=0;
  function aleatoria(){return Math.floor(Math.random()*imagenes.length)}
  function crear(indice){return $('<article>',{'class':'item','data-image':indice}).append($('<img>',{src:imagenes[indice],alt:'Animal'})).append($('<div>',{'class':'item-actions'}).append($('<button>',{'class':'change',text:'Cambiar'}),$('<button>',{'class':'delete secondary',text:'Borrar'})))}
  function pintar(){ $('#items-jq').empty(); iniciales.forEach(i=>$('#items-jq').append(crear(i))); siguiente=3; }
  function color(){ $('#items-jq .item').css('background-color',$('#color-jq').val()); }
  $('#add-jq').on('click',function(){ $('#items-jq').append(crear(aleatoria())); color(); });
  $('#reset-jq').on('click',function(){pintar();color();});
  $('#color-jq').on('input',color);
  $('#items-jq').on('click','.delete',function(){$(this).closest('.item').remove();});
  $('#items-jq').on('click','.change',function(){const img=$(this).closest('.item').find('img');img.attr('src',imagenes[aleatoria()]);});
  pintar(); color();
});

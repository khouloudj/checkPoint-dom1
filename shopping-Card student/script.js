var likes = document.getElementsByClassName("like");
console.log(likes);

for (let i = 0; i < likes.length; i++) {
  let like = likes[i];
  like.addEventListener("click", function () {
    if (like.style.color == "red") like.style.color = "black";
    else like.style.color = "red";
  });
}

var pluss = document.getElementsByClassName("plus-btn");
var quants = document.getElementsByClassName("Quant");
for (let i = 0; i < pluss.length; i++) {
  let plus = pluss[i];
  let quant = quants[i];
  plus.addEventListener("click", function () {
    quant.value = parseInt(quant.value) + 1;
    total()
  });
}

var minus = document.getElementsByClassName("minus-btn");
for (let i = 0; i < minus.length; i++) {
  let minu = minus[i];
  let quant = quants[i];

    minu.addEventListener("click", function () {
        if (parseInt(quant.value)>1) {
      quant.value = parseInt(quant.value) - 1;
      total()
    }
    });
  
}
var deletes=document.getElementsByClassName('delete');
for(let i=0; i<deletes.length; i++){
    let suppr = deletes[i]
    suppr.addEventListener('click', function(){
       suppr.parentElement.remove()
       total()
    })

}

let finalPrices = document.getElementById('finalPrice')
let items=document.getElementsByClassName('Item')
function total(){
    s=0
    for(let i=0 ; i<items.length;i++){
        let item=items[i]
        s=s+item.querySelector('.Quant').value * item.querySelector('.price').innerText
        console.log(s)
    }
    return(finalPrices.value=s)
}
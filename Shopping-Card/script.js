
var likes = document.getElementsByClassName("like");
for (let i = 0; i < likes.length; i++) {
  let like = likes[i];
  like.addEventListener("click", function () {
    if (like.style.color == "red") like.style.color = "black";
    else like.style.color = "red";
  });
}


var pluss = document.getElementsByClassName("plus-btn");
var quants = document.getElementsByClassName("quantity"); 
for (let i = 0; i < pluss.length; i++) {
  let plus = pluss[i];
  let quant = quants[i];
  plus.addEventListener("click", function () {
    quant.innerText = parseInt(quant.innerText) + 1;
    total();
  });
}


var minus = document.getElementsByClassName("minus-btn");
for (let i = 0; i < minus.length; i++) {
  let minu = minus[i];
  let quant = quants[i];
  minu.addEventListener("click", function () {
    if (parseInt(quant.innerText) > 0) {
      quant.innerText = parseInt(quant.innerText) - 1;
      total();
    }
  });
}


var deletes = document.getElementsByClassName("delete");
for (let i = 0; i < deletes.length; i++) {
  let suppr = deletes[i];
  suppr.addEventListener("click", function () {
    suppr.closest(".card").remove();
    total();
  });
}


function total() {
  var sum = 0;
  var cards = document.getElementsByClassName("card");
  for (let i = 0; i < cards.length; i++) {
    let card = cards[i];
    let price = parseInt(card.querySelector(".unit-price").innerText);
    let quant = parseInt(card.querySelector(".quantity").innerText);
    sum += price * quant;
  }
  document.getElementsByClassName("total")[0].innerText = sum + " $";
}

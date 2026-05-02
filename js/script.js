// window.addEventListener("DOMContentLoaded", () => {

//   //fatto un po di variabile
//   let product = document.querySelectorAll(`.product`),
//     btn = document.querySelectorAll(`button`),
//     openCart = document.querySelector(`.open`);

//   //Creazione del carello con tutti elementi che servono
//   function carello(){
//     let cart = document.createElement("div"),
//         file = document.createElement("div"),
//         heading = document.createElement("h2"),
//         closeForm = document.createElement("button");

//         //aggiundo le classe per elemnti appena creati
//         cart.classList.add("cart");
//         file.classList.add("cart-field");
//         closeForm.classList.add("close");

//         heading.textContent="Nel carello:";
//         closeForm.textContent= "Chiude Finestra";

//         //agg. carello sulla pagina HTML con JS ( appendChild() )
//         document.body.appendChild(cart);
//         cart.appendChild(file);
//         cart.appendChild(heading);
//         cart.appendChild(closeForm);
//   };
//   carello();

// // creo function per poter aprire/chiudere carello
//   let carell = document.querySelector(".cart"),
//       fail = document.querySelector(".cart-field"),
//       chiusura = document.querySelector(".close");

//     function apriCarello (){
//         carell.style.display = "block";
//     };

//     function chiudiCarello (){
//         carell.style.display = "none";
//     }

//     openCart.addEventListener("click", apriCarello);
//     chiusura.addEventListener("click",chiudiCarello );

// });

window.addEventListener("DOMContentLoaded", () => {

    let openCarello = document.querySelector(".open");
    
  //creamo carello con tutti componenti dentro una function
  function creazioneCarello() {
    let carello = document.createElement("div"),
        field = document.createElement("div"),
        titolo = document.createElement("h2"),
        btnChiusura = document.createElement("button");

      //Collegare le classe
        carello.classList.add("cart");
        field.classList.add("cart-field");
        btnChiusura.classList.add("close");

      //Denumirea la elemente create
        btnChiusura.textContent = "Close";
        titolo.textContent =  "My Carello"

      //collego alla pagina
        document.body.appendChild(carello);
        carello.appendChild(field);  
        carello.appendChild(titolo);  
        carello.appendChild(btnChiusura);  
  }   
  creazioneCarello()  

  //faccio funzionare il button apri/chiude carello
    let carzina = document.querySelector(".cart"),
        cnopkaClose =document.querySelector(".close");  

    function apriCarello (){
        carzina.style.display = "block";
    }

    function chiudeCarello (){
        carzina.style.display = "none";
    }

    openCarello.addEventListener("click", apriCarello);
    cnopkaClose.addEventListener("click",chiudeCarello)
});

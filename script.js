const boton = document.getElementById("followBtn");

boton.addEventListener("click", () => {

  if(boton.innerText === "Seguir"){
    boton.innerText = "Siguiendo";
    boton.style.background = "#dbdbdb";
    boton.style.color = "#000";
  } else {
    boton.innerText = "Seguir";
    boton.style.background = "#0095f6";
    boton.style.color = "#fff";
  }

});

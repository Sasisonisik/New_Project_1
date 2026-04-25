const openButton = document.querySelector(".openbut");
const closeButton = document.querySelector(".closebut");
const overlay = document.querySelector(".overlay");
const modal = document.querySelector(".model");
const userform = document.querySelector(".formik");
function modTriger() {
  overlay.classList.toggle("closed");
  setTimeout(function () {
    modal.classList.toggle("modclosw");
  }, 0);
}

function overlayclick() {
  if (event.target.classList.contains("overlay")) {
    modTriger();
  }
}

openButton.addEventListener("click", modTriger);
closeButton.addEventListener("click", modTriger);
overlay.addEventListener("click", overlayclick);
userform.addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(userForm);
    
});
// window.addEventListener("click", function(event) {
//     event.target
// })

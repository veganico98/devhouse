const menuMobile = document.getElementById("menu")
const btnClose = document.getElementById("close")
const btnOpen = document.getElementById("open")

function subMenuOpen(){
    menuMobile.classList.remove("hidden")
    menuMobile.classList.add("flex")
}

function subMenuClose(){
    menuMobile.classList.remove("flex")
    menuMobile.classList.add("hidden")
}
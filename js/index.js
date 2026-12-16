const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('clouse-menu')

TRIGGER_MENU.addEventListener('click', () => {
POPUP_MENU.classList.add('active')
})

CLOSE_MENU.addEventListener('click', () =>{
POPUP_MENU.classList.remove('active')
})

/*
    <header class="header">
        <img class="neuron__logo" src="media/logo-black.svg">
        <nav class="nav_block">
            <ul class="nav__menu">
                <li><a  class="menu__link" href="index.html">Home</a></li>
                <li><a  class="menu__link" href="services.html">Services</a></li>
                <li><a  class="menu__link" href="about.html">About us</a></li>
                <li> <a class="menu__link"  href="news.html">News</a></li>
                <li> <a class="menu__link"  href="#prices">Price</a></li>
                <li> <a class="menu__link"  href="contact.html">Contact</a></li>
            </ul>
            <button id="trigger-menu" class="icono__menu__mobile__tablet" href="#popup-menu"><i class="ri-menu-line"></i></button>
       <!-------------------POP UP ------------------------> 
       
       <div id="popup-menu">
        <button id="clouse-menu" class="close_popup" href="#"><i class="ri-close-line"></i></button>
        <ul class="popup__menu-nav anim-appear">
                <li><a  class="popup__link heading-h2" href="index.html">Home</a></li>
                <li><a  class="popup__link heading-h2" href="services.html">Services</a></li>
                <li><a  class="popup__link heading-h2" href="about.html">About us</a></li>
                <li> <a class="popup__link heading-h2"  href="news.html">News</a></li>
                <li> <a class="popup__link heading-h2" href="#prices">Price</a></li>
                <li> <a class="popup__link  heading-h2"  href="contact.html">Contact</a></li>
            </ul>
       </div>
       
        </nav>
    </header> 
*/
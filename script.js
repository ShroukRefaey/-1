/* ================= NAVBAR SCROLL EFFECT ================= */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ================= SIDE MENU ================= */

const menuIcon = document.querySelector('.menu-icon');
const sideMenu = document.querySelector('.side-menu');
const menuOverlay = document.querySelector('.menu-overlay');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('active');
  sideMenu.classList.toggle('active');
  menuOverlay.classList.toggle('active');
});

menuOverlay.addEventListener('click', () => {
  menuIcon.classList.remove('active');
  sideMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
});

/* ================= SIDE MENU DROPDOWN (ONE OPEN ONLY) ================= */

const sideDropdowns = document.querySelectorAll('.side-menu .dropdown');

sideDropdowns.forEach(dropdown => {
  const trigger = dropdown.querySelector('span');

  trigger.addEventListener('click', () => {
    const isActive = dropdown.classList.contains('active');

    // اقفل كل الدروب داون
    sideDropdowns.forEach(d => d.classList.remove('active'));

    // افتح اللي اتضغط عليه لو كان مقفول
    if (!isActive) {
      dropdown.classList.add('active');
    }
  });
});

/* ================= SEARCH BAR ================= */

document.addEventListener('DOMContentLoaded', () => {

  const searchIcon = document.querySelector('.search-icon');
  const searchBar  = document.querySelector('.search-bar');
  const closeSearch = document.querySelector('.close-search');

  if (!searchIcon || !searchBar || !closeSearch) {
    console.error('Search elements not found');
    return;
  }

  // فتح السيرش
  searchIcon.addEventListener('click', () => {
    searchBar.classList.add('active');
  });

  // قفل السيرش
  closeSearch.addEventListener('click', () => {
    searchBar.classList.remove('active');
  });

  // قفل بزر ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchBar.classList.remove('active');
    }
  });

});
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    // tabs active
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // panels
    panels.forEach(panel => {
      panel.classList.remove('active');
      if (panel.id === target) {
        panel.classList.add('active');
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function(){

const tabs =
document.querySelectorAll(".leaders-tab");

const contents =
document.querySelectorAll(".leaders-content");

let current = 0;


tabs.forEach((tab,index)=>{

tab.addEventListener("click",function(){

if(index === current) return;


tabs.forEach(t=>t.classList.remove("active"));

tab.classList.add("active");


contents.forEach(c=>{

c.classList.remove("active");

});


const target =
document.getElementById(tab.dataset.tab);


target.classList.add("active");


current = index;

});

});


});

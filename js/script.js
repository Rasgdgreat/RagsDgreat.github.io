var hamburger = document.querySelector(".hamb");
var navlist = document.querySelector(".nav-list");
var links = document.querySelectorAll(".nav-list a");

hamburger.addEventListener("click", function(){
  this.classList.toggle("click");
  navlist.classList.toggle("open"); 
});

// Close the phone menu once a link is chosen
links.forEach(function(link){
  link.addEventListener("click", function(){
    hamburger.classList.remove("click");
    navlist.classList.remove("open");
  });
});

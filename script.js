var logo = document.getElementsByClassName("navbar-brand")[0];

logo.addEventListener("click", function() {
    alert("Dobrodošli na SSG Travel!");
});


var dugme = document.getElementsByClassName("btn-primary")[0];
var dugme2 = document.getElementsByClassName("btn-primary")[1];
var dugme3 = document.getElementsByClassName("btn-primary")[2];
var dugme4 = document.getElementsByClassName("btn-primary")[3];

dugme.addEventListener("click", function(event) {
    
    alert("Izabrali ste putovanje u Italiju za 499$ po osobi!");
});

dugme2.addEventListener("click", function() {
    alert("Izabrali ste putovanje u Grčku za 399$ po osobi!");
});

dugme3.addEventListener("click", function() {
    alert("Izabrali ste putovanje u Španiju za 699$ po osobi!");
});

var dugme4 = document.getElementsByClassName("btn-primary")[3];

dugme4.addEventListener("click", function() {
    alert("Izabrali ste putovanje u Francusku za 599$ po osobi!");
});

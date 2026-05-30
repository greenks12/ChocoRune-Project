window.addEventListener("DOMContentLoaded", function() {
  var searchContainer = document.getElementById("searchContainer");
  searchContainer.style.display = "block";
});

document.getElementById("searchButton").addEventListener("click", function() {
  var category = document.getElementById("categorySelect").value;
  var productName = document.getElementById("productNameInput").value;
  var Price = document.getElementById("PriceInput").value;
  var Rating = document.getElementById("RatingSelect").value;

  console.log("Searching for:");
  console.log("Category: " + category);
  console.log("Product Name: " + productName);
  console.log("Price: " + Price);
  console.log("Rating: " + Rating);

});

document.getElementById("clearButton").addEventListener("click", function() {
  document.getElementById("categorySelect").value = document.getElementById("categorySelect").querySelector("option[selected]").value;
  document.getElementById("productNameInput").value = "";
  document.getElementById("Price").selectedIndex = 0;
  document.getElementById("RatingSelect").selectedIndex = 0;
});

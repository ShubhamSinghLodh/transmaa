const interestButtons = document.querySelectorAll(".interest-btn");

interestButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    alert("Interest sent successfully!");
  });
});
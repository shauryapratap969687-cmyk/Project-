document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var message = document.getElementById("message").value;

    var newRecommendation = document.createElement("div");

    newRecommendation.className = "recommendation";

    if (name != "") {
        newRecommendation.textContent = '"' + message + '" - ' + name;
    }
    else {
        newRecommendation.textContent = '"' + message + '"';
    }

    document.getElementById("recommendationList").appendChild(newRecommendation);

    alert("Thank you for your recommendation!");

    document.getElementById("myForm").reset();

});
var button = document.getElementById("more");
if (button) {
  button.addEventListener("click", function () {
    window.location.href = "index2.html";
  });
}

var back = document.getElementById("back");
if(back){
    back.addEventListener("click", function(){
        window.location.href = "index.html"
    })
}

  
var contact = document.getElementById("contactus");
 if (contact) {
      contact.addEventListener("click", function () {
        window.location.href = "index3.html";
      });
    }

    var iconback = document.getElementById("icon");

    if(iconback){
        iconback.addEventListener("click" , function(){
            window.location.href = "index.html";
        });
    }

    

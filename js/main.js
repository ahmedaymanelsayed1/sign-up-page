function create() {
  var user = document.getElementById("user").value;
  var pass = document.getElementById("pass").value;
  var email = document.getElementById("email").value;
  var confirm = document.getElementById("confirm").value;
  var error = document.getElementById("result");
    document.getElementById("result").setAttribute("class", "alert alert-danger text-center p-3 mt-3");
  if (user == "" || pass == "" || email == "" || confirm == "") {
    error.innerHTML = "please fill all the fields";
    return false;
  } else if (user.length < 5 || user.length > 15) {
    error.innerHTML = "username must be between 5 and 15 characters";
    return false;
  } else if (email.indexOf("@",5) == -1 || email.indexOf(".com") == -1) {
    error.innerHTML = "enter a valid email";
    return false;
  } 
  else if (pass.length < 8) {
    error.innerHTML = "password must be at least 8 characters";
    return false;
  } else if (pass != confirm) {
    error.innerHTML = "passwords do not match";
    return false;
  } else {

      
      return true;
    }
}

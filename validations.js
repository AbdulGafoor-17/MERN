// validationLogic
function validate() {
  let name = document.getElementById("usrname").value;
  let pass = document.getElementById("pass").value;
  let regExp = /[a-z][A-Z]/;
  if (name == "") {
    alert("Please enter the username");
    return false;
  }
  if (pass == "") {
    alert("Please enter the Password");
    return false;
  }
  if (pass.length < 8 || pass.length > 12) {
    alert("Password should be between 8 to 12 characters");
    return false;
  }
  if (!regExp.test(pass)) {
    alert("Password should be combination of alphanumeraic characters");
    return;
  }
  return true;
}

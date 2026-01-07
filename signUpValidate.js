// validationLogic
function validate() {
  let name = document.getElementById("usrname").value;
  let pass = document.getElementById("pass").value;
  let regExp = /[a-zA-Z]/;
  let cnfpass = document.getElementById("conpass").value;
  let phn = document.getElementById("phn").value;
  let mblExp = /^[0-9]{10}$/;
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
  if (pass !== cnfpass) {
    alert("Password not matched");
    return false;
  }
  if (phn == "") {
    alert("Please enter mobile number");
    false;
  }
  if (phn.length != 10) {
    alert("Mobile Number should be 10 digits");
  }
  if (!mblExp.test(phn)) {
    alert("Phone number should be 0-9");
  }
  return true;
}

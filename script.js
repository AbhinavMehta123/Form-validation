var errormessage = "";
var missingfield = "";

function isEmail(email) {
  var regex = /^([a-zA-Z0-9_.+-])+@(([a-zA-Z0-9-])+\.)+([a-zA-Z]{2,})$/;
  return regex.test(email);
}

function isValidPhone(phone) {
  var regex = /^\d{10}$/; // Exactly 10 digits
  return regex.test(phone);
}

function isValidPassword(password) {
  // Minimum 8 characters, at least one uppercase letter, one lowercase letter, and one number
  var regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
}

$("#submitbutton").click(function () {
  errormessage = "";
  missingfield = "";

  var email = $("#Email").val().trim();
  var phone = $("#phoneno").val().trim();
  var password = $("#Password").val();
  var confirmPassword = $("#Confirm-Password").val();

  // Missing fields check
  if (email === "") missingfield += "<p>Email not filled</p>";
  if (phone === "") missingfield += "<p>Phone number not filled</p>";
  if (password === "") missingfield += "<p>Password not filled</p>";

  // Email format
  if (email && !isEmail(email)) {
    errormessage += "<p>Email id is not valid</p>";
  }

  // Phone number format
  if (phone && !isValidPhone(phone)) {
    errormessage += "<p>Phone number must be exactly 10 digits</p>";
  }

  // Password format
  if (password && !isValidPassword(password)) {
    errormessage += "<p>Password must be at least 8 characters long, include uppercase, lowercase, and a number</p>";
  }

  // Password match
  if (password && confirmPassword && password !== confirmPassword) {
    errormessage += "<p>Password does not match</p>";
  }

  // Show results
  if (errormessage === "" && missingfield === "") {
    $("#success").html("You are registered");
    $("#errors").html("");
  } else {
    $("#errors").html(errormessage + missingfield);
    $("#success").html("");
  }
});

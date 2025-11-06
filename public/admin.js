function adminLogin() {
  const email = document.getElementById('adminEmail').value;
  const pass = document.getElementById('adminPass').value;
  if (email === "admin@sports.com" && pass === "admin123") {
    document.getElementById('adminSection').style.display = 'block';
    console.log("Admin logged in");
  } else {
    alert("Invalid Admin Credentials");
  }
}

function addCategory() {
  const name = document.getElementById('sportCategory').value;
  firebase.database().ref('categories/' + name).set({ name });
  console.log("Category added");
}

function addCity() {
  const city = document.getElementById('cityName').value;
  firebase.database().ref('cities/' + city).set({ city });
  console.log("City added");
}

function addArea() {
  const area = document.getElementById('areaName').value;
  firebase.database().ref('areas/' + area).set({ area });
  console.log("Area added");
}

function deleteSport() {
  const id = document.getElementById('deleteSport').value;
  firebase.database().ref('sports').child(id).remove();
  console.log("Sport deleted by admin");
}

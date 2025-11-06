// User Registration, Login and CRUD for sports
function register() {
  const email = document.getElementById('email').value;
  const pass = document.getElementById('password').value;

   firebase.auth().createUserWithEmailAndPassword(email, pass)
    .then(() => alert("Registration successful!"))
    .catch(err => {
      console.error(err.message);
      if (err.code === 'auth/email-already-in-use') {
        alert("This email is already registered. Try logging in instead.");
      } else {
        alert(err.message);
      }
    });
}

function login() {
  const email = document.getElementById('email').value;
  const pass = document.getElementById('password').value;

  firebase.auth().signInWithEmailAndPassword(email, pass)
    .then(() => {
      console.log("User logged in");
      document.querySelector('.container').style.display = 'none';
      document.getElementById('userSection').style.display = 'block';
      loadSports();
    })
    .catch(err => alert(err.message));
}

function logout() {
  firebase.auth().signOut()
    .then(() => {
      alert("User logged out");
      document.querySelector('.container').style.display = 'block';
      document.getElementById('userSection').style.display = 'none';
    })
    .catch(err => alert(err.message));
}

function addSport() {
  const user = firebase.auth().currentUser;
  if (!user) return;

  const sportName = document.getElementById('sportName').value;
  const location = document.getElementById('location').value;
  const time = document.getElementById('time').value;

  const id = Date.now();
  firebase.database().ref('sports/' + user.uid + '/' + id).set({
    sportName, location, time
  }).then(() => {
    console.log("Sport added");
    loadSports();
  });
}

function loadSports() {
  const user = firebase.auth().currentUser;
  if (!user) return;

  firebase.database().ref('sports/' + user.uid).on('value', snapshot => {
    const list = document.getElementById('sportsList');
    list.innerHTML = '';
    snapshot.forEach(child => {
      const item = child.val();
      const li = document.createElement('li');
      li.textContent = `${item.sportName} - ${item.location} - ${item.time}`;
      li.onclick = () => deleteSport(user.uid, child.key);
      list.appendChild(li);
    });
  });
}

function loadSports() {
    const user = firebase.auth().currentUser;
    if (!user) return;

    firebase.database().ref('sports/' + user.uid).on('value', snapshot => {
        const list = document.getElementById('sportsList');
        list.innerHTML = '';
        snapshot.forEach(child => {
            const item = child.val();
            const li = document.createElement('li');

            const text = document.createElement('span');
            text.textContent = `${item.sportName} - ${item.location} - ${item.time}`;
            li.appendChild(text);

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = 'Delete';
            btn.className = 'delete-btn';
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent any parent click handlers
                deleteSport(user.uid, child.key);
            });

            li.appendChild(btn);
            list.appendChild(li);
        });
    });
}

function deleteSport(uid, key) {
    firebase.database().ref('sports/' + uid + '/' + key).remove()
        .then(() => console.log("Sport deleted"))
        .catch(err => console.error(err));
}

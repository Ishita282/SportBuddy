const firebaseConfig = {
  apiKey: "AIzaSyCGDiB5irIYJzKVPATUhIaIaOSsz-v7xF8",
  authDomain: "sportbuddy-43210.firebaseapp.com",
  projectId: "sportbuddy-43210",
  databaseURL: "https://sportbuddy-43210-default-rtdb.firebaseio.com/",
  storageBucket: "sportbuddy-43210.firebasestorage.app",
  messagingSenderId: "290513822679",
  appId: "1:290513822679:web:9dc439c4a4ab6f7d0f6192"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Shortcuts for auth and database
var auth = firebase.auth();
var db = firebase.database();
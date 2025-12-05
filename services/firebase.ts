import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBeo5ktWAibclCG27Zqr2MiGA7Fm6bxYZk",
  authDomain: "firstprojectdemo-32451.firebaseapp.com",
  projectId: "firstprojectdemo-32451",
  storageBucket: "firstprojectdemo-32451.firebasestorage.app",
  messagingSenderId: "696684150502",
  appId: "1:696684150502:web:9c019fab42cb5b0914c527"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Mock function to satisfy CommunityModal requirement since client-side Auth SDK
// does not support listing all users without a database or admin SDK.
export const getAllUsers = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  return [
    { email: "hermione.granger@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 300 } },
    { email: "harry.potter@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 3600 } },
    { email: "ron.weasley@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 7200 } },
    { email: "draco.malfoy@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 900 } },
    { email: "luna.lovegood@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 120 } },
    { email: "neville.longbottom@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 86400 } },
    { email: "ginny.weasley@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 15000 } },
    { email: "cho.chang@hogwarts.edu", lastSeen: { seconds: Date.now() / 1000 - 45000 } },
  ];
};

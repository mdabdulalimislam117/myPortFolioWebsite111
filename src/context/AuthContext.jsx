import { 
  createUserWithEmailAndPassword, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  sendEmailVerification, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  GithubAuthProvider, 
  signInAnonymously, 
  sendPasswordResetEmail, 
  updateProfile ,
  FacebookAuthProvider
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../service/firebase/firebase.config";

// Context declaration
export const AuthContext = createContext({
  currentUser: null,
  loading: true,
  signup: () => {},
  login: () => {},
  logout: () => {},
  gmailLogin: () => {},
  githubLogin: () => {},
  anonymousLogin: () => {},
  getUserInfo: () => {},
  updateUserInfo: () => {},
  resetPassword: () => {},
  facebookLogin : ()=>{},
});

const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Email/password signup
  const signup = (email, password) => {
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        sendEmailVerification(auth.currentUser)
          .then(() => alert("Email verification sent! Check your email."))
          .catch(err => console.log("Email verification failed:", err.message));
      })
      .catch(err => console.log("Signup failed:", err.message));
  };

  // Email/password login
  const login = (email, password) => {
    signInWithEmailAndPassword(auth, email, password)
      .then(userCredential => console.log("User logged in:", userCredential.user))
      .catch(error => console.log("Login failed:", error.message));
  };

  // Logout
  const logout = () => {
    signOut(auth)
      .then(() => console.log("User logged out"))
      .catch(err => console.log("Logout failed:", err.message));
  };

  // Google login
  const gmailLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => console.log("Google user:", result.user))
      .catch(error => console.log("Google login error:", error.message));
  };

  // GitHub login
  const githubLogin = () => {
    const provider = new GithubAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => console.log("GitHub user:", result.user))
      .catch(error => console.log("GitHub login error:", error.message));
  };

// faceboo login

    const facebookLogin = () => {
    const provider = new FacebookAuthProvider();
    signInWithPopup(auth, provider)
      .then(result => console.log("facebook User:", result.user))
      .catch(error => console.log("facebook Login User  :", error.message));
  };


  // Anonymous login
  const anonymousLogin = () => {
    signInAnonymously(auth)
      .then(result => console.log("Anonymous user:", result.user))
      .catch(error => console.log("Anonymous login error:", error.message));
  };

  // Get current user info
  const getUserInfo = () => {
    const user = auth.currentUser;
    if (user) {
      console.log("Display Name:", user.displayName);
      console.log("Email:", user.email);
      console.log("Photo URL:", user.photoURL);
      console.log("Email Verified:", user.emailVerified);
      console.log("UID:", user.uid);
    }
  };

  // Update user profile
  const updateUserInfo = (name, photo) => {
    updateProfile(auth.currentUser, { displayName: name, photoURL: photo })
      .then(() => console.log("User profile updated"))
      .catch(err => console.log("Profile update error:", err.message));
  };

  // Reset password
  const resetPassword = (email) => {
    sendPasswordResetEmail(auth, email)
      .then(() => console.log("Password reset email sent!"))
      .catch(err => console.log("Password reset error:", err.message));
  };

  // Context value
  const value = {
    currentUser,
    loading,
    signup,
    login,
    logout,
    gmailLogin,
    githubLogin,
    anonymousLogin,
    getUserInfo,
    updateUserInfo,
    resetPassword,
    facebookLogin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;

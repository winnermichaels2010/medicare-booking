import { createContext, useContext, useState, useEffect } from 'react';
import { auth, db, googleProvider } from '../firebase/firebase';
import { signInWithPopup, signOut, onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const DEFAULT_ADMIN_CODE = '#--2236?//';
const ADMIN_EMAIL = 'headhead@gmail.com';
const SUPER_ADMIN_EMAIL = 'headhead@gmail.com';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [adminCodeVerified, setAdminCodeVerified] = useState(() => {
    return sessionStorage.getItem('adminCodeVerified') === 'true';
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        const userEmail = user.email;
        
        // Auto-detect admin by email
        const isAdminUser = userEmail === ADMIN_EMAIL;
        const isSuperAdminUser = userEmail === SUPER_ADMIN_EMAIL;

        if (docSnap.exists()) {
          const data = docSnap.data();
          // If this is the admin email but role is not set to admin, update it
          if (isAdminUser && data.role !== 'admin') {
            await setDoc(docRef, { ...data, role: 'admin' }, { merge: true });
            setUserData({ ...data, role: 'admin' });
            setIsAdmin(true);
          } else {
            setUserData(data);
            setIsAdmin(data.role === 'admin' || isAdminUser);
          }
        } else {
          const role = isAdminUser ? 'admin' : 'patient';
          await setDoc(docRef, {
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            role,
            createdAt: serverTimestamp(),
          });
          setUserData({
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            role,
          });
          setIsAdmin(isAdminUser);
        }
        setIsSuperAdmin(isSuperAdminUser);
      } else {
        setUserData(null);
        setIsAdmin(false);
        setIsSuperAdmin(false);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Sync adminCodeVerified to sessionStorage whenever it changes
  useEffect(() => {
    sessionStorage.setItem('adminCodeVerified', adminCodeVerified ? 'true' : 'false');
  }, [adminCodeVerified]);

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Google sign-in error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUserData(null);
      setIsAdmin(false);
      setIsSuperAdmin(false);
      setAdminCodeVerified(false);
      sessionStorage.removeItem('adminCodeVerified');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const adminLogin = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setAdminCodeVerified(true);
    } catch (error) {
      console.error('Admin login error:', error);
      throw error;
    }
  };

  const verifyAdminCode = async (code) => {
    // First check localStorage for a custom code saved by ChangeAdminCode page
    // (works on any device where the code was previously used)
    const storedCode = localStorage.getItem('adminCustomCode');
    if (storedCode && storedCode === code) {
      setAdminCodeVerified(true);
      return true;
    }

    // Fallback to default hardcoded code (works on any device)
    if (code === DEFAULT_ADMIN_CODE) {
      setAdminCodeVerified(true);
      return true;
    }

    // Finally try Firestore (only works if Firestore security rules allow reads)
    try {
      const docRef = doc(db, 'settings', 'adminCode');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data().code === code) {
        setAdminCodeVerified(true);
        return true;
      }
    } catch (error) {
      // Firestore read may fail for unauthenticated users due to security rules
      // This is expected - we already checked localStorage and default code above
    }

    return false;
  };

  const clearAdminCodeVerification = () => {
    setAdminCodeVerified(false);
    sessionStorage.removeItem('adminCodeVerified');
  };

  const value = {
    currentUser,
    userData,
    loading,
    isAdmin,
    isSuperAdmin,
    adminCodeVerified,
    loginWithGoogle,
    logout,
    adminLogin,
    verifyAdminCode,
    clearAdminCodeVerification,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
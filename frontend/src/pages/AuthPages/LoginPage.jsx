import { useState } from "react";
import { auth, db } from "../../firebase";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { setDocument } from "../../firebase/firebaseService";
import { toast } from "react-toastify";
import { doc, getDoc } from "firebase/firestore";

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const saveUserToFirestore = async (user, extraData = {}) => {
    try {
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDocument({
          collection: "users",
          docId: user.uid,
          fields: {
            email: user.email,
            createdAt: new Date(),
            emailVerified: user.emailVerified,
            notifications: !user.emailVerified
              ? [
                  {
                    text: "📨 Verify your email address",
                    buttonText: "Verify Email",
                  },
                ]
              : [],
            ...extraData,
          },
        });
      }
    } catch (err) {
      console.error("Error saving user:", err);
    }
  };

  // 🔹 Email/Password login
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Logged in with email");
    } catch (err) {
      console.error("Firebase login error:", err);

      // Map Firebase error codes to friendly messages
      let errorMessage = "Something went wrong. Please try again.";
      switch (err.code) {
        case "auth/invalid-email":
          errorMessage = "Invalid email format. Please check and try again.";
          break;
        case "auth/user-disabled":
          errorMessage = "This account has been disabled. Contact support.";
          break;
        case "auth/user-not-found":
          errorMessage = "No account found with this email.";
          break;
        case "auth/wrong-password":
          errorMessage = "Incorrect password. Please try again.";
          break;
        case "auth/invalid-credential":
          errorMessage =
            "Invalid credentials. Please re-enter your email and password.";
          break;
        default:
          errorMessage = "Something went wrong. Please try again.";
          break;
      }

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Google login
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await saveUserToFirestore(result.user, {
        provider: "google",
        emailVerified: result.user.emailVerified,
      });
      toast.success(`Logged in with Google: ${result.user.email}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="relative w-full bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="w-[95%] md:w-[90%] max-w-md bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Log in to Kishmish
        </h2>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
          >
            {loading ? "Loading..." : "Continue"}
          </button>

          <div className="text-center text-gray-500">or</div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center space-x-2"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
              alt="Google"
              className="w-7 h-auto p-1 bg-white rounded-md"
            />
            <span>Continue with Google</span>
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600">Don't have a Kishmish account?</p>
          <button
            onClick={() => navigate("/signup")}
            className="text-green-500 font-semibold hover:underline mt-2 border border-green-500 px-6 py-2 rounded-lg"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

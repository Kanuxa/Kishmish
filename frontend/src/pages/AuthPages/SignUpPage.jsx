import { useState } from "react";
import { auth, db } from "../../firebase"; // adjust import path
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { setDocument } from "../../firebase/firebaseService";
import { toast } from "react-toastify";
import { doc, getDoc } from "firebase/firestore";

const SignUpPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // you may want to add confirm password later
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

  // 🔹 Sign up with Email/Password
  const handleEmailSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await saveUserToFirestore(userCredential.user, {
        provider: "email",
      });
      toast.success(`Account created for: ${email}`);
    } catch (err) {
      console.error("Firebase sign-up error:", err);

      // Handle common Firebase auth errors
      let errorMessage = "Something went wrong. Please try again.";
      switch (err.code) {
        case "auth/email-already-in-use":
          errorMessage =
            "This email is already in use. Try logging in instead.";
          break;
        case "auth/invalid-email":
          errorMessage = "Invalid email format. Please check and try again.";
          break;
        case "auth/weak-password":
          errorMessage = "Password is too weak. Please use a stronger one.";
          break;
        case "auth/operation-not-allowed":
          errorMessage =
            "Email/password sign-up is not enabled. Contact support.";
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

  // 🔹 Google sign up
  const handleGoogleSignUp = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await saveUserToFirestore(result.user, {
        provider: "google",
        emailVerified: result.user.emailVerified,
      });
      toast.success(`Signed up with Google: ${result.user.email}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full bg-gray-50">
      <div className="min-h-screen w-[95%] md:w-[90%] mx-auto py-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-center mb-6">
            Get started with Kishmish
          </h2>

          <form onSubmit={handleEmailSignUp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter a password"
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
              {loading ? "Creating account..." : "Continue"}
            </button>

            <div className="text-center text-gray-500">OR</div>

            <button
              type="button"
              onClick={handleGoogleSignUp}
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
            <p className="text-gray-600">Already have a Kishmish account?</p>
            <button
              onClick={() => navigate("/login")}
              className="text-green-500 font-semibold hover:underline mt-2 border border-green-500 px-6 py-2 rounded-lg"
            >
              Log In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;

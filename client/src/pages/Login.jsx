// import React from 'react';
// import { useAuth } from '../contexts/AuthContext.jsx';
// import { Link, useLocation, useNavigate } from 'react-router-dom';

// const Login = () => {
//   const { googleSignIn, signIn, user } = useAuth(); // 👈 Auth functions
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = location.state?.from?.pathname || '/';

//   // Handler for email/password login
//   const handleLogin = async (event) => {
//     event.preventDefault();
//     const form = event.target;
//     const email = form.email.value;
//     const password = form.password.value;

//     try {
//       await signIn(email, password);
//       navigate(from, { replace: true });
//     } catch (error) {
//       console.error('Login Error:', error.message);
//       // TODO: Show user-facing error message
//     }
//   };

//   // Handler for Google login
//   const handleGoogleLogin = async () => {
//     try {
//       await googleSignIn();
//       navigate(from, { replace: true });
//     } catch (error) {
//       console.error('Google Sign-In Error:', error.message);
//     }
//   };

//   // If user is already logged in
//   if (user) {
//     return (
//       <div className="hero min-h-screen bg-base-200">
//         <div className="hero-content text-center">
//           <h1 className="text-5xl font-bold">Welcome back, {user.displayName}!</h1>
//           <p className="py-6">You are already logged in.</p>
//         </div>
//       </div>
//     );
//   }

//   // Otherwise show login form
//   return (
//     <div className="hero min-h-screen bg-base-200">
//       <div className="hero-content flex-col lg:flex-row-reverse">



//         {/* Email/Password Form */}
//         {/* <h1 className="text-5xl font-bold">Login now!</h1>
//         <p className="py-6">Access your dashboard to view sales reports and insights.</p> */}
//         <div className="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
//           <form onSubmit={handleLogin} className="card-body">
//             <div className="form-control">
//               <label className="label"><span className="label-text">Email</span></label>
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="email"
//                 className="input input-bordered"
//                 required
//               />
//             </div>
//             <div className="form-control">
//               <label className="label"><span className="label-text">Password</span></label>
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="password"
//                 className="input input-bordered"
//                 required
//               />
//             </div>
//             <div className="form-control mt-6">
//               <button type="submit" className="btn btn-primary">Login</button>
//             </div>
//           </form>

//           {/* Link to Register page */}
//           <p className="text-center mb-4">
//             New here? <Link to="/register" className="link link-primary">Create an account</Link>
//           </p>
//         </div>
//         {/* Google Login */}
//         <div className="text-center lg:text-left">
//           <h1 className="sm:hidden md:hidden text-5xl font-bold">Login now!</h1>
//           <p className="sm:hidden md:hidden py-6">Access your dashboard to view sales reports and insights.</p>
//           <button onClick={handleGoogleLogin} className="btn btn-secondary mt-4">
//             <img width="24" height="24" src="https://img.icons8.com/fluency/48/google-logo.png" alt="google-logo" /> Sign in with Google
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Login = () => {
  const { googleSignIn, signIn, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = async (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      await signIn(email, password);
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login Error:', error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleSignIn();
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Google Sign-In Error:', error.message);
    }
  };

  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
          <h1 className="text-3xl font-bold text-green-700">Welcome back, {user.displayName}!</h1>
          <p className="mt-3 text-gray-600">You are already logged in.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      {/* Greeting Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          স্বাগতম Smart Accountant <br /> Please Login
        </h1>
        <p className="mt-2 text-gray-500">
          Access your dashboard to view sales reports and insights
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl space-y-6">
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="mt-1 input input-bordered w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-green-600"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="mt-1 input input-bordered w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-green-600"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg shadow-md transition"
          >
            Login
          </button>
        </form>

        <div className="flex items-center justify-center">
          <span className="text-gray-500 text-sm">Or continue with</span>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
        >
          <img
            width="22"
            height="22"
            src="https://img.icons8.com/fluency/48/google-logo.png"
            alt="google-logo"
          />
          <span className="text-gray-700 font-medium">Sign in with Google</span>
        </button>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-600">
          New here?{' '}
          <Link to="/register" className="text-green-700 font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

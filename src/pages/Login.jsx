import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate, Link } from "react-router-dom";


function Login() {
    const { register, handleSubmit, formState: { errors }, } = useForm();

    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            await signInWithEmailAndPassword(
                auth,
                data.email,
                data.password
            );
            alert("Login success");

            navigate("/")

        } catch (error) {
            if (error.code === "auth/invalid-credential") {
                alert("Invalid email or password");
            } else {
                alert("Something went wrong");
            }
        }
    };


      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

            <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div>
                <input
                {...register("email", { required: "Email is required" })}
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
            </div>

            <div>
                <input
                type="password"
                {...register("password", { required: "Password is required" })}
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.password && (
                <p className="text-red-500 text-sm">{errors.password.message}</p>
                )}
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
                Login
            </button>
            </form>

            <p className="text-center text-sm mt-6">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-semibold">
                Register
            </Link>
            </p>

        </div>
        </div>
    );
    }

//     return (
//         <form onSubmit={handleSubmit(onSubmit)}>
//             <h2>Login</h2>

//             <input
//                 {...register("email", { required: true })}
//                 placeholder="Email"
//             />
//             <input
//                 type="password"
//                 {...register("password", { required: true })}
//                 placeholder="Password"
//             />

//             <button type="submit">Login</button>
//         </form>
//     );
// }


export default Login;
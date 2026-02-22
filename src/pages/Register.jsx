import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { Link, useNavigate } from "react-router-dom";


function Register() {
    const { register, handleSubmit, formState: { errors },} = useForm();


    const onSubmit = async (data) => {

        try {
            await createUserWithEmailAndPassword(
                auth,
                data.email,
                data.password
            );
            Navigate("/");

        } catch (error) {
            alert(error.message);
        }
    };

      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

            <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <div>
                <input
                {...register("email", { required: "Email is required" })}
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
            </div>

            <div>
                <input
                type="password"
                {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Minimum 6 characters" },
                })}
                placeholder="Password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                {errors.password && (
                <p className="text-red-500 text-sm">{errors.password.message}</p>
                )}
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
                Register
            </button>
            </form>

            <p className="text-center text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold">
                Login
            </Link>
            </p>

        </div>
        </div>
    );
}

//     return (
//         <form onSubmit={handleSubmit(onSubmit)}>
//             <h2>Register</h2>

//             <input {...register("email")} placeholder="Email" />
//             <input type="password" {...register("password")} placeholder="Password" />

//             <button type="submit">Register</button>
//         </form>
//     );
// }

export default Register;
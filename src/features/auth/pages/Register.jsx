import { SquarePen } from "lucide-react";
import Input from "../../../shared/components/Input";
import useAuth from "../hooks/useAuth";

const Register = () => {
  const{register , handleSubmit , navigate , errors , handleRegisterFormSubmit} = useAuth()


  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-[#09090b] border border-[#18181b] rounded-3xl max-w-md w-full p-8 shadow-2xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center justify-center w-14 h-14 bg-[#00a78e] rounded-full mb-6 shadow-[0_0_20px_rgba(0,167,142,0.3)]">
            <SquarePen className="w-7 h-7 text-black" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
            Create an Account
          </h1>
          <p className="text-zinc-500 text-sm">
            Join Inkwell to start reading or writing
          </p>
        </div>

        {/* Form Wrap */}
        <form onSubmit={handleSubmit(handleRegisterFormSubmit)} className="space-y-6">
           
           <Input
            register={register} rules={{required : "name is required"}} name={"name"} placeholder={"Name"} type={"text"} error={errors.name}
           />       

           <Input
            register={register} rules={{required : "email is required"}} name={"email"} placeholder={"email"} type={"email"} error={errors.email}
           />

            <Input
            register={register} rules={{required : "password is required",minLength :{value:6 , message : "Min 6 character of length is required"}}} name={"password"} placeholder={"******"} type={"text"} error={errors.name}
           />


          <button
            type="submit"
            className="w-full bg-[#00a78e] hover:bg-[#008d77] text-black font-bold py-4 rounded-xl transition-all shadow-[0_4px_14px_rgba(0,167,142,0.4)] active:scale-[0.98] mt-4"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-zinc-500 text-sm">
            Already have an account?{" "}
            <span onClick={()=> navigate('/')} className="text-[#00a78e] cursor-pointer hover:underline font-medium">
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

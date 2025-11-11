import { useForm } from 'react-hook-form'
import './login.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import Cookies from 'js-cookie'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const navigate = useNavigate()

    const auth = Cookies.get('token')
        if(auth){
            navigate('/')
        }
    const onSubmit = async (data)=>{
        try {
            const response = await axios.post('http://localhost:4000/api/auth/login',data)
            if(response?.data.success == true ){
                toast.success(response.data.message)
                Cookies.set('token', response.data.token, { expires: 7 });
                Cookies.get('token', response.data.token, { expires: 7 });
                navigate('/')
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "server error")
            
        }
    }
    return (
        <div className="login-container">
            <h1 className="login-title">Login Page</h1>

            <form className="login-form" onSubmit={handleSubmit(onSubmit)}>

                <input
                    type="email"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Enter a valid email address',
                        },
                        setValueAs: (val) => val?.trim() || '',
                    })}
                    placeholder="Enter Email"
                    className={`login-input ${errors.email ? 'input-error' : ''}`}
                />
                {errors.email && <p className="error-message">{errors.email.message}</p>}

                <input
                    type="password"
                    {...register('password', {
                        required: 'Password is required',
                        minLength: {
                            value: 6,
                            message: 'Password must be at least 6 characters',
                        },
                        setValueAs: (val) => val?.trim() || '',
                    })}
                    placeholder="Enter Password"
                    className={`login-input ${errors.password ? 'input-error' : ''}`}
                />
                {errors.password && <p className="error-message">{errors.password.message}</p>}

                <button type="submit" className="login-button">Login</button>
                <div>
                    <Link to='/forgetpassword'>Forget Password</Link>
                </div>
            </form>
        </div>
    )
}

export default Login
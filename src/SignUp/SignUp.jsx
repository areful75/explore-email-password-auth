import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Firebase.init';

const SignUp = () => {

    const [errorMessage,setErrorMessage]=useState('');
    const [success,setSuccess]=useState(false);
    
    const handleSignUp = (event) => {
        event.preventDefault();
        const email=event.target.email.value;
        const password=event.target.password.value;
        console.log(email,password);

        //password validateion
        const passwordRegex=/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        if(!passwordRegex.test(password))
        {
            setErrorMessage('Password must be at least 8 characters long and contain at least one letter and one number.');
            setSuccess(false);
            return;
        }
        setErrorMessage('');
        setSuccess(false);
        createUserWithEmailAndPassword(auth, email, password)
        .then(result=>{
            console.log(result);
            setSuccess(true);
        })
            .catch(error=>{
                console.log(error);
                setErrorMessage(error.message);
            })
    }
    return (
        
         
          <div className="card mx-auto mt-12 bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
         

            <div className="card-body">
            <h1 className="text-4xl font-bold">Please SignUp now</h1>
              <form onSubmit={handleSignUp}>
                <label className="label">Email</label>
                <input type="email" name='email' className="input" placeholder="Email" />
                <label className="label">Password</label>
                <input type="password" name='password' className="input" placeholder="Password" />
                <div><a className="link link-hover">Forgot password?</a></div>
                <button className="btn btn-neutral mt-4">SignUp</button>
              </form>

              {
                errorMessage && <p className='text-red-500 mt-4'>{errorMessage}</p>
              }
              {
                success && <p className='text-green-500 mt-4'>User created successfully!</p>
              }
            </div>
          </div>
        
    );
};

export default SignUp;
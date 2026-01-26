import React, { useState} from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {Form,Formik,Field,ErrorMessage} from "formik"
import * as Yup from "yup"
const Login =() => {
    const [form,setForm] = useState()
    const validationSchema = Yup.object().shape({
        name: Yup.string() .required("Name is required"),
        email:Yup.string().email("Invalid email format").required("Email is required"),
    })
    const handleSubmit = (Values) => {
        setForm(Values)
    }
    return (
              <div className="container d-flex align-items-center justify-content-center vh-100">
                    <div className="card shadow rounded bg-light p-4">
                        <h2 className="text-center mb-4">Login</h2>
         
    <Formik
    initialValues={{name: '', email:''}}
    validationSchema={validationSchema}
    onSubmit={handleSubmit}
    >
        {({handleSubmit}) => (
            <Form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-lable float-start">Name</label>
            <Field
            type="text"
            name="name"
            className="form-control"
            placeholder="Enter your name"
            />
            <ErrorMessage
            name="name"
            component="div"
            className="text-danger"
            />
            </div>
            <div className="mb-3">
                <label className="form-lable float-start">Email</label>
                <Field
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                />
                <ErrorMessage
                name="email"
                component="div"
                className="text-danger" 
                />

            </div>
            <button type="submit" className="btn btn-primary w-100">Submit</button>
            </Form>
        )}
    </Formik>
    
                        </div>

                </div>
)}
export default Login;
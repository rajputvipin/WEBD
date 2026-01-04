import {useState} from "react";
import { useFormik } from 'formik';

const validate = values => {
    const errors = {};
    if(!values.username){
        errors.username = 'Username Required';
    }

    return errors;
};

export default function CommentForm({addNewComment}){
    // let [formData, setFormData] =useState({
    //     username: "",
    //     remarks: "",
    //     rating: 5,
    // });

    const formik = useFormik({
        initialValues: {
            username: "",
            remarks: "",
            rating: 5,
        },
        validate,
        onSubmit:values =>{
            alert(JSON.stringify(values,null,2));
        },
    });
    
    // let handleInputChange = (event) => {
    //     setFormData((currData) => {
    //         return {...currData, [event.target.name]: event.target.value};
    //     });
    // };


    // let handleSubmit = (event) => {
    //     console.log(formData);
    //     addNewComment(formData);
    //     event.preventDefault();
    //     setFormData({
    //         username: "",
    //         remarks: "",
    //         rating: 5 ,
    //     });
    // };


    return (
        <div>
            <h4>Give a review</h4>
            <form onSubmit={formik.handleSubmit}>
                <label htmlfor="username">Username</label>
                <input placeholder="username" type="text" value={formik.values.username} onChange={formik.handleChange} id="username" name="username" />
                {form.errors.username ? <div>{formik.errors.username}</div> : null}
                <br></br>
                <br></br>
                <label htmlfor="remark">Remarks</label>
                <textarea value={formik.values.remarks} placeholder="addremarks" onChange={formik.handleChange} id="remark" name="remarks">remarks</textarea>
                <br></br>
                <br></br>
                <label htmlfor="rating"> Ratings</label>
                <input placeholder="rating" type = "number" min={1} max={5} value={formik.values.rating} onChange={formik.handleChange} id="rating" name="rating" />
                <br></br>
                <br></br>
                <button type="Submit">Submit your review</button>
            </form>
        </div>
    )
}
import{ useState } from "react";


export default function Form() {
    let [formData , setFormData] = useState({
        fullName: "",
        userName: "",
    });

    // let handleNameChange = (event) => {
    //     setFullName(event.target.value)
    // };

    let handleInputChange = () => {
        let fieldName = event.target.name;
        let newValue = event.target.value;

        setFormData( (currData) => {
            return {...currData,[fieldName]: newValue};
        }
        );
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        setFormData({
            fullName: "",
            userName: "",
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullname">Full Name</label>
            <input placeholder="enter full name" 
                type="text" 
                value={formData.fullName} 
                onChange={handleInputChange}
                id="fullname"
                name="fullName"/>
            <br></br>
            <label htmlFor="username">Full Name</label>
            <input placeholder="enter user name" 
                type="text" 
                value={formData.userName} 
                onChange={handleInputChange}
                id="username"
                name="userName" />
            <button>Submit</button> 
        </form>
    );
}
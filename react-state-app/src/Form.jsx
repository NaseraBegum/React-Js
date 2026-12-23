import {useState} from "react";
export default function Form(){
let [formData, setFormData] = useState({
    fullName: "",
    userName: ""
})
   
//    let handleNameChange = (event) =>{
//     setFullName(event.target.value)
//    }
//     let handleuserName= (event) =>{
//     setUserName(event.target.value)
//    }


let handleInputChange = (event) => {
    setFormData(
        (currData) => {
            return {...currData, [event.target.name]: event.target.value}
        }
    )
}

let handlesubmit = (event) => {
    event.preventDefault()
    setFormData({
        fullName: "",
        userName: "",
    })
}
   return (
        <form onSubmit={handlesubmit}> 
            <label htmlFor="fullName">Full Name</label>
            <input placeholder="Enter Your Name" 
            type=" text" 
            value={formData.fullName} 
            onChange={handleInputChange}
            id = "fullName"
            name = "fullName"
         />
         <br></br>
         <br></br>
            <label htmlFor="userName">User Name</label>
            <input placeholder="Enter user Name" 
            type=" text" 
            value={formData.userName} 
            onChange={handleInputChange}
            id = "userName"
            name = "userName"
            />
            <button> Submit</button>
        </form>
    )
}
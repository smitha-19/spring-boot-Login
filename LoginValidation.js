import React from 'react'

export const LoginValidation = () => {
    const handleclick=()=>{
        const us="Smitha";
        const pass="12345";
        const x=document.getElementById("userid").value;
        const y=document.getElementById("psid").value;
        if(us===x && pass==y){
            alert("Login success");
        }
        else if(us==x && pass!=y){
            alert("Incorrect Password");
        }
        else if(us!=x && pass===y){
            alert("Incorrect Username");
        }
        else{
            alert("Incorrect username and password");
        }
    }

  return (
    <div >
        <label>Enter Username:</label>
        <input type="text" id="userid"></input>
        <br/>

        <label>Enter Password:</label>
        <input type="password" id="psid"></input><br/>
        <button id="bt" onClick={handleclick}>Login?</button>

      
    </div>
  )
}


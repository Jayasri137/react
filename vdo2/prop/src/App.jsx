import User from "./User";

function App(){

  const person = {
    name: "Jayasri",
    age: 23,
    phone: 7708703137,
    email: "jayasrimurugesan137@gmail.com",

  };
  return(
    <div>
    <h1>Info</h1>
  <User
  /* username = {person.name} 
    age = {person.age} 
    phoneNo = {person.phone}
     email = {person.email}
             or */
             {...person}
      />
    </div>
  );  
}

export default App; 
import React from 'react'
/*
function User(props) {
  return (
    <div>
        <h1>{props.username}</h1>
        <h2>{props.age}</h2>
        <h3>{props.phoneNo}</h3>
        <h4>{props.email}</h4>
    </div>
  );
}*/

// or

function User({username,age,phone,email}) {
  return (
    <div>
        <h1>{username}</h1>
        <h2>{age}</h2>
        <h3>{phone}</h3>
        <h4>{email}</h4>
    </div>
  );
}

export default User;
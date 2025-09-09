import { useState } from 'react'
import { useQuery, useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';
import './App.css'

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      name
      email
      age
      isMarried
    }
  }
  `;

  const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
        id
        name
        email
        age
        isMarried
    }}
  `;

  const CREATE_USER = gql`
    mutation CreateUser($name: String!, $email: String!, $age: Int!, $isMarried: Boolean!) {
      createUser(name: $name, email: $email, age: $age, isMarried: $isMarried) {
      id
      name
      email
      age
      isMarried
      }}
    `;

function App() {
  const [newUser, setNewUser] = useState({});
  const { loading: usersLoading, error: usersError, data: usersData } = useQuery(GET_USERS);
  const { loading: userLoading, error: userError, data: userData } = useQuery(GET_USER_BY_ID, {
    variables: { id: "1" }
  });

  const [ createUser ] = useMutation(CREATE_USER);

  if (usersLoading) return <p>Loading...</p>;
  if (usersError) return <p>Error: {usersError.message}</p>;

  const handleCreateUser = async(e) => {
    console.log(newUser, 'called');
    e.preventDefault();
    try {
      await createUser({ variables: { ...newUser } });
    } catch (error) {
      console.error("Error creating user:", error);
    }
  }

  return (
    <>
     <h1>User Management</h1>
     <div>
      <form onSubmit={handleCreateUser}>
        <h2>Add New User</h2>
        <input type="text" placeholder="Name" name="name" onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))} />
        <input type="email" placeholder="Email" name="email" onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))} />
        <input type="number" placeholder="Age" name="age" onChange={(e) => setNewUser((prev) => ({ ...prev, age: parseInt(e.target.value) }))} />
        <select name="isMarried" onChange={(e) => setNewUser((prev) => ({ ...prev, isMarried: e.target.value === 'true' }))}>
          <option value="false">Single</option>
          <option value="true">Married</option>
        </select>
        <button type="submit">Add User</button>
      </form>
     </div>
     <div>Chosen User: </div>
      {userData && userData.getUserById ? (
        <div>
          <p>{userData.getUserById.name}</p></div>) : null}

      <h1>All Users</h1>
     <div>
       {usersData.getUsers.map(user => (
         <div key={user.id}>
           <h2>{user.name}</h2>
           <p>Email: {user.email}</p>
           <p>Age: {user.age}</p>
           <p>Married: {user.isMarried ? 'Yes' : 'No'}</p>
         </div>
       ))}
     </div>
    </>
  )
}

export default App

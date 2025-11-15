import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [gender, setGender] = useState('Male')
  const [city , setCity] = useState('Prayagraj')


  return (
    <>
      <h1>Radio and Dropdown</h1>
      <h4>Select Grnder</h4>
      <label htmlFor="male">Male</label>
      <input type="radio"id='male'name='gender'value={'Male'} checked={gender == 'Male'} onChange={(event) => setGender(event.target.value)} />
      <label htmlFor="female">Female</label>
      <input type="radio"id='female'name='gender'value={'Female'} checked={gender == 'Female'} onChange={(event) => setGender(event.target.value)} />
      <label htmlFor="other">Other</label>
      <input type="radio"id='other'name='gender'value={'Other'} checked={gender == 'Other'} onChange={(event) => setGender(event.target.value)} />
      <h2>Selected Gender : <span style={{color:'green'}}>{gender}</span></h2>
      <br />
      <hr />
      <h1>Select City</h1>
      <select name="" id="" defaultValue={"Prayagraj"} onChange={(event) => setCity(event.target.value)}>
        <option value="Delhi">Delhi</option>
        <option value="Azamgarh">Azamgarh</option>
        <option value="Prayagraj">Prayagraj</option>
        <option value="Mau">Mau</option>
        <option value="Baliya">Baliya</option>
      </select>
      <h2>Selected City: <span style={{color:'green'}}>{city}</span></h2>
    </>
  )
}

export default App;

import { useState } from 'react'
import Person from './components/person'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' , number : `2000-45-800`,id : 1}
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setFilter] = useState('')

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }
  const handleNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }
  const handleFilterChange = (event) => {
    setFilter(event.target.value)
  }
 
  const addName = (event) => {
     event.preventDefault();  

     if(persons.some(person => person.name === newName)){
      alert(`${newName} already exists in phonebook.`)
      setNewName('')
     }
     else{
     const nameObject =  {
        name : newName ,
        number : newNumber,
        id: String(persons.length + 1)
        } 
        const newPersons = persons.concat(nameObject)
        setPersons(newPersons)
        setNewName('');
        setNewNumber('')
        console.log(persons)
     }
  }

  const personsToShow = persons.filter(person =>{
    return person.name.toLowerCase().includes(newFilter.toLowerCase())
  }
)

  return (
    <div>
      <h2>Phonebook</h2>
        
          filter shown with : <input value = {newFilter}
          onChange={handleFilterChange}/>

      <h2>add a new</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName}
          onChange={handleNameChange}/><br></br>

          phone number: <input value={newNumber}
          onChange={handleNumberChange}/><br></br>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {personsToShow.map(person => 
          <Person   key={person.id} person={person} />
        )}
      </div>
    </div>
    
  )
}

export default App
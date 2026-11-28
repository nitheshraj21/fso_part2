import { useState } from 'react'
import Person from './components/person'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ]) 
  const [newName, setNewName] = useState('')

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const addName = (event) => {
     event.preventDefault();  

     if(persons.some(person => person.name === newName)){
      alert(`${newName} already exists in phonebook.`)
      setNewName('')
     }
     else{
     const nameObject =  {
        name : newName
        } 
        const newPersons = persons.concat(nameObject)
        setPersons(newPersons)
        setNewName('');
        console.log(persons)
     }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName}
          onChange={handleNameChange}/>
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {persons.map(person => 
          <Person  person={person} />
        )}
      </div>
    </div>
    
  )
}

export default App
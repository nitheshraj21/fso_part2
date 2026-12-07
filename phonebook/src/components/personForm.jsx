const PersonForm = ({
  onSubmit,
  newName,
  handleNameChange,
  newNumber,
  handleNumberChange,
}) => (
  <form onSubmit={onSubmit}>
    <div>
      name: <input value={newName} onChange={handleNameChange} /><br />
      phone number: <input value={newNumber} onChange={handleNumberChange} /><br />
    </div>
    <div>
      <button type="submit">add</button>
    </div>
  </form>
)

export default PersonForm
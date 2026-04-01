import { useState, useEffect } from "react";
import personService from "./services/personService";
import PersonForm from "./components/PersonForm";
import Filter from "./components/Filter";
import Persons from "./components/Persons";
import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState({
    message: null,
    type: null,
  });

  useEffect(() => {
    personService.getAll().then((initialPersons) => {
      setPersons(initialPersons);
    });
  }, []);

  const addName = (event) => {
    event.preventDefault();

    const personObject = {
      name: newName,
      number: newNumber,
    };

    const nameDuplicate = persons.find(
      (person) => person.name.toLowerCase() === personObject.name.toLowerCase(),
    );

    const replaceDuplicate = { ...nameDuplicate, number: personObject.number };

    if (nameDuplicate) {
      if (
        window.confirm(
          `${nameDuplicate.name} is already added to phonebook, replace the old number with a new one?`,
        )
      ) {
        personService
          .update(nameDuplicate.id, replaceDuplicate)
          .then(() => {
            setPersons(
              persons.map((person) =>
                person.name === nameDuplicate.name ? replaceDuplicate : person,
              ),
            );
          })
          .catch((error) => {
            setNotification({
              message: `Information of ${nameDuplicate.name} has already been removed from server`,
              type: "error",
            });

            setTimeout(() => {
              setNotification({ message: null, type: null });
            }, 5000);

            setPersons(
              persons.filter((person) => nameDuplicate.id !== person.id),
            );
          });
      }

      setNewName("");
      setNewNumber("");
      return;
    }

    personService.create(personObject).then((person) => {
      setPersons(persons.concat(person));
      setNewName("");
      setNewNumber("");

      setNotification({
        message: `Added ${personObject.name}`,
        type: "success",
      });

      setTimeout(() => {
        setNotification({ message: null, type: null });
      }, 3000);
    });
  };

  const handleDelete = (id) => {
    const toDelete = persons.find((person) => person.id === id);

    if (window.confirm(`Delete ${toDelete.name}?`)) {
      personService.remove(id).then(() => {
        setPersons(persons.filter((person) => person.id !== id));
      });
    }
  };

  const filtered = persons.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleNewName = (event) => {
    setNewName(event.target.value);
  };

  const handleNewNumber = (event) => {
    setNewNumber(event.target.value);
  };

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification message={notification.message} type={notification.type} />

      <Filter search={search} handleSearch={handleSearch} />

      <h3>add a new</h3>

      <PersonForm
        addName={addName}
        newName={newName}
        handleNewName={handleNewName}
        newNumber={newNumber}
        handleNewNumber={handleNewNumber}
      />

      <h3>Numbers</h3>

      <Persons filtered={filtered} handleDelete={handleDelete} />
    </div>
  );
};

export default App;

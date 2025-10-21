import React, {useState} from 'react';
import { createPatient, updatePatient, deletePatient } from "../api/PatientService";
import Cell from './PatientCell';
import AddressCell from './AddressCell';

const PatientTable = ({patients, setPatients}) => {

    const [newPatient, setNewPatient] = useState({
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      address: { city: '', state: '', zipCode: '' }
    }); 

    const handleInputChange = (e) => {
      const { name, value } = e.target;

      if (name in newPatient.address) {
      setNewPatient({
        ...newPatient,
        address: {
          ...newPatient.address,
          [name]: value
        }
      });
      } else {
        setNewPatient({ ...newPatient, [name]: value });
      }
    };

    const addPatient = async () => {
      if (
        !newPatient.firstName.trim() ||       
        !newPatient.lastName.trim() ||
        !newPatient.email.trim() ||
        !newPatient.phoneNumber.trim() ||
        !newPatient.address.city.trim() ||
        !newPatient.address.state.trim() ||
        !newPatient.address.zipCode.trim()
      ) {
        alert('Please fill all fields');
        return;
      }
      const newPatientObj = {
        firstName: newPatient.firstName,
        lastName: newPatient.lastName,
        email: newPatient.email,
        phoneNumber: newPatient.phoneNumber,
        address: newPatient.address,
      };

      try {
        const response = await createPatient(newPatientObj);
        
        if (response.ok) {
          const createdPatient = await response.json();

          setPatients((prevPatients) => [
            ...prevPatients,
            createdPatient
          ]);

          setNewPatient({
            firstName: '',
            lastName: '',
            email: '',
            phoneNumber: '',
            address: { city: '', state: '', zipCode: '' }
        });
        } 
      } catch (error) {
        console.error("Error occurred while adding student:", error);
      }
    }

    const handleDelete = async (id) => {
      try{
        const response = await deletePatient(id);
        if (response.ok) {
          setPatients((prev) => prev.filter((patient) => patient.id !== id));
          alert("Patient deleted successfully!");
        } 
      }catch (error) {
        console.log("An error occurred while deleting the patient.", error)
       console.error("An error occurred while deleting the patient.");
      }
    };

    const handleSave = async (id, field, newValue) => {
        try {
            const patientToUpdate = patients.find((patient) => patient.id === id);
            const updatedPatient = {
                ...patientToUpdate,
                [field]: newValue,
            };

            const updated = await updatePatient(id, updatedPatient);
            setPatients((prev) =>
                prev.map((patient) =>
                    patient.id === id ? {
                        ...patient,
                        ...updated,
                        address: {
                            ...patient.address,
                            ...updated.address
                        }
                    } : patient
                )
            );
        } catch (error) {
            console.error(`Failed to update patient ${id}:`, error);
        }
    };

    return (
      <div>
      <h2>Patient Management</h2>
      <table border="1" cellPadding="10" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Firs tName</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>
                <Cell
                  value={patient.firstName}
                  onSave={(newVal) => handleSave(patient.id, 'firstName', newVal)}
                />
              </td>
              <td>
                <Cell
                  value={patient.lastName}
                  onSave={(newVal) => handleSave(patient.id, 'lastName', newVal)}
                />
              </td>
              <td>
                <Cell
                  value={patient.email}
                  onSave={(newVal) => handleSave(patient.id, 'email', newVal)}
                />
              </td>
              <td>
                <Cell
                  value={patient.phoneNumber}
                  onSave={(newVal) => handleSave(patient.id, 'phoneNumber', newVal)}
                />
              </td>
              <td>
                <AddressCell
                  value={patient.address}
                  onSave={(newVal) => handleSave(patient.id, 'address', newVal)}
                />
              </td>
              <td><button onClick={() => handleDelete(patient.id)}>Delete Patient</button></td>
            </tr>
          ))}

          <tr>
            <td></td>
            <td>
              <input
                type="text"
                name="firstName"
                value={newPatient.firstName}
                onChange={handleInputChange}
                placeholder="First Name"
              />
            </td>
            <td>
              <input
                type="text"
                name="lastName"
                value={newPatient.lastName}
                onChange={handleInputChange}
                placeholder="Last Name"
              />
            </td>
            <td>
              <input
                type="text"
                name="email"
                value={newPatient.email}
                onChange={handleInputChange}
                placeholder="Email"
              />
            </td>
            <td>
              <input
                type="text"
                name="phoneNumber"
                value={newPatient.phoneNumber}
                onChange={handleInputChange}
                placeholder="Phone Number"
              />
            </td>
            <td>
              <input
                type="text"
                name="city"
                value={newPatient.address.city}
                onChange={handleInputChange}
                placeholder="City"
              />
              <input
                type="text"
                name="state"
                value={newPatient.address.state}
                onChange={handleInputChange}
                placeholder="State"
              />
              <input
                type="text"
                name="zipCode"
                value={newPatient.address.zipCode}
                onChange={handleInputChange}
                placeholder="Zip Code"
              />
            </td>
            <td>
              <button onClick={addPatient}>Add Patient</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
import React, { useState } from 'react';

const AddressCell = ({ value, onSave }) => {
  const [editing, setEditing] = useState(false);
  const [address, setAddress] = useState(value);

  const handleBlur = () => {
    setEditing(false);
    onSave(address);
  };

  if (editing) {
    return (
      <div onBlur={handleBlur}>
        <input
          value={address.city}
          onChange={(e) => setAddress({ ...address, city: e.target.value })}
          placeholder="City"
        />
        <input
          value={address.state}
          onChange={(e) => setAddress({ ...address, state: e.target.value })}
          placeholder="State"
        />
        <input
          value={address.zipCode}
          onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
          placeholder="Zip"
        />
      </div>
    );
  }

  return (
    <span onClick={() => setEditing(true)} style={{ cursor: 'pointer' }}>
      {`${value.city}, ${value.state} ${value.zipCode}`}
    </span>
  );
};

export default AddressCell;

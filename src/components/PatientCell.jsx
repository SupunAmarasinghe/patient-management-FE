import {useState} from "react";

const Cell = ({ value: initialValue, onSave }) => {
    const [value, setValue] = useState(initialValue);
    const [editing, setEditing] = useState(false);

    const handleBlur = () => {
        setEditing(false);
        if(value !== initialValue){
            onSave(value);
        }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.target.blur();
      }
    };

    return editing ? (
    <input
      type="text"
      value={value}
      autoFocus
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    />
  ) : (
    <span onClick={() => setEditing(true)} style={{ cursor: 'pointer' }}>
      {value}
    </span>
  );
};

export default Cell;
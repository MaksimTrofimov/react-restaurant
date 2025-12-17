import styles from "./SearchField.module.css";
import { useState } from "react";

const SearchField = ({ onSearch }) => {
  const [filter, setFilter] = useState("");
  const handleChange = (e) => {
    const value = e.target.value;
    setFilter(value);
    onSearch(value);
  };

  return (
    <div className={styles.wrapper}>
      <input
        placeholder="Filter dishes..."
        type="text"
        value={filter}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchField;

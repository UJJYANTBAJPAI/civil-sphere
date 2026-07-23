import { InputGroup, Form, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function SearchBar() {
  return (
    <div className="search-section">

      <h2 className="search-title">
        Search Everything
      </h2>

      <p className="search-text">
        Search Articles, PDFs, Notes, Current Affairs, Wars and Constitution.
      </p>

      <InputGroup className="search-box">

        <Form.Control
          type="text"
          placeholder="Search here..."
          className="search-input"
        />

        <Button className="search-btn">
          <FaSearch /> Search
        </Button>

      </InputGroup>

    </div>
  );
}

export default SearchBar;
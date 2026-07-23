import Button from "react-bootstrap/Button";
import { FaDownload } from "react-icons/fa";

function DownloadButton() {
  return (
    <Button className="download-btn">
      <FaDownload /> Download
    </Button>
  );
}

export default DownloadButton;
import { useState } from "react";

function TryOn() {
  const [body, setBody] = useState(null);
  const [outfit, setOutfit] = useState(null);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Virtual Try-On</h2>

      <p>Upload Full Body Image</p>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setBody(URL.createObjectURL(e.target.files[0]))}
      />

      <p style={{ marginTop: "20px" }}>Upload Outfit Image</p>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setOutfit(URL.createObjectURL(e.target.files[0]))}
      />

      {body && (
        <div style={{ position: "relative", marginTop: "30px", display: "inline-block" }}>
          <img src={body} alt="" width="300" />

          {outfit && (
            <img
              src={outfit}
              alt=""
              style={{
                position: "absolute",
                top: "20%",
                left: "20%",
                width: "60%",
                opacity: 0.85,
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default TryOn;

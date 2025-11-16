import { useState } from "react";

export default function Header() {
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [resultUrl, setResultUrl] = useState("-");

  function handleShrink() {
    if (url.trim() === "" || shortCode.trim() === "") {
      alert("Please fill both fields!");
      return;
    }

    const finalUrl = `https://cpt405.co/${shortCode}`;
    setResultUrl(finalUrl);
  }

  return (
    <>
      <div className="body-container">
        <h2>Link Shrinker</h2>
        <div className="form">
          <label htmlFor="url">Long URL:</label> <br />
          <input type="text" id="url" name="url" size="50" onChange={(e) => setUrl(e.target.value)}
          /> <br />
          <label htmlFor="shortcode">Enter short code: </label> <br />
          <input type="text" id="shortcode" name="shortcode" onChange={(e) => setShortCode(e.target.value)}
          /> <br />
          <button type="submit" onClick={handleShrink}>Shrink URL</button> <br /> <br />

          <label htmlFor="result">Short URL: </label> <br />
          <label htmlFor="reslbl" id="reslbl"> {resultUrl} </label>
        </div>
      </div>
    </>
  )
}
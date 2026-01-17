function App() {

  const triggerExtraction = () => {
    chrome.runtime.sendMessage({ action: "extract_current" });
  };

  return (
    <div style={{ padding: "12px", fontFamily: "Arial" }}>
      <h3>Salesforce Extractor</h3>

      <button
        onClick={triggerExtraction}
        style={{
          width: "100%",
          padding: "8px",
          marginTop: "10px",
          cursor: "pointer"
        }}
      >
        Extract Current Object
      </button>
    </div>
  );
}

export default App;


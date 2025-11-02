function FailureView({ errorMsg }) {
  return (
    <div className="no-data-container">
      <img
        src="https://res.cloudinary.com/dmlk7cxkm/image/upload/v1758691571/Screenshot_2025-09-24_105521_fie2v9.png"
        alt="Server Error"
        className="no-data-img"
      />
      <h1>Server Error</h1>
      <p>{errorMsg}</p>
    </div>
  );
}
export default FailureView;

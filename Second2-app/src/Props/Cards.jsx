const Cards = ({ AddItem, RemItem }) => {
  return (
    <>
      <div
        className="Card"
        style={{
          marginTop: "50px",
          height: "250px", // thoda bada height
          width: "300px",
          border: "3px solid red",
          padding: "10px",
          boxSizing: "border-box",
          backgroundColor: "lightgray",
          overflow: "hidden",
          borderRadius: "8px", // thoda rounded corners
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <img
          src="https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?cs=srgb&dl=pexels-madebymath-90946.jpg&fm=jpg"
          alt="Product"
          style={{
            height: "100px",
            width: "100%",
            objectFit: "cover",
            borderRadius: "5px",
          }}
        />
        <p>
          Price: <strike>999</strike>
        </p>
        <p>Offer: 680</p>
        <button
          onClick={AddItem}
          style={{
            color: "black",
            height: "30px",
            background: "orange",
            width: "80px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
        <button
          onClick={RemItem}
          style={{
            color: "black",
            height: "30px",
            background: "orange",
            width: "80px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Remove
        </button>
      </div>
    </>
  );
};

export default Cards;

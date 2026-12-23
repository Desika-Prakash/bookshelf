function BookCard(props) {
  return (
    <div className="book-card">
      <h2>{props.title}</h2>
      <p>Author: {props.author}</p>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}
export default BookCard;
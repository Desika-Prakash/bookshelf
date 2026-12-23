import Header from "./components/header";
import BookCard from "./components/bookcard";
import "./App.css";

function App() {

  const books = [
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      price: 250
    },
    {
      title: "Wings of Fire",
      author: "A.P.J. Abdul Kalam",
      price: 300
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      price: 450
    },
    {
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      price: 350
    },
    {
      title: "The Power of Now",
      author: "Eckhart Tolle",
      price: 400
    },
    {
      title: "Ikigai",
      author: "Hector Garcia",
      price: 280
    }
  ];

  return (
    <div>
      <Header count={books.length} />

      <div className="book-container">
        {books.map((book, index) => (
          <BookCard
            key={index}
            title={book.title}
            author={book.author}
            price={book.price}
          />
        ))}
      </div>
    </div>
  );
}

export default App;


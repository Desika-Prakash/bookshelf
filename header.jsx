function Header(props) {
  return (
    <header>
      <h1>My Book Shelf</h1>
      <h3>Total books count: {props.count}</h3>
    </header>
  );
}

export default Header;


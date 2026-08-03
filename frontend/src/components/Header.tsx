type HeaderProps = {
  titulo: string;
  subtitulo: string;
};

function Header({ titulo, subtitulo }: HeaderProps) {
  return (
    <header className="header">
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
    </header>
  );
}

export default Header;
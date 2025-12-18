const Footer = () => {
  return (
    <nav className="navbar shadow-lg">
      <div className="container-fluid">
        <div className="navbar-brand">
          <small className="text-muted">
            © {new Date().getFullYear()} Hunger Saviour Pvt Ltd.
          </small>
        </div>
      </div>
    </nav>
  );
};

export default Footer;

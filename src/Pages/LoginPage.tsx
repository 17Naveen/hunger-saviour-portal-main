const LoginPage = () => {
  const logoUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPp1ohLNn2RGU2lTyfORSITnkv7U8Jci4oCa-5T1DfFc5JpagoQkZ6imLo-_vrE3aJw10&usqp=CAU";

  return (
    <div className="card shadow">
      <div className="text-center p-4 d-flex justify-content-center align-items-center">
        <img
          src={logoUrl}
          alt="restaurant"
          className="rounded-circle"
          style={{ width: "60px", height: "60px" }}
        />
        <div className="text-start ms-2">
          <h6 className="fw-bold mb-0">Hunger Saviour</h6>
          <small className="mb-0">Delivering Happiness</small>
        </div>
      </div>
      <div className="m-3">
        <form action="">
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-bold">
              Username
            </label>
            <input id="username" type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-bold">
              Password
            </label>
            <input id="password" type="password" className="form-control" />
          </div>
          <div className="mb-3">
            <button className="btn btn-primary w-100">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

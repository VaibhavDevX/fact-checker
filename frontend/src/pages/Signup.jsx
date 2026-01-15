const Signup = () => {
  return (
    <div>
      <h1>Create Account</h1>

      <div className="card">
        <input type="text" placeholder="Full Name" />
        <br /><br />
        <input type="email" placeholder="Email" />
        <br /><br />
        <input type="password" placeholder="Password" />
        <br /><br />
        <button>Create Account</button>
      </div>
    </div>
  );
};

export default Signup;

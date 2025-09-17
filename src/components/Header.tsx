function Header() {
  return (
    <div className="header">
      <div>
        <div>
          <div>
            <h1 className="title-with-icon">
              <svg
                className="title-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
              </svg>
              待办事项
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;

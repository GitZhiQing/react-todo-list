function Header() {
  return (
    <header className="header">
      <h1 className="title-with-icon">
        <svg className="title-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" fill="#10B981"></rect>
          <polyline
            points="9 12 12 15 19 8"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></polyline>
        </svg>
        待办事项
      </h1>
    </header>
  );
}

export default Header;

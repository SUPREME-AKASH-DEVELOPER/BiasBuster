import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="paper p-table grid min-h-screen place-content-center gap-5 p-6 text-center">
    <h1 className="text-5xl font-extrabold tracking-tight">This page left the room</h1>
    <Link to="/" className="link text-lg font-semibold">Back to the editor</Link>
  </main>
);

export default NotFound;

import { lazy, Suspense } from "react";
const Profile = lazy(() => import("remote/Profile"));

const App = () => {
  return (
    <div>
      <h1>🚀 Host App</h1>
      <p>This is the main dashboard shell.</p>

      <Suspense fallback={<div>Loading remote...</div>}>
        <Profile />
      </Suspense>
    </div>
  );
};

export default App;

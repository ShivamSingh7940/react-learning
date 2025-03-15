import { Routes, Route, Navigate } from "react-router-dom";
import routes from "routes.js";

export default function Auth() {
  const getRoutes = (routes) => {
    return routes.map((prop, key) => {
      if (prop.layout === "/auth") {
        return (
          <Route path={`/${prop.path}`} element={prop.component} key={key} />
        );
      } else {
        return null;
      }
    });
  };

  document.documentElement.dir = "ltr";

  return (
    <div className="relative float-right h-screen w-full bg-lightPrimary dark:!bg-navy-900 flex items-center justify-center">
      <main className="mx-auto flex h-screen w-full items-center justify-center">
        <div className="relative flex flex-col items-center justify-center w-full md:max-w-[75%] lg:max-w-[1013px] xl:max-w-[1383px]">
          <div className="flex flex-col items-center justify-center w-full max-w-md p-6 bg-white shadow-lg rounded-lg dark:bg-navy-800">
            <Routes>
              {getRoutes(routes)}
              <Route path="/" element={<Navigate to="/auth/sign-in" replace />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}

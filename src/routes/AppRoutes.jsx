import { createBrowserRouter, RouterProvider } from "react-router"
import { lazy, Suspense } from "react";
import { LazyLoader } from "@/components/LazyLoader";


const RootLayout = lazy (() => import ("@/layouts/RootLayout"));
const Home = lazy(() => import("@/pages/home/Home"));


export default function AppRoutes() {

const routes = [
    {
      element: (
        <Suspense fallback={<LazyLoader />}>
          
            <RootLayout />
          
        </Suspense>
      ),
      children: [
        {
          index: true,
          element: (
            <Suspense fallback={<LazyLoader />}>
              <Home />
            </Suspense>
          ),
        },
    ],
    },
];

 const router = createBrowserRouter(routes);
  return <RouterProvider router={router} />;
  
}

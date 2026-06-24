import { Suspense } from "react";
export default function DashboardPage() {
  return (
    <div className="grid p-10 place-content-center min-h-screen text-center text-3xl font-bold">
      <h1>Dashboard</h1>
      
      <Suspense 
        fallback={
          <p className="text-3xl grid place-content-center h-screen text-red-600">
            Loading....
          </p>
        }
      >
        <div className="grid grid-cols-3 gap-5 mt-10">
          <div>Card 1</div>
          <div>Card 2</div>
          <div>Card 3</div>
        </div>
      </Suspense>
      <div>Slot Content</div>;
    </div>
  );
}
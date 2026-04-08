export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black h-screen">
      <h1 className="text-3xl font-bold">Car Rental System </h1>
      <p className="mt-2">Welcome to our project</p>
     return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Car Rental System</h1>
      <button onClick={() => router.push("/login")}>
        Login
      </button>
    </div>
  )

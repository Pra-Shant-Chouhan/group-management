import { Outlet } from "react-router"


const DashboardLayout = () => {
  return (
    <div>
        <h1>NavBar</h1>
        <Outlet/>
    </div>
  )
}

export default DashboardLayout
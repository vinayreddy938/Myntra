import { ToastContainer } from "react-toastify"
import SignUp from "./SignUp/SignUp"
import { Route ,Routes} from "react-router-dom"
import LogIn from "./components/LogIn/LogIn"
import ProtectedRoute from "./components/ProtectedRoutes/ProtectedRoute"
import Home from "./components/Home/Home"



function App() {
 
  return (
    <>
    <Routes> 
      <Route path="/" element={<LogIn/>}/> 
      <Route path="/signUp" element={<SignUp/>}/>
       {/* Protected route */}
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home/>} />
        </Route>

    </Routes>
      
      <ToastContainer/>
    </>
  )
}

export default App

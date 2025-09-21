import LoginCard from "./components/LoginCard";
import { Route, Routes } from "react-router-dom";
import SignUpCard from "./components/SignupCard";
import TableComponent from "./components/TableComponent";
import PrivateRoute from "./components/PrivateRoute";


function App() {
  return (
    <Routes>
      
      <Route path="/" element={
        <PrivateRoute>
          <TableComponent/>
        </PrivateRoute>
        
        }/>
      <Route path="/signup" element={<SignUpCard/>}/>
      <Route path="/login" element={<LoginCard/>}/>
    </Routes>
  )
}

export default App;
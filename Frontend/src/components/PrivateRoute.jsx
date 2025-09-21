import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../context/ContextInfo";
import { dashboard } from "../../services/userService";
import { Loader } from 'lucide-react';


function PrivateRoute({children}){
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const {setUser} = useContext(userContext); 

    const checkAuth = async() =>{
        try {
            const response = await dashboard();
            setUser(response.data);
            console.log("User authenticated", response.data);

        } catch(error) {
            setUser(null); // Setting the user to null in the context
            navigate("/login");
            alert(error?.response?.data?.message || error.message || "login/signup user first");
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(() =>{
        checkAuth();
    }, []);


    if(loading){
        return (
            <div><Loader className="size-6 animate-spin mx-auto"/></div>
        )
    }
    return (
        children
    )
}

export default PrivateRoute;
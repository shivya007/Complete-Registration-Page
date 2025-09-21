import { createContext, useState } from "react";

export const userContext = createContext();

function ContextInfo({children}){
    const [user, setUser] = useState(null);

    return (
        <userContext.Provider value={{user, setUser}}>
            {children}
        </userContext.Provider>
    )
}

export default ContextInfo;
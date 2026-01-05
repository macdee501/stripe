import { account } from "@/lib/appwrite";
import { createContext, useContext, useEffect, useState } from "react";
import { Models } from "react-native-appwrite"


// Define the shape of the authentication context
type AuthContextType = {
    user: Models.User<Models.Preferences>| null;
    loading: boolean;
    login:(email:string, password:string,name:string) => Promise<void>;
    register:(email:string, password:string,name:string) => Promise<void>;
    logout:() => Promise<void>;
};

const AuthContext = createContext<AuthContextType|undefined>(undefined)

// AuthProvider component to wrap the application and provide authentication context
export const AuthProvider = ({children}:{children:React.ReactNode}) => {
    // State to hold the current user and loading status
    const [user,setUser] = useState<Models.User<Models.Preferences>|null>(null);
    const [loading,setLoading] = useState<boolean>(true);


    useEffect(()=>{

        // Check if a user is already logged in when the component mounts
        const checkUser = async ()=>{
            try{
                // Get the current user from Appwrite
                const currentUser = await account.get();
                setUser(currentUser);
            }
            catch
            {
                // No user is logged in
                setUser(null);
            }
            finally{
                // Update loading state
                setLoading(false);
            }
        }
        // Initial user check
        checkUser();
    },[]);

    // Function to handle user login
    const login = async (email:string, password:string) => {
        await account.createEmailPasswordSession({email,password});
        setUser(await account.get());

    }

    // Function to handle user registration
    const register = async (email: string, password: string, name: string) => { 
        await account.create({ userId: 'unique()', email, password, name, }); 
    };

    const logout = async () => {
        await account.deleteSession('current');
        setUser(null);
    }

    return(
        <AuthContext.Provider value={{user,login,register,logout,loading}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used within AuthProvider'); return ctx; };
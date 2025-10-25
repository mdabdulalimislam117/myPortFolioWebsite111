import { Navigate, useLocation } from "react-router"
import { useAuth } from "../hooks/useAuth"
import Loading from "../components/Loading"

const PublicRoute = ({ children }) => {
    const { currentUser, loading } = useAuth()
    const location = useLocation()

    if (loading) return <Loading />


    // If user exists and email is verified, redirect to home
    if (currentUser && currentUser.emailVerified || currentUser?.providerData[0]?.providerId === "github.com" ||
        currentUser?.providerData[0]?.providerId === "facebook.com" ||
        currentUser?.isAnonymous
    ) {
        return <Navigate to={"/"} state={{ from: location }} replace />
    }


    // If no user, allow access to public route
    return children
}

export default PublicRoute
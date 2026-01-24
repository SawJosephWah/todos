import { useEffect } from "react";
import { useAppSelector } from "../store/hooks";
import { useNavigate } from "react-router";

interface ProtectProps {
    children: React.ReactNode
}

const Protect = ({ children }: ProtectProps) => {
    const userInfo = useAppSelector((state) => state.auth.userInfo);
    const navigate = useNavigate();
    useEffect(() => {
        if (!userInfo) {
            navigate('/login')
        }
    }, [userInfo])
    return (
        <>
            {children}
        </>
    )
}

export default Protect
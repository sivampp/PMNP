import { useNavigate } from "react-router-dom";

export default function Home(){
    const navigate = useNavigate();

    const goToHome = () => {
        navigate('/');
    }

}
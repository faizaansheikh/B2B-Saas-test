import { useNavigate } from "react-router-dom";


function Dashboard() {
    const navigate = useNavigate();
    const handleCase = () => {
        navigate('/cases')
    }
    return (

        <div className="w-full h-screen flex justify-center items-center">
            
            <div onClick={handleCase} className="w-[300px] h-[300px] bg-gray-200 flex justify-center items-center text-xl rounded-xl hover:bg-gray-150 hover:scale-105 cursor-pointer">Cases</div>
        </div>

    )
}

export default Dashboard
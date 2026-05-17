import Breaking from "@/Component/Shared/Breaking";
import Header from "@/Component/Shared/Header";
import Navbar from "@/Component/Shared/Navbar";


const Mainlayout = ({children}) => {
    return (
        <div>
            <Header></Header>
            <Breaking></Breaking>
            <Navbar></Navbar>
            {children}
        </div>
    );
};

export default Mainlayout;
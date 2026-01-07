import { EmiOptimisationProvider } from "../context/EmiOptimisationContext";
import ContextHeader from "../components/ContextHeader";
import LoanInputForm from "../components/LoanInputForm";
import EmiResults from "../components/EmiResults";
import HeroSection from "../Components/HeroSection";
import HeaderInputForm from "./HeaderInputForm";


export default function EmiOptimisationPage() {
    return (
            <div className="">
                <HeroSection/>
                <HeaderInputForm/>
            </div>
    );
}

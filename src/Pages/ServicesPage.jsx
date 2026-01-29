
import Cta2 from "../Components/Cta/Cta2";
import Pricng2 from "../Components/Pricing/Pricng2";
import Services3 from "../Components/Services/Services3";
import Testimonial2 from "../Components/Testimonial/Testimonial2";
import WhyChoose4 from "../Components/WhyChoose/WhyChoose4";

const ServicesPage = () => {
    return (
        <div>
           
            <Services3></Services3>
            <WhyChoose4></WhyChoose4>
            <Pricng2 CoulmnClass="pricing-section section-padding"></Pricng2>
            <Cta2></Cta2>
            <Testimonial2></Testimonial2>
        </div>
    );
};

export default ServicesPage;
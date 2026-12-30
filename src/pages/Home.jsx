import './Home.css'
import { Helmet } from "react-helmet-async";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from '../components/Slider.jsx';
import Welcome from '../components/Welcome.jsx';
import WhyChooseUsSection from '../components/WhyChooseUs.jsx';
import FeedbackSection from '../components/StudentsFeedback.jsx';
import CoursesSection from '../components/CoursesSection.jsx';
import DoubtsSection from '../components/DoubtsSection.jsx';
import { Universities } from './UniversitiesRoute.jsx';
import AwardsWonSection from '../components/AwardsWonSection.jsx';

function Home() {
    return (
        <>
            <Helmet>
                <meta name="description" content="We Offering Best Service on Online and Distance Education" />
                <meta name="keywords" content="Distance Education, Offline, Traditional Course, Post Graduation,pg,Ug,Under Graduation" />
            </Helmet>
            <div className='relative w-full'>
                <div className='w-full'>
                    <main>
                        <Slider />
                        <Welcome />
                        <CoursesSection />
                        <Universities />
                        <AwardsWonSection />
                        <WhyChooseUsSection />
                        <FeedbackSection />
                        <DoubtsSection />
                    </main>
                </div>
            </div>
        </>
    );
}

export default Home;

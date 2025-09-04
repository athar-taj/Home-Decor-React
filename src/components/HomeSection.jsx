import {React, useEffect} from 'react';
import { Element } from "react-scroll";
import homeImage1 from '../assets/home1.jpg';
import homeImage2 from '../assets/home2.jpg';

import Navbar from './Navbar';
import ServiceSection from './ServiceSection';
import InfoSection from './InfoSection';
import Newsletter from './Newsletter';
import Footer from './Footer';
import ErrorBoundary from '../error/ErrorBoundary';

const cardStyle = { border: 'none' };
const img1ContainerStyle = { paddingLeft: '37%' };
const img1Style = { height: '300px', width: '400px' };
const img2ContainerStyle = { paddingLeft: '19%' };
const img2Style = { height: '300px', width: '450px' };

const HomeSection = () => {

    return (
        <>
            <ErrorBoundary><Navbar /></ErrorBoundary>
            <ErrorBoundary>
                <section className="home-section">
                    <div>
                        <div className="card mb-3" style={cardStyle}>
                            <div className="row g-0">
                                <div className="col-md-6">
                                    <h1 className="main-heading">Interior Design</h1>
                                    <p className="card-text justify-content-start pt-4">
                                        Step into a world where the art of Interior Design is meticulously crafted to bring together timeless elegance and cutting-edge modern Innovation, Allowing you to transform your living spaces into the epitome of luxury and sophistication.
                                    </p>
                                </div>
                                <div className="col-md-6">
                                    <div style={img1ContainerStyle}>
                                        <img src={homeImage1} alt="home1" style={img1Style} />
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-md-6">
                                    <button className="home-btn">Start Project</button>
                                    <ul className="no-def">
                                        <li>
                                            <h4>300+</h4>
                                            <label>Project Complete</label>
                                        </li>
                                        <li>
                                            <h4>600+</h4>
                                            <label>Satisfied Client</label>
                                        </li>
                                        <li>
                                            <h4>100+</h4>
                                            <label>Unique Design</label>
                                        </li>
                                    </ul>
                                </div>
                                <div className="col-md-6">
                                    <div style={img2ContainerStyle}>
                                        <img src={homeImage2} alt="home2" style={img2Style} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </ErrorBoundary>
            <ErrorBoundary>
                <Element name="services">
                    <ServiceSection />
                </Element>
            </ErrorBoundary>
            <ErrorBoundary>
                <InfoSection />
            </ErrorBoundary>
            <ErrorBoundary>
                <Newsletter />
            </ErrorBoundary>
            <ErrorBoundary>
                <Footer />
            </ErrorBoundary>
        </>
    );
}
export default HomeSection;
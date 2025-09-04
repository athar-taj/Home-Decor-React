import React from 'react';
import { links } from '../utils/links';
import line from '../assets/Line 1.png';
import lemp from '../assets/lemp.png';
import sofa from '../assets/sofa.png';
import plant from '../assets/plant.png';

const ServiceSection = () => {
    return (
        <section className="service-section">
            <h1 style={{ fontWeight: 600 }}>
                <img src={line} alt="" /> Our Service
            </h1>
            <div className="row">
                <div className="col-sm-4 mb-3 mb-sm-0">
                    <div className="card" style={{ border: 'none' }}>
                        <div className="card-body">
                            <h4 style={{ fontWeight: 600 }}>
                                <img
                                    src={lemp}
                                    height="50px"
                                    width="50px"
                                    style={{ marginRight: '10px' }}
                                    alt="Lighting"
                                /> Lighting Design
                            </h4>
                            <p
                                className="card-text"
                                style={{ paddingLeft: '70px', fontWeight: 500 }}
                            >
                                Achieve the perfect balance of ambient, task, and accent lighting for a functional atmosphere
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-sm-4">
                    <div className="card" style={{ border: 'none' }}>
                        <div className="card-body">
                            <h4 style={{ fontWeight: 600 }}>
                                <img
                                    src={sofa}
                                    height="50px"
                                    width="50px"
                                    style={{ marginRight: '10px' }}
                                    alt="Outdoor"
                                /> Outdoor Design
                            </h4>
                            <p
                                className="card-text"
                                style={{ paddingLeft: '70px', fontWeight: 500 }}
                            >
                                Celebrate the changing seasons with our seasonal outdoor decor services
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-sm-4">
                    <div className="card" style={{ border: 'none' }}>
                        <div className="card-body">
                            <h4 style={{ fontWeight: 600 }}>
                                <img
                                    src={plant}
                                    height="50px"
                                    width="50px"
                                    style={{ marginRight: '10px' }}
                                    alt="Interior"
                                /> Interior Design
                            </h4>
                            <p
                                className="card-text"
                                style={{ paddingLeft: '70px', fontWeight: 500 }}
                            >
                                From concept to completion, we oversee every detail to bring your vision to life efficiently
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;
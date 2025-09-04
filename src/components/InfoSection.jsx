import React from 'react';
import furniture from '../assets/furniture.jpg';
import home3 from '../assets/home3.png';
import home4 from '../assets/home4.jpg';
import arrow3 from '../assets/Arrow 3.png';
import arrow2 from '../assets/Arrow 2.png';
import shuttle from '../assets/shuttle.png';
import idea from '../assets/idea.png';
import check from '../assets/check-mark.png';
import profile2 from '../assets/profile2.jpg';
import profile3 from '../assets/profile3.jpg';

const cardStyle = { border: 'none' };
const imgStyle = { height: '500px', width: '100%', objectFit: 'cover', paddingRight: '50px' };
const cardTitleStyle1 = { fontSize: '45px', fontWeight: 600 };
const cardTitleStyle2 = { fontSize: '40px', fontWeight: 600 };
const cardTextStyle = { marginTop: '2rem' };
const accordionItemStyle = { boxShadow: '0px 2px #DADADA' };
const accordionItemStyle2 = { boxShadow: '0px 2px #DADADA', marginTop: '20px' };
const h4IconStyle = { fontWeight: 600 };
const iconImgStyle = { marginRight: '35px', height: '25px', width: '25px' };
const cardTextStepStyle = { paddingLeft: '70px', fontWeight: 500 };
const stepDivStyle1 = { marginTop: '40px' };
const stepDivStyle2 = { marginTop: '30px' };
const cardStyleZ = { border: 'none', zIndex: 0 };
const overDivStyle = {};
const subOverDivStyle = {};
const profileImgStyle = { marginRight: '10px' };
const reviewH4Style = { marginTop: '100px' };

const InfoSection = () => {
    return (
        <>
            {/* info Model */}
            <section className="info-section">
                <div className="card mb-3" style={cardStyle}>
                    <div className="row g-0">
                        <div className="col-md-6">
                            <img src={home3} className="img-fluid" style={imgStyle} alt="Home 3" />
                        </div>
                        <div className="col-md-6">
                            <div className="card-body">
                                <h1 className="card-title" style={cardTitleStyle1}>
                                    Designing Your Dream With Brilliance
                                </h1>
                                <p className="card-text mt-5" style={cardTextStyle}>
                                    Elevate your spaces with bespoke interior designs that reflect your unique style and aspirations, crafted with precision and brilliance for an unforgettable living experience
                                </p>
                                <div className="accordion accordion-flush mt-5">
                                    <div className="accordion-item" style={accordionItemStyle}>
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                                data-bs-target="#flush1" aria-expanded="false"
                                                aria-controls="flush-collapseOne">
                                                Living Room Interior Design
                                            </button>
                                        </h2>
                                    </div>
                                    <div id="flush1" className="accordion-collapse collapse"
                                        data-bs-parent="#accordionFlushExample">
                                        <div className="accordion-body">
                                            Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item's accordion body.
                                        </div>
                                    </div>
                                    <div className="accordion-item" style={accordionItemStyle2}>
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                                data-bs-target="#flush2" aria-expanded="false"
                                                aria-controls="flush-collapseTwo">
                                                Commercial Office Room Interior Design
                                            </button>
                                        </h2>
                                    </div>
                                </div>
                                <button className="home-btn mt-5">Learn More</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* info2 Model */}
            <section className="info-section">
                <div className="card mb-3" style={cardStyle}>
                    <div className="row g-0">
                        <div className="col-md-6">
                            <div className="card-body">
                                <h1 className="card-title" style={cardTitleStyle2}>
                                    Designing Your Dream in Three Simple Steps
                                </h1>
                                <div style={stepDivStyle1}>
                                    <h4 style={h4IconStyle}>
                                        <img src={shuttle} alt="" style={iconImgStyle} />
                                        Start Project
                                    </h4>
                                    <p className="card-text" style={cardTextStepStyle}>
                                        Embark on your design adventure by initiating your project. Share your vision and set the stage for a bespoke design experience
                                    </p>
                                </div>
                                <div style={stepDivStyle2}>
                                    <h4 style={h4IconStyle}>
                                        <img src={idea} alt="" style={iconImgStyle} />
                                        Craft
                                    </h4>
                                    <p className="card-text" style={cardTextStepStyle}>
                                        Collaborate closely to achieve design excellence refining your vision and crafting brilliance into every aspect of your space
                                    </p>
                                </div>
                                <div style={stepDivStyle2}>
                                    <h4 style={h4IconStyle}>
                                        <img src={check} alt="" style={iconImgStyle} />
                                        Execute
                                    </h4>
                                    <p className="card-text" style={cardTextStepStyle}>
                                        Witness your vision becoming a reality as we execute the design plan with precision. Celebrate the joy of your newly transformed space
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <img src={furniture} className="img-fluid" style={imgStyle} alt="Furniture" />
                        </div>
                    </div>
                </div> 
            </section>

            {/* info3 Model */}
            <section className="info-section">
                <div className="card mb-3" style={cardStyleZ}>
                    <div className="row g-0">
                        <div className="col-md-6">
                            <img src={home4} className="img-fluid" style={imgStyle} alt="Home 4" />
                            <button className="side-btn"><img src={arrow3} alt="" /></button>
                            <button className="side-btn"><img src={arrow2} alt="" /></button>
                        </div>
                        <div className="col-md-6">
                            <div className="card-body">
                                <h1 className="card-title" style={cardTitleStyle2}>
                                    Designing Your Dream With Brilliance
                                </h1>
                            </div>
                        </div>
                    </div>
                    <div className="over-div" style={overDivStyle}>
                        <div className="sub-over-div" style={subOverDivStyle}>
                            <h1>``</h1>
                            <p>
                                Working with your design team was an absolute pleasure. The attention to detail and creativity exceeded my expectations. Thank you for making my home beautiful!
                            </p>
                            <div style={reviewH4Style}>
                                <h4>
                                    <img src={profile3} className="profile" style={profileImgStyle} alt="James Bennett" /> James Bennett
                                </h4>
                            </div>
                        </div>
                        <div className="sub-over-div" style={subOverDivStyle}>
                            <h1>``</h1>
                            <p>
                                Working with your design team was an absolute pleasure. The attention to detail and creativity exceeded my expectations. Thank you for making my home beautiful!
                            </p>
                            <div style={reviewH4Style}>
                                <h4>
                                    <img src={profile2} className="profile" style={profileImgStyle} alt="Sopihe Carter" /> Sopihe Carter
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default InfoSection;
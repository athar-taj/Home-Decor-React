import React, { useState } from 'react';

const sectionStyle = { marginTop: '100px' };
const h4Style = { fontWeight: 600 };
const pStyle = { fontWeight: 500 };

const Newsletter = () => {
    return (
        <section className="newsletter" style={sectionStyle}>
            <h4 className="center" style={h4Style}>
                Subscribe to Our Newsletter for Design Insights
            </h4>
            <p className="text-center pt-5" style={pStyle}>
                Be the first to discover trends, inspirations, and special offers as we bring the world of design directly to your inbox
            </p>
            <div className="input-container">
                <form >
                    <input
                        type="email"
                        id="textInput"
                        placeholder="Enter Your Email Address"
                        required
                    />
                    <button id="emailBtn" type="submit">Send</button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
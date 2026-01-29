import { useEffect } from "react";
import { Link } from "react-router-dom";
import loadBackgroudImages from "../Common/loadBackgroudImages";

const Footer2 = () => {

    useEffect(() => {
        loadBackgroudImages();
    }, []);

    return (
        <div>
            {/* CTA SECTION (Images Removed) */}
            <section className="cta-section section-padding pb-0">
                <div className="container">
                    <div
                        className="cta-wrapper bg-cover text-center"
                        data-background="/assets/img/cta-bg.jpg"
                    >
                        <h2 className="wow fadeInUp" data-wow-delay=".3s">
                            Stay Connected With <br /> Cutting Edge IT
                        </h2>

                        <div className="main-button wow fadeInUp" data-wow-delay=".5s">
                            <Link to="/contact">
                                <span className="theme-btn">
                                    talk TO A SPECIALIST
                                </span>
                                <span className="arrow-btn">
                                    <i className="bi bi-arrow-right"></i>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER SECTION */}
            <section className="footer-section footer-bg fix">
                <div className="container">
                    <div className="footer-widgets-wrapper">
                        <div className="row">

                            {/* Logo & About */}
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <a href="/">
                                            <img src="/assets/img/logo/white-logo.svg" alt="logo" />
                                        </a>
                                    </div>
                                    <div className="footer-content">
                                        <p>
                                            Phasellus ultricies aliquam volutpat
                                            ullamcorper laoreet neque, a lacinia
                                            curabitur lacinia mollis
                                        </p>
                                        <div className="social-icon d-flex align-items-center">
                                            <a href="#"><i className="bi bi-facebook"></i></a>
                                            <a href="#"><i className="bi bi-twitter"></i></a>
                                            <a href="#"><i className="bi bi-youtube"></i></a>
                                            <a href="#"><i className="bi bi-linkedin"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="col-xl-3 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp" data-wow-delay=".4s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Quick Links</h3>
                                    </div>
                                    <ul className="list-area">
                                        <li><Link to="/about"><i className="bi bi-arrow-right"></i> Digtek About</Link></li>
                                        <li><Link to="/service"><i className="bi bi-arrow-right"></i> Our Services</Link></li>
                                        <li><Link to="/blog"><i className="bi bi-arrow-right"></i> Our Blogs</Link></li>
                                        <li><Link to="/faq"><i className="bi bi-arrow-right"></i> FAQ’S</Link></li>
                                        <li><Link to="/contact"><i className="bi bi-arrow-right"></i> Contact Us</Link></li>
                                    </ul>
                                </div>
                            </div>

                            {/* Recent Posts */}
                            <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Recent Posts</h3>
                                    </div>
                                    <div className="recent-post-area">
                                        <p className="text-white opacity-75">
                                            Blog posts coming soon.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Contact */}
                            <div className="col-xl-3 col-lg-4 col-md-6 ps-xl-5 wow fadeInUp" data-wow-delay=".8s">
                                <div className="single-footer-widget">
                                    <div className="widget-head">
                                        <h3>Contact Us</h3>
                                    </div>
                                    <div className="footer-content">
                                        <ul className="contact-info">
                                            <li>
                                                <i className="fa-regular fa-envelope"></i>
                                                <a href="mailto:info@example.com">info@example.com</a>
                                            </li>
                                            <li>
                                                <i className="fa-solid fa-phone-volume"></i>
                                                <a href="tel:2086660112">+208-666-0112</a>
                                            </li>
                                        </ul>
                                        <div className="footer-input">
                                            <input type="email" placeholder="Your email address" />
                                            <button className="newsletter-btn">
                                                <i className="bi bi-arrow-right"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-wrapper d-flex align-items-center justify-content-between">
                            <p>© All Copyright 2024 by Digtek</p>
                            <ul className="footer-menu">
                                <li><a href="#">Terms & Condition</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Footer2;

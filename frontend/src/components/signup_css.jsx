import React from "react";
import { ArrowRightCircleIcon } from "@heroicons/react/24/outline";
import bgImage from "../../public/bg-image.png";
import "./signup.css";

const signup = () => {
  return (
    <div
      className="app-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="card">
        {/* Left Section */}
        <div className="left-section">
          <img
            src="/image.png"
            alt="better market"
            className="logo-image"
          />
          <p className="left-text">
            Say hello to global food and beverage producers and suppliers, all in one place
          </p>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <form className="form">
            <h2 className="form-title">Let’s get started</h2>
            <p className="form-subtitle">with a few simple steps</p>

            <label className="form-label">Email</label>
            <input type="email" className="form-input" />

            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" />

            <label className="form-label">Password</label>
            <input type="password" className="form-input" />

            <button type="submit" className="submit-button">
              Sign up
            </button>

            <div className="bottom-text">
              <p>
                By signing up, you agree to our{" "}
                <a href="#" className="link">
                  Terms of Service
                </a>.
              </p>
              <p className="login-text">
                Already have an account?{" "}
                <a href="#" className="login-link">
                  Log in <ArrowRightCircleIcon className="login-icon" />
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default signup;

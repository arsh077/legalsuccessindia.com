
import React from 'react';
import styled from 'styled-components';

interface SwitchProps {
  checked: boolean;
  onChange: () => void;
}

const Switch: React.FC<SwitchProps> = ({ checked, onChange }) => {
  return (
    <StyledWrapper>
      <div className="switch">
        <input 
            className="switch-check" 
            id="theme-switch" 
            type="checkbox" 
            checked={checked}
            onChange={onChange}
        />
        <label className="switch-label" htmlFor="theme-switch">
          Check
          <span />
        </label>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .switch {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 30px;
    border: 2px solid rgba(58, 58, 58, 0.1);
    box-shadow: 0 0 6px rgba(0, 0, 0, 0.5) inset;
    height: 32px; /* Scaled down slightly for Navbar */
    position: relative;
    width: 80px; /* Scaled down */
    display: inline-block;
    user-select: none;
    transform: scale(0.8);
  }

  .switch-check {
    position: absolute;
    visibility: hidden;
    user-select: none;
  }

  .switch-label {
    cursor: pointer;
    display: block;
    height: 28px;
    text-indent: -9999px;
    width: 76px;
    user-select: none;
  }

  /* Sun / Light Mode Icon Position */
  .switch-label:before {
    background: #fff;
    background: -webkit-radial-gradient(45%, circle, rgb(255, 200, 58) 0%, rgb(255, 150, 50) 100%);
    border-radius: 50%;
    border: 1px solid #d97706;
    box-shadow: 0 2px 5px rgba(255, 67, 48, 0.6), 0 0 5px rgba(255, 159, 109, 0.5) inset;
    content: "";
    display: block;
    height: 12px;
    left: 8px;
    position: absolute;
    top: 8px;
    transition: all 0.2s;
    width: 12px;
    z-index: 12;
    user-select: none;
  }

  /* Moon / Dark Mode Icon Position */
  .switch-label:after {
    background: #fff;
    background: -moz-radial-gradient(45%, circle, rgba(60, 60, 60, 0.6) 0%, rgba(151, 151, 151, 0.6) 100%);
    border-radius: 50%;
    border: 1px solid #111;
    box-shadow: 0 2px 5px rgba(20, 20, 20, 0.5);
    content: "";
    display: block;
    height: 12px;
    right: 8px;
    position: absolute;
    top: 8px;
    transition: all 0.2s;
    width: 12px;
    z-index: 12;
    user-select: none;
  }

  .switch-label span {
    background: linear-gradient(#4f4f4f, #2b2b2b);
    border-radius: 30px;
    border: 1px solid #1a1a1a;
    box-shadow: 0 0 4px rgba(0, 0, 0, 0.5), 0 1px 1px rgba(255, 255, 255, 0.1) inset, 0 -2px 0 rgba(0, 0, 0, 0.2) inset;
    display: block;
    height: 26px;
    left: 2px;
    position: absolute;
    top: 1px;
    transition: all 0.2s linear;
    width: 36px;
    user-select: none;
    z-index: 15;
  }

  .switch-check:checked + .switch-label span {
    left: 38px;
  }

  /* When Dark Mode (Checked) */
  .switch-check:checked + .switch-label:after {
    background: -webkit-radial-gradient(45%, circle, #818cf8 0%, #4f46e5 100%);
    border: 1px solid #312e81;
    box-shadow: 0 0 10px #4f46e5;
  }
`;

export default Switch;

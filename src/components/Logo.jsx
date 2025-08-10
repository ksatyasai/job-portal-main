import React from "react";
import { Link } from "react-router-dom";
import logo from "../../public/logo-main.webp"
import styled from "styled-components";

const Logo = () => {
    return (
        <Wrapper>
            <Link to="/">
                <img src={logo} alt="Hunter logo" />
            </Link>
        </Wrapper>
    );
};

const Wrapper = styled.div`
    display: flex;
    align-items: center;
    max-height: 60px;
    max-width: 140px;

    a {
        display: flex;
        align-items: center;
    }

    img {
        height: 100%;
        width: auto;
        object-fit: contain;
    }

    @media screen and (max-width: 600px) {
        max-width: 100px;
        max-height: 50px;
    }
`;

export default Logo;

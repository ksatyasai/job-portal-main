/* eslint-disable react/prop-types */
import styled from "styled-components";
import Logo from "../Logo";
import avatar from "../../assets/media/avatar.jpg";
import { NavLink, useNavigate } from "react-router-dom";
import { useUserContext } from "../../context/UserContext";

const Navbar = ({ navbarRef }) => {
    const { user } = useUserContext();
    const navigate = useNavigate();
    const profilePhoto = user?.profile_photo;

    return (
        <Wrapper ref={navbarRef}>
            <div className="container">
                <div className="logo-container">
                    <Logo />
                </div>
                <div className="flex justify-end items-center gap-4">
                    {/* Show these only on desktop */}
                    {user?.ac_status && (
                        <NavLink className="nav-item hidden sm:block" to="/all-jobs">
                            Jobs
                        </NavLink>
                    )}
                    {user?.ac_status && (
                        <NavLink className="nav-item hidden sm:block" to="/dashboard">
                            Dashboard
                        </NavLink>
                    )}
                    {!user?.ac_status ? (
                        <NavLink className="nav-item" to="/login">
                            <span className="login-btn">
                                Login
                            </span>
                        </NavLink>
                    ) : (
                        // Show profile image on both mobile and desktop
                        <img
                            src={profilePhoto || avatar}
                            alt="profile"
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full cursor-pointer"
                            onClick={() => navigate("/dashboard")}
                        />
                    )}
                </div>
            </div>
        </Wrapper>
    );
};

const Wrapper = styled.div`
    width: 100%;
    display: flex;
    justify-content: center;
    box-shadow: 0 5px 5px var(--shadow-light);
    padding: 0.7rem 0;
    background-color: var(--color-white);
    overflow-x: hidden; /* prevents horizontal scroll */

    .container {
        width: 100%;
        max-width: 1200px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 16px; /* add safe padding */
        box-sizing: border-box;
        overflow-x: hidden;
    }

    .nav-item {
        font-size: 16px;
        font-weight: 500;
        text-transform: capitalize;
        margin-left: 20px;
        color: var(--color-black);
        white-space: nowrap;
    }

    .nav-item.active {
        color: var(--color-primary);
    }

    .logo-container {
        max-width: 120px;
        overflow: hidden;
    }

    .login-btn {
        background-color: #414BEA;
        color: white;
        padding: 8px 16px;
        border-radius: 6px;
        font-size: 15px;
        font-weight: 500;
        white-space: nowrap;
    }

    @media screen and (max-width: 600px) {
        padding: 0.5rem 0;

        .container {
            padding: 0 12px;
        }

        .logo-container {
            max-width: 100px;
        }

        .nav-item {
            margin-left: 10px;
            font-size: 14px;
        }

        .login-btn {
            padding: 5px 10px;
            font-size: 13px;
        }
    }
`;

export default Navbar;

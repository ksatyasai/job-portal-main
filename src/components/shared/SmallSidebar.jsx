import React, { useRef } from "react";
import styled from "styled-components";
import Logo from "../Logo";
import DashboardNavLinks from "./DashboardNavLinks";
import { useDashboardContext } from "../../Layout/DashboardLayout";

const SmallSidebar = () => {
    const { showSidebar, setShowSidebar } = useDashboardContext();
    const contentRef = useRef(null);

    const handleOverlayClick = (e) => {
        if (contentRef.current && !contentRef.current.contains(e.target)) {
            setShowSidebar(false);
        }
    };

    return (
        <Wrapper>
            <div
                className={showSidebar ? "sidebar-container show-sidebar" : "sidebar-container"}
                onClick={handleOverlayClick}
            >
                <div className="content" ref={contentRef}>
                    <header className="flex justify-center">
                        <Logo />
                    </header>
                    <DashboardNavLinks />
                </div>
            </div>
        </Wrapper>
    );
};

const Wrapper = styled.aside`
    @media (min-width: 992px) {
        display: none;
    }

    .sidebar-container {
        position: fixed;
        top: 0;
        left: 0;
        height: 100%;
        width: 0;
        background: rgba(0, 0, 0, 0.4);
        overflow-x: hidden;
        z-index: 99;
        transition: width 0.3s ease;
    }

    .show-sidebar {
        width: 100%;
    }

    .content {
        background: var(--color-white);
        height: 100%;
        width: 250px;
        padding: 2rem 1rem;
        position: absolute;
        left: 0;
        top: 0;
        transform: translateX(-100%);
        transition: transform 0.3s ease;
    }

    .show-sidebar .content {
        transform: translateX(0);
    }

    .nav-links {
        width: 100%;
        padding-top: 1.2rem;
        display: flex;
        flex-direction: column;
    }

    .nav-link {
        display: flex;
        align-items: center;
        color: var(--color-black);
        padding: 0.6rem 0.5rem;
        border-radius: 4px;
        margin: 0.1rem 0;
        text-transform: capitalize;
        transition: all 0.3s linear;
    }

    .nav-link:hover {
        color: var(--color-primary);
        background-color: rgba(0, 0, 0, 0.05);
        opacity: 0.9;
    }

    .icon {
        font-size: 1.5rem;
        margin-right: 1rem;
        display: grid;
        place-items: center;
    }

    .active {
        color: var(--color-primary);
        background-color: rgba(0, 0, 0, 0.05);
        opacity: 0.9;
    }
`;

export default SmallSidebar;

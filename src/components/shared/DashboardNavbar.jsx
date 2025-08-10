import styled from "styled-components";
import Logo from "../Logo";
import { useDashboardContext } from "../../Layout/DashboardLayout";

const DashboardNavbar = () => {
    const { showSidebar, setShowSidebar, handleLogout } = useDashboardContext();

    return (
        <Wrapper>
            <div className="nav-container">
                <div className="start">
                    <button
                        className="toggler"
                        onClick={() => setShowSidebar(!showSidebar)}
                    >
                        <ion-icon name="menu"></ion-icon>
                    </button>
                </div>
                <div className="center">
                    <Logo />
                </div>
                <div className="end">
                    <button className="logout" onClick={handleLogout}>
                        <ion-icon name="log-out-outline"></ion-icon> logout
                    </button>
                </div>
            </div>
        </Wrapper>
    );
};

const Wrapper = styled.nav`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.1);
    padding: 0.7rem 1rem;
    background-color: var(--color-white);
    z-index: 1;

    .nav-container {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .start .toggler {
        font-weight: 900;
        font-size: 24px;
        color: var(--color-primary);
        cursor: pointer;
        border-radius: 6px;
        border: 1px solid rgba(0, 0, 0, 0.14);
        padding: 4px 6px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .start .toggler:hover {
        background-color: var(--color-primary);
        color: var(--color-white);
    }

    .center {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .end .logout {
        display: flex;
        justify-content: center;
        align-items: center;
        font-weight: 600;
        font-size: 12px;
        text-transform: uppercase;
        color: var(--color-danger);
        letter-spacing: 0.5px;
        padding: 4px 8px;
        border-radius: 4px;
        transition: all 0.3s ease;
    }

    .end .logout:hover {
        background-color: rgba(255, 0, 0, 0.05);
    }

    @media (max-width: 600px) {
        padding: 0.5rem 0.8rem;

        .start .toggler {
            font-size: 20px;
            padding: 3px 5px;
        }

        .end .logout {
            font-size: 10px;
        }

        .center {
            max-width: 100px;
        }
    }

    @media (min-width: 992px) {
        position: sticky;
        top: 0;
    }
`;

export default DashboardNavbar;

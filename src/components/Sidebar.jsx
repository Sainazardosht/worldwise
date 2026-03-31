import AppNav from "../pages/AppNav"
import Logo from "./Logo"
import styles from "./Sidebar.module.css"
import { Outlet } from "react-router-dom"
function Sidebar() {
    return (
        <div className={styles.sidebar}>
            <Logo />
            <AppNav />
            <Outlet />
            <footer className={styles.footer}><p>&copy; Copyright {new Date().getFullYear()}</p></footer>
        </div>
    )
}

export default Sidebar

import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import styles from './sidebar.module.css';
export function Sidebar({ routes }) {
    return (_jsxs("div", { className: styles.container, children: [_jsx("h2", { className: styles.title, children: "Menu" }), _jsx("ul", { className: styles.nav, children: routes.map((route) => (_jsx("li", { className: styles.navItem, children: _jsx(Link, { to: route.path, className: styles.link, children: route.name }) }, route.path))) })] }));
}
export default Sidebar;

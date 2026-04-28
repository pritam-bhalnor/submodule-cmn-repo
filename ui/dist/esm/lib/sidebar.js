import { jsxs, jsx } from 'react/jsx-runtime';
import { Link } from 'react-router-dom';
import styles from './sidebar.module.css.js';

function Sidebar({ routes }) {
    return (jsxs("div", { className: styles.container, children: [jsx("h2", { className: styles.title, children: "Menu" }), jsx("ul", { className: styles.nav, children: routes.map((route) => (jsx("li", { className: styles.navItem, children: jsx(Link, { to: route.path, className: styles.link, children: route.name }) }, route.path))) })] }));
}

export { Sidebar };

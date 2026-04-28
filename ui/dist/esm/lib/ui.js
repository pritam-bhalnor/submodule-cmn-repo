import { jsx } from 'react/jsx-runtime';
import styles from './ui.module.css.js';

function FrameworkDemoUi() {
    return (jsx("div", { className: styles['container'], children: jsx("h1", { children: "Welcome to FrameworkDemoUi!" }) }));
}

export { FrameworkDemoUi };

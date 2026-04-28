import { jsx as _jsx } from "react/jsx-runtime";
import styles from './ui.module.css';
export function FrameworkDemoUi() {
    return (_jsx("div", { className: styles['container'], children: _jsx("h1", { children: "Welcome to FrameworkDemoUi!" }) }));
}
export default FrameworkDemoUi;

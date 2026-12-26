/**
 * 单选条：一排按钮里选一个，常用来切分类。
 * 选项写成原生 button 放在标签里，服务端直接渲染，不需要 JS 传数据。
 * 选中状态只存在 aria-pressed 上，不另存一份。
 */
(function () {
    // 不用 Shadow DOM：选项在外层文档里，::slotted 的优先级低于页面的 button 重置样式，会失效
    const style = document.createElement('style');
    style.textContent = `
mdui-chip-group {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    scrollbar-width: none;
}

mdui-chip-group[hidden] { display: none; }

mdui-chip-group > button {
    flex: none;
    height: 2.25rem;
    padding: 0 1rem;
    border: 0;
    border-radius: 0.75rem;
    font: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    color: rgb(var(--mdui-color-on-surface-variant));
    background: rgb(var(--mdui-color-surface-container));
    cursor: pointer;
    transition: background-color 0.2s;
}

mdui-chip-group > button:hover { background: rgb(var(--mdui-color-surface-container-highest)); }

mdui-chip-group > button:focus-visible {
    outline: 2px solid rgb(var(--mdui-color-primary));
    outline-offset: -2px;
}

mdui-chip-group > button:disabled { opacity: 0.38; cursor: not-allowed; }

mdui-chip-group[variant="segmented"] {
    gap: 0;
    width: fit-content;
    max-width: 100%;
    padding: 0.25rem;
    box-sizing: border-box;
    border-radius: 9999px;
    background: rgb(var(--mdui-color-surface-container));
}

mdui-chip-group[variant="segmented"] > button { border-radius: 9999px; }

mdui-chip-group > button[aria-pressed="true"] {
    color: rgb(var(--mdui-color-on-secondary-container));
    background: rgb(var(--mdui-color-secondary-container));
}
`;
    document.head.append(style);

    class ChipGroup extends HTMLElement {
        static formAssociated = true;

        constructor() {
            super();
            this.addEventListener('click', (e) => {
                const chip = e.target.closest('button');
                if (!chip || chip.getAttribute('aria-pressed') === 'true') return;
                this.value = chip.value;
                this.dispatchEvent(new Event('change', { bubbles: true }));
            });
        }

        connectedCallback() {
            this.setAttribute('role', 'group');
            // 服务端没标选中项时，按 value 属性选
            if (!this.querySelector('button[aria-pressed="true"]')) {
                this.value = this.getAttribute('value') || '';
            }
        }

        /** 所在表单 reset 时，回到初始选中的值 */
        formResetCallback() {
            this.value = this.getAttribute('value') || '';
        }

        get name() {
            return this.getAttribute('name') || '';
        }

        get value() {
            const chip = this.querySelector('button[aria-pressed="true"]');
            return chip ? chip.value : '';
        }

        /** 脚本赋值不触发 change，和原生表单控件一致 */
        set value(v) {
            this.querySelectorAll('button').forEach((chip) => {
                chip.setAttribute('aria-pressed', String(chip.value === String(v)));
            });
        }

        /** $.form.validate 会读每个控件的 validity */
        get validity() {
            return { valid: true };
        }
    }

    customElements.define('mdui-chip-group', ChipGroup);
})();

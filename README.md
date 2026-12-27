# ChipGroup 单选条

> jsMap key: `ChipGroup`

一排按钮里选一个，常用来切分类。两三个选项可以连成一条胶囊。

## 用法

选项写成原生 `button`，由模板直接渲染：

```html
<mdui-chip-group name="category" aria-label="分类">
    <button type="button" value="">全部</button>
    <button type="button" value="wallpaper">壁纸</button>
    <button type="button" value="lockscreen">锁屏</button>
</mdui-chip-group>
```

```javascript
window.pageLoadFiles = ['ChipGroup'];
window.pageOnLoad = function () {
    const group = $('mdui-chip-group')[0];

    group.addEventListener('change', function () {
        console.log(group.name, group.value);
    });

    return false;
};
```

`jsMap` 里的路径是 `/components/chipGroup/mduiChipGroup.js`，所以要装在 `static/components/chipGroup`：

```bash
git submodule add https://github.com/NovaPHPOrgUI/chipGroup src/app/static/components/chipGroup
```

## 属性

| 属性 | 说明 |
| --- | --- |
| `name` | 字段名，`$.form.val()` 取值和赋值时用 |
| `value` | 初始选中的值，默认空字符串 |
| `variant` | 不写是分开的方块；`segmented` 是连在一起的胶囊，适合两三个选项 |

- 读写 `element.value` 就是读写当前选中项。脚本赋值不触发 `change`。
- 赋一个不存在的值，结果是一个都不选，`value` 为空字符串。
- 表单重置时回到 `value` 属性的值。
- 单个选项禁用：给 `button` 加 `disabled`。
- 选项由脚本后插入时，插完再设一次 `element.value`。

## 事件

| 事件 | 说明 |
| --- | --- |
| `change` | 用户换了选项。点已选中的那个不触发 |

## 移动端

宽度小于 840px 时自动切换，不用另外写：

- 按钮从 36px 加高到 40px。
- 分开的方块不换行，横向滑动，选中项自动滑到中间。宽屏放不下时换行。
- 胶囊撑满一行（最宽 24rem），选项平分剩余宽度。

## 避免首屏跳动

组件脚本是按需加载的，加载完之前框架的 `base.scss` 会把标签藏起来，加载完下面的内容会往下跳。介意的话在页面样式里先占住高度：

```css
mdui-chip-group:not(:defined) { display: block !important; height: 2.25rem; visibility: hidden; }
mdui-chip-group[variant="segmented"]:not(:defined) { height: 2.75rem; }

@media (max-width: 839px) {
    mdui-chip-group:not(:defined) { height: 2.5rem; }
    mdui-chip-group[variant="segmented"]:not(:defined) { height: 3rem; }
}
```

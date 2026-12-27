# ChipGroup 单选条

> jsMap key: `ChipGroup`

一排按钮里选一个，常用来切分类。选项放不下时横向滚动。两三个选项连成一条胶囊的样式，用 [SegmentedGroup](https://github.com/NovaPHPOrgUI/segmentedGroup)。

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

- 读写 `element.value` 就是读写当前选中项。脚本赋值不触发 `change`。
- 赋一个不存在的值，结果是一个都不选，`value` 为空字符串。
- 表单重置时回到 `value` 属性的值。
- 单个选项禁用：给 `button` 加 `disabled`。
- 选项由脚本后插入时，插完再设一次 `element.value`。

## 事件

| 事件 | 说明 |
| --- | --- |
| `change` | 用户换了选项。点已选中的那个不触发 |

## 避免首屏闪一下

组件脚本是按需加载的，加载完之前按钮没有样式。介意的话在页面样式里加：

```css
mdui-chip-group:not(:defined) { display: block; height: 2.25rem; visibility: hidden; }
```

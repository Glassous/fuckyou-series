<template>
  <!-- 品牌图标：午夜蓝代码徽章 + python.svg 双色蛇形元素 -->
  <span class="brand-mark" aria-hidden="true">
    <img class="brand-mark__emblem" src="/python.svg" alt="" draggable="false" />
  </span>
</template>

<style scoped>
.brand-mark {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 26%;
  background:
    radial-gradient(120% 120% at 18% 12%, rgba(50, 126, 189, 0.5) 0%, rgba(50, 126, 189, 0.12) 55%, transparent 100%),
    radial-gradient(110% 110% at 88% 92%, rgba(255, 218, 75, 0.3) 0%, rgba(255, 218, 75, 0.08) 52%, transparent 100%),
    linear-gradient(145deg, #0b1526 0%, #122a4d 55%, #0c1a31 100%);
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.14),
    0 2px 6px rgba(8, 20, 40, 0.35);
  isolation: isolate;
}

.brand-mark::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 6.25%;
  background: linear-gradient(90deg, #327ebd, #ffda4b);
}

.brand-mark__emblem {
  display: block;
  width: 64%;
  height: 64%;
  user-select: none;
  filter: drop-shadow(0 1px 1.5px rgba(0, 8, 20, 0.45));
}
</style>

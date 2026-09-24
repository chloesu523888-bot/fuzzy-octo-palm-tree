# V2 资产来源

批准资产：从用户提供的 Desktop/CHLOE-SU-SCHOOL-V2/01_CHARACTERS 复制（ROOT / FLAME 从原 ZIP 解包），保存于 `public/v2/partners/{star,root,flame}/`。原文件字节不变，校验记录见 asset-hashes.json。网页通过 lib/v2/registry.ts 引用 egg / web-hero / lv2-web-hero，不重新生成角色。

页面参考原图保存在 docs/v2/references，只用作环境、空间与构图参考，不直接包含在产品界面中。

环境底图使用内置 image_gen（非 CLI）从相应参考图作对象移除，输出保存为：
- public/v2/scenes/clearing.png
- public/v2/scenes/home.png

没有向图像工具提供或生成任何替代 Partner。地图奖励使用 Home 环境底图的地图区域作为裁切显示。

## 最终生成提示

Clearing — reference: first-clearing-v2.png

Use case: precise-object-edit. Environment-only website asset. Remove ALL eggs, creatures, lettering, logos, banners, signs, buttons and navigation UI. Keep the beautiful continuous twilight forest clearing, distant lake and mountains, blue-violet open elevated stone platform CENTER, moss and roots LEFT, warm ember rocks RIGHT. Replace removed objects seamlessly with environment. Empty platforms for separate supplied PNG eggs. No characters or eggs at all. Keep depth warm lanterns and premium animated adventure storybook rendering. Wide landscape background only.

Home — reference: home-v2.png

Use case: precise-object-edit. Environment-only website asset. Remove ALL creatures including the main blue creature and cat, all navigation UI, cards, quest strip, ALL text, letters, signs, logos and buttons. Keep the cozy treehouse study observatory, warm natural golden light, scenic valley window, telescope, plants and blank books, desk with clear empty space center-left where a separate supplied PNG Partner will be placed. No living creatures at all. Seamlessly extend the underlying room where UI was removed. Wide landscape premium animated adventure storybook background only.

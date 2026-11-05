# 搜索收录维护

站点地址：https://qi-n-qigt.github.io/qinqi_personal_web/

## 更新网页

中英文内容和页面摘要集中在 `assets/js/main.js`。修改后，在仓库目录运行：

```powershell
node scripts/build-static.cjs
```

该步骤将英文内容预先写入四个 HTML 页面，同时保留中英文切换，避免原始网页只有空栏目。生成的 HTML 和 `sitemap.xml` 应随源文件一起提交。修改页面结构后也应重新生成并预览。

网站地图的日期位于生成脚本末尾，应在内容实际更新时修改；不要仅为催促抓取而刷新日期。无需安装额外依赖。

## Google Search Console

1. 使用自己管理的 Google 账号访问 https://search.google.com/search-console/ 。
2. 添加“网址前缀”资源：`https://qi-n-qigt.github.io/qinqi_personal_web/`。
3. 本次采用“HTML 文件”验证：Google 生成的 `googleb4f891570461a081.html` 已放在站点根目录。发布后可打开 `https://qi-n-qigt.github.io/qinqi_personal_web/googleb4f891570461a081.html` 检查，再回到 Search Console 点击验证。验证后继续保留该文件。
4. 验证后提交网站地图：`https://qi-n-qigt.github.io/qinqi_personal_web/sitemap.xml`。
5. 用“网址检查”测试首页与 `publications.html`，查看渲染内容，再请求编入索引。
6. 后续在“效果”报告观察 `Qi Qin Tsinghua`、`秦琦 清华` 等查询的展示与点击。收录、排名和更新速度由 Google 决定。

验证文件或标签必须由实际 Google 账号生成，不能填写示例或虚构值。若未来改用 HTML 标记，可放在 `index.html` 的 `<head>` 内、搜索信息生成区之外，生成脚本会保留它。站点本身上线不代表 Search Console 已验证或已提交索引请求。

## 学术资料入口

检查 Google Scholar、ResearchGate、LinkedIn 与 GitHub 个人资料中的主页地址。若有权限维护清华学院或课题组成员页，可在自己的姓名旁添加该站点链接。暂未确认的 ORCID 不应填写。所有入口尽量统一使用上面的站点地址。

## 范围

不添加引用数量、h-index、i10-index 或专利栏目；不加入暂缓公开的论文。中英文切换继续沿用同一个网址，本次没有创建独立的中文站点，因此没有声明不存在的语言版本链接。

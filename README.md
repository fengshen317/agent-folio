# 于晨阳 · 个人站点

于晨阳的个人主页，静态 HTML / CSS / JS。页面是深色 vCard：侧栏身份、关于、简历、作品、联系。界面为中文。

视觉和动效沿用 [vCard - Personal Portfolio](https://github.com/codewithsadee/vcard-personal-portfolio)（作者 [codewithsadee](https://github.com/codewithsadee)，MIT License）。原模板的示例人物、评价、客户 logo、博客和项目配图没有保留。本仓库附有同一份 MIT 许可证。

## 本地预览

在仓库根目录启动任意静态服务器，然后打开给出的地址。不需要安装依赖，也没有构建步骤。

```bash
python3 -m http.server 8741
```

浏览器访问 [http://127.0.0.1:8741](http://127.0.0.1:8741)。

## 部署到 GitHub Pages

把这个目录推到 GitHub 仓库后，在仓库的 Settings → Pages 里选择从分支发布，目录选根目录（`/`）。站点是纯静态文件，Pages 不需要构建命令。仓库里的 `.nojekyll` 用来关掉 Jekyll 处理。

## 换成真实头像

侧栏现在是文字头像「于」。在 `index.html` 里找到 `avatar-box`，按旁边的注释换成自己的照片即可，例如：

```html
<img src="./assets/images/avatar.jpg" alt="于晨阳" width="150">
```

## 内容范围

页面上的姓名、职位、教育、工作和三份项目名称都来自简历。简历里没有公开链接或截图的项目，用文字卡片展示，不使用库存界面图。

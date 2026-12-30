# blog

Kongber 的个人博客，使用 [Zola](https://www.getzola.org/) 生成静态页面。

## 安装

```sh
brew install zola
```

## 本地预览

```sh
zola serve
```

默认地址是 http://127.0.0.1:1111 。

## 私有文章

可以公开的文章放在 `content/writing/`。只想自己看的文章放在 `content/writing/private/`。

这个目录里的文章不会提交，也不会部署。本地 `zola serve` 时，它们会和普通文章一起出现在首页、分类和搜索里，并标上「私有」。

写法和其他文章一样，例如：

```toml
+++
title = "只在本地可见的笔记"
date = "2026-12-30"
path = "life/local-note"
[extra]
kinds = ["life"]
+++
```

## 构建

```sh
zola build
```

生成结果在 `public/`。

## 部署

```sh
./deploy.sh
```

也可以传入提交说明：

```sh
./deploy.sh "更新首页"
```

脚本会先检查并构建站点，提交当前改动，再推送到 `main`。推送后 GitHub Actions 会构建站点并发布到 `gh-pages` 分支。

仓库 Pages 设置保持：

- Source: Deploy from a branch
- Branch: `gh-pages`

线上地址：https://kongber.github.io/blog/

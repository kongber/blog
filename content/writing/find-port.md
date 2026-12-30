+++
title = "终端里查端口占用"
date = "2026-11-03"
path = "sys/find-port"
[extra]
kinds = ["sys"]
+++

这是一篇示例短笔记。

可以用 lsof 查某个端口被谁占用：

```sh
lsof -i :1111
```

如果只想看监听中的进程，可以再加上过滤。

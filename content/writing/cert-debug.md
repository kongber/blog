+++
title = "一次失败的证书排查"
date = "2026-08-14"
path = "security/cert-debug"
[extra]
kinds = ["security"]
+++

这是一篇示例短笔记。证书报错时，先核对三件事：证书链是否完整、域名是否匹配、系统时间是否正确。

```sh
openssl x509 -in cert.pem -noout -text
```

把输出里的有效期和 SAN 对一遍，通常就能缩小范围。

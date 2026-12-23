# Surge 模块仓库说明

更新：2026-12-23 15:13 台北

## script-path 统计口径
- 装机 44 模块：465 处 script-path（按出现次数计，不去重），全部指向 Servant9527/Surge 自有仓库（jsDelivr/raw 均算自有，jsDelivr 待改 raw）。
- 仓库全量 822 处 = 装机自有 465 + 未装自有 123 + 未装外部 234。480 为仓库 43 文件计数含旧 YouTube 等未装文件，与装机 465 差 15。
- BoxJs 模块未装机，其外部脚本属运行时外部依赖，不在装机 465 内。
- 运行时外部依赖：B站设置页 latest/bridge、BoxJs 外部脚本、外部图标、GeoIP 数据库、eval 远程代码、Map Local 远程数据。拼多多 chunk 已镜像自仓并记 sha256。

## 未装外部模块装前门槛
外部 script-path 模块装前逐个审脚本本体、MITM 范围、运行时外发地址，审 diff、记 hash、真机验，审完才装。不锁 commit 有单点风险。统计不含注释行；未装外部 234 处（239 为旧口径差 5 已更正）；43 文件为仓库计数、装机 44 模块含本地版。装机与未装外部名单装前逐个确认。未装外部模块 7 个：1.1.1.1、AppleWeatherEnhancer、BoxJs、Script-Hub、Sub-Store、WARP_Node_Query、blockAds。480 子集为 TW 43 文件计数口径，已废弃以 465/822 为准。

## 会员伪造标注
ultra+/B站合集含会员状态改写，与去广告条目隔离标注，用户 2026-12-23 知情确认保留。服务端不认、账号/条款风险自担，关闭方法：停用对应模块。

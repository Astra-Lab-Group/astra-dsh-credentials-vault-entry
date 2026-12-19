---
description: "组合条目：把本地凭据层放到一条保险库链背后。"
kind: "package-reference"
---

# astra-dsh-credentials-vault-entry

[English](README.md) | 中文

## 概述

组合条目：把本地凭据层放到一条保险库链背后，注册 `ctx.credentials`。

## 目录

- 模型体验
- 已知限制与延后工作

## 开发备注

在本仓库中开发：`pnpm run build` 完成构建，`pnpm run test` 运行测试套件。

## 模型体验

无，因为组合条目在 harness 开始服务之前就把各凭据层接线到一起。

#### KV Cache 效应

它注册 `ctx.credentials` 且对请求毫无贡献；消费它的提供方把机密值挡在模型上下文之外。

## 已知限制与延后工作

- **是组合而非机制** —— 它串起的本地层与 keepass 后端各自归自己的包所有。
- **配置携带存储路径** —— 口令经环境变量送达，绝不经配置文件。

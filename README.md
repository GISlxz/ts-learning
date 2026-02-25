# TypeScript Learning Project

这是一个用于学习和练习 TypeScript 语法的项目。

## 快速开始

1.  **安装依赖**:
    由于环境限制，请手动运行以下命令安装依赖：
    ```bash
    npm install
    ```

2.  **运行代码**:
    你可以使用 `npm start` 运行入口文件 `src/index.ts`。
    或者使用 `npx ts-node src/path/to/file.ts` 运行特定的练习文件。

3.  **编译代码**:
    运行 `npm run build` 将 TypeScript 代码编译为 JavaScript (输出到 `dist` 目录)。

## 学习提纲与目录结构

本项目按照由浅入深的顺序组织，每个目录下都有 `README.md` 说明学习目标和练习建议。

-   `src/01-basic-types`: **基础类型** (Basic Types) - 了解 TS 的基本数据类型。
-   `src/02-interfaces`: **接口** (Interfaces) - 定义对象的形状和契约。
-   `src/03-functions`: **函数** (Functions) - 函数类型、参数和重载。
-   `src/04-classes`: **类** (Classes) - 面向对象编程基础。
-   `src/05-generics`: **泛型** (Generics) - 创建可重用的组件。
-   `src/06-advanced-types`: **高级类型** (Advanced Types) - 联合、交叉、类型守卫等。
-   `src/07-modules`: **模块** (Modules) - 代码组织和导入导出。
-   `src/08-utility-types`: **工具类型** (Utility Types) - TS 内置的实用类型工具。

## 建议学习路径

1.  按照目录顺序，依次阅读每个目录下的 `README.md`。
2.  在每个目录下创建 `.ts` 文件进行练习 (例如 `practice.ts`)。
3.  尝试修改代码，观察编译器的提示和错误，理解类型系统的行为。

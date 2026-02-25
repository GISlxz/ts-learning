// 1. 布尔值 (Boolean)
// 最基本的数据类型就是简单的 true/false 值
let isDone: boolean = false;
// isDone = 123; // Error: 不能将类型“number”分配给类型“boolean”

// 2. 数字 (Number)
// 和 JavaScript 一样，TypeScript 里的所有数字都是浮点数或 BigInt。
// 支持十进制、十六进制、二进制和八进制字面量。
let decimal: number = 6;
let hex: number = 0xf00d;
let binary: number = 0b1010;
let octal: number = 0o744;
// let big: bigint = 100n; // 需要目标为 ES2020 或更高版本

// 3. 字符串 (String)
// 使用双引号（"）或单引号（'）表示字符串。
let color: string = "blue";
color = 'red';

// 模版字符串 (Template Strings)
// 还可以使用模版字符串，它可以定义多行文本和内嵌表达式。
// 这种字符串是被反引号包围（`），并且以 ${ expr } 这种形式嵌入表达式
let fullName: string = `Bob Bobbington`;
let age: number = 37;
let sentence: string = `Hello, my name is ${fullName}.

I'll be ${age + 1} years old next month.`;

console.log("=== Primitives Demo ===");
console.log("isDone:", isDone);
console.log("decimal:", decimal);
console.log("color:", color);
console.log("sentence:", sentence);

export {}; // 确保这是一个模块

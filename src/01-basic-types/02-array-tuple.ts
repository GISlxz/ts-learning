// 1. 数组 (Array)
// TypeScript 像 JavaScript 一样可以操作数组元素。有两种方式可以定义数组。

// 第一种，可以在元素类型后面接上 []，表示由此类型元素组成的一个数组：
let list: number[] = [1, 2, 3];
// list.push("4"); // Error: 不能将类型“string”分配给类型“number”

// 第二种方式是使用数组泛型，Array<元素类型>：
let list2: Array<number> = [1, 2, 3];

// 字符串数组
let fruits: string[] = ["apple", "banana", "orange"];

// 只读数组 (ReadonlyArray)
// 不可修改的数组，所有修改方法（push, pop 等）都被移除了
let readonlyList: ReadonlyArray<number> = [10, 20, 30];
// readonlyList.push(40); // Error: 类型“readonly number[]”上不存在属性“push”
// readonlyList[0] = 11; // Error: 类型“readonly number[]”中的索引签名仅允许读取

// 2. 元组 (Tuple)
// 元组类型允许表示一个已知元素数量和类型的数组，各元素的类型不必相同。
// 比如，你可以定义一对值分别为 string 和 number 类型的元组。

let x: [string, number];
x = ['hello', 10]; // OK
// x = [10, 'hello']; // Error: 不能将类型“number”分配给类型“string”，不能将类型“string”分配给类型“number”

// 访问已知索引的元素
console.log(x[0].substring(1)); // OK
// console.log(x[1].substring(1)); // Error: 类型“number”上不存在属性“substring”

// 当访问一个越界的元素，会使用联合类型替代 (注意：新版 TS 默认禁止访问越界元素，除非配置了相关选项或使用非元组类型)
// x[3] = 'world'; // Error: 不能将类型“"world"”分配给类型“undefined”

console.log("=== Array & Tuple Demo ===");
console.log("list:", list);
console.log("fruits:", fruits);
console.log("tuple x:", x);

export {}; // 确保这是一个模块

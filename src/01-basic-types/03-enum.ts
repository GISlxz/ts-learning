// 1. 枚举 (Enum)
// 使用枚举类型可以为一组数值赋予友好的名字。
// 枚举类型通常用于定义一些带名字的常量。
// 默认情况下，从 0 开始为元素编号。

// 数字枚举 (Numeric Enum)
enum Color {
  Red,
  Green,
  Blue
}

let c: Color = Color.Green;
console.log("Color.Green value:", c); // 1

// 手动赋值
enum Status {
  Success = 200,
  NotFound = 404,
  Error = 500
}

let statusCode: Status = Status.NotFound;
console.log("Status.NotFound value:", statusCode); // 404

// 2. 字符串枚举 (String Enum)
// 字符串枚举的概念很简单，在一个字符串枚举里，每个成员都必须用字符串字面量，或另外一个字符串枚举成员进行初始化。
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT"
}

let d: Direction = Direction.Up;
console.log("Direction.Up value:", d); // "UP"

// 3. 常量枚举 (Const Enum)
// 为了避免在生成代码时产生额外的代码（开销），可以使用 const 枚举。
// 常量枚举只能使用常量枚举表达式，并且它们在编译阶段会被删除。
const enum Size {
  Small = 1,
  Medium = 2,
  Large = 3
}

let size: Size = Size.Medium;
console.log("Size.Medium value:", size); // 2

// 4. 反向映射 (Reverse Mapping)
// 数字枚举成员还具有反向映射，从枚举值到枚举名字。
// 注意：字符串枚举成员没有反向映射。
enum Color2 {
  Red = 1,
  Green,
  Blue
}

let colorName: string = Color2[2];
console.log("Color2[2] name:", colorName); // "Green"

console.log("=== Enum Demo ===");
console.log("c:", c);
console.log("statusCode:", statusCode);
console.log("d:", d);
console.log("size:", size);

export {}; // 确保这是一个模块

// 1. Any (任意类型)
// 任何类型都可以赋值给 any，any 也可以赋值给任何类型。
// 它基本上关闭了类型检查。
let notSure: any = 4;
notSure = "maybe a string instead";
notSure = false; // okay, definitely a boolean
// 任何操作都是允许的
// notSure.ifItExists(); // okay, ifItExists might exist at runtime
// notSure.toFixed(); // okay, toFixed exists (but the compiler doesn't check)

// 2. Unknown (未知类型)
// 未知类型是 any 的安全对应物。
// 任何类型都可以赋值给 unknown，但 unknown 只能赋值给 unknown 或 any。
// 在使用 unknown 类型的变量之前，必须进行类型检查或断言。
let value: unknown;

value = true; // OK
value = 42; // OK
value = "Hello World"; // OK
// value.length; // Error: Object is of type 'unknown'.

if (typeof value === "string") {
    const length: number = value.length; // OK
    console.log("String length:", length);
}

// 3. Void (空类型)
// 某种程度上来说，void 类型像是与 any 类型相反，它表示没有任何类型。
// 当一个函数没有返回值时，你通常会见到其返回值类型是 void：
function warnUser(): void {
    console.log("This is my warning message");
}

// 声明一个 void 类型的变量没有什么大用，因为你只能为它赋予 undefined 和 null（只在 --strictNullChecks 未指定时）：
let unusable: void = undefined;

// 4. Null 和 Undefined
// TypeScript 里，undefined 和 null 两者各自有自己的类型分别叫做 undefined 和 null。
// 默认情况下 null 和 undefined 是所有类型的子类型。
// 就是说你可以把 null 和 undefined 赋值给 number 类型的变量。
// 然而，当你指定了 --strictNullChecks 标记（推荐），null 和 undefined 只能赋值给 void 和它们各自。
let u: undefined = undefined;
let n: null = null;

// 5. Never (永不存在的值的类型)
// never 类型表示的是那些永不存在的值的类型。
// 例如，never 类型是那些总是会抛出异常或根本就不会有返回值的函数表达式或箭头函数表达式的返回值类型；
// 变量也可能是 never 类型，当它们被永不为真的类型保护所约束时。
// never 类型是任何类型的子类型，也可以赋值给任何类型；
// 然而，没有类型是 never 的子类型或可以赋值给 never 类型（除了 never 本身之外）。
// 即使 any 也不可以赋值给 never。

// 返回never的函数必须存在无法达到的终点
function error(message: string): never {
    throw new Error(message);
}

// 推断的返回值类型为never
function fail() {
    return error("Something failed");
}

// 返回never的函数必须存在无法达到的终点
function infiniteLoop(): never {
    while (true) {
    }
}

// 6. Object (对象类型)
// object 表示非原始类型，也就是除 number，string，boolean，symbol，null 或 undefined 之外的类型。
// 使用 object 类型，就可以更好的表示像 Object.create 这样的 API。

declare function create(o: object | null): void;

// create({ prop: 0 }); // OK
// create(null); // OK

// create(42); // Error
// create("string"); // Error
// create(false); // Error
// create(undefined); // Error

console.log("=== Special Types Demo ===");
console.log("notSure:", notSure);
warnUser();
console.log("unusable:", unusable);
console.log("u:", u);
console.log("n:", n);
// error("Oops!"); // This will throw an error and stop execution

export {}; // 确保这是一个模块

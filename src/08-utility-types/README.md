# 工具类型 (Utility Types)

学习目标：
- `Partial<T>`: 将所有属性设为可选
- `Required<T>`: 将所有属性设为必选
- `Readonly<T>`: 将所有属性设为只读
- `Record<K, T>`: 创建一个对象类型，键为 K，值为 T
- `Pick<T, K>`: 从 T 中选择属性 K
- `Omit<T, K>`: 从 T 中移除属性 K
- `Exclude<T, U>`: 从 T 中排除 U
- `Extract<T, U>`: 从 T 中提取 U
- `NonNullable<T>`: 去除 null 和 undefined
- `Parameters<T>`: 获取函数参数类型
- `ReturnType<T>`: 获取函数返回值类型

练习：
1. 使用 `Partial` 创建一个配置对象类型，所有属性都是可选的。
2. 使用 `Pick` 从一个接口中选取特定属性。
3. 使用 `ReturnType` 获取函数的返回值类型。

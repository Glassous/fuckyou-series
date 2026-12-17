---
title: 文件操作
desc: open 模式表 · read / readline / readlines · write / writelines · seek / tell · with · 二进制与 pickle
order: 1
tags: [核心, 文件]
---

::: tip 考点
本章选择题占比高、题型固定：**open 模式含义**（`r/w/a/+` 组合、`rb/wb`）、**读取方法的区别**（`read` / `readline` / `readlines`）、**`seek(offset, whence)` 指针定位**、`with` 自动关闭。
编程题则常考“读文件统计行数/字符数/词频”或“把数据写入文件”，只要记住模式与换行细节即可。
:::

## 1. open() 与模式

`open(file, mode='r', encoding=None)` 返回文件对象。读写文本文件时建议显式写 `encoding='utf-8'`；**二进制模式不能指定 `encoding`**。

| 模式 | 可读 | 可写 | 文件不存在 | 文件已存在 | 写入位置 |
|---|---|---|---|---|---|
| `'r'` | ✓ | ✗ | **报 `FileNotFoundError`** | 保留原内容 | 开头 |
| `'r+'` | ✓ | ✓ | 报错 | 保留原内容（写会**覆盖**） | 开头 |
| `'w'` | ✗ | ✓ | 创建 | **清空原内容** | 开头 |
| `'w+'` | ✓ | ✓ | 创建 | **清空原内容** | 开头 |
| `'a'` | ✗ | ✓ | 创建 | 保留原内容，**末尾追加** | 末尾 |
| `'a+'` | ✓ | ✓ | 创建 | 保留原内容，末尾追加 | 末尾 |
| `'x'` | ✗ | ✓ | 创建 | **报错 `FileExistsError`** | 开头 |
| `'rb'` / `'wb'` / `'ab'` | 同文本模式 | 同文本模式 | 同文本模式 | 同文本模式 | 二进制，读写 `bytes` |
| `'rb+'` / `'wb+'` / `'ab+'` | 读写 | 读写 | 同文本模式 | 同文本模式 | 二进制读写 |

记忆方法：**主字符定读写**（`r` 只读、`w` 只写清空、`a` 追加、`x` 独占创建），**`+` 表示同时可读可写**，**`b` 表示二进制**（如 `rb` 二进制只读、`wb` 二进制只写）。

::: exam 往年题 2-4
Python 中文件打开模式 `'rb'` 表示（ ）。
A. 文本读取　B. 二进制读取　C. 文本写入　D. 二进制写入
**答案：B**。`r` = 读，`b` = 二进制（binary）。
:::

::: warning 易错
- `'w'` 打开已存在的文件会**立刻清空**，即使你后面一行都没写。
- `'a'` 只写不能读；`'a+'` 虽可读，但默认指针在**末尾**，直接 `read()` 得到空串，读之前要 `f.seek(0)`。
- `'r+'` 打开后指针在开头，此时写入会**覆盖**原位置内容而不是插入；且文件必须已存在。
- 二进制模式 `rb` 读出的是 `bytes`，要解码：`data.decode('utf-8')`；写入 `str` 前要编码：`s.encode('utf-8')`。
:::

## 2. 读文件：三种方法

| 方法 | 返回 | 说明 |
|---|---|---|
| `f.read([size])` | `str`（二进制模式为 `bytes`） | 一次读完；指定 `size` 读 `size` 个字符/字节，到末尾返回 `''` |
| `f.readline([size])` | `str` | 读**一行**，**保留行尾 `\n`**；到末尾返回 `''` |
| `f.readlines()` | `list[str]` | 读所有行，**每行含 `\n`** |
| `for line in f:` | 逐行迭代 | 最省内存的读法，**每行含 `\n`**，可用 `line.strip()` 去掉 |

::: exam 往年题 2-5
Python 中调用哪个函数可以读取文件内容（ ）？
A. `read()`　B. `readline()`　C. `readlines()`　D. 以上都可以
**答案：D**。三个方法都能读取内容，区别在于读取范围和返回类型。
:::

```python
# 假设 a.txt 内容为：
# hello
# world

with open('a.txt', encoding='utf-8') as f:
    print(f.read())          # 'hello\nworld\n'
with open('a.txt', encoding='utf-8') as f:
    print(f.readline())      # 'hello\n'（带换行）
with open('a.txt', encoding='utf-8') as f:
    print(f.readlines())     # ['hello\n', 'world\n']
```

::: warning `readlines` / `readline` 的换行符
`readlines()` 得到的每个元素**末尾带 `\n`**；直接遍历输出会多空行。常用处理：`[line.strip() for line in f]` 或循环里 `line.rstrip('\n')`。
:::

## 3. 写文件：write 与 writelines

| 方法 | 说明 |
|---|---|
| `f.write(s)` | 写入字符串（或二进制模式写 `bytes`），返回写入的字符数；**不会自动加换行** |
| `f.writelines(iterable)` | 把可迭代对象里的字符串**依次写入**，同样**不会自动加换行** |
| `f.flush()` | 把缓冲区内容立刻刷到磁盘 |
| `f.close()` | 关闭文件，释放资源并确保数据落盘 |

```python
with open('out.txt', 'w', encoding='utf-8') as f:
    f.write('第一行\n')
    f.writelines(['第二行\n', '第三行\n'])
    f.writelines(['a', 'b', 'c'])      # 文件中是 abc（没有换行）
# 离开 with 块自动 close
```

::: warning 易错
- `f.write(123)` 报 `TypeError`，必须写 `f.write(str(123))`。
- `f.writelines(['a', 'b'])` 不是“每行一个”，只是依次拼接写入；需要换行就自己加 `\n` 或用 `'\n'.join(lines)` 一次 `write`。
- 忘记 `close()` 或不写 `with`，文件可能没真正写盘，程序异常时也不会自动关闭。
:::

## 4. 指针定位：seek 与 tell

- `f.tell()`：返回当前指针位置（文本模式是字符位置，二进制是字节偏移）。
- `f.seek(offset, whence=0)`：移动指针。
  - `whence=0`：从**文件开头**偏移（默认），`offset >= 0`；
  - `whence=1`：从**当前位置**偏移，`offset` 可正可负（**二进制模式**使用）；
  - `whence=2`：从**文件末尾**偏移，`offset` 通常为负（**二进制模式**使用）。
- 文本模式只允许 `seek(0)` / `seek(位置)`，以及移动到末尾 `seek(0, 2)`；其他相对/尾部偏移会报 `io.UnsupportedOperation`。二进制模式 `rb` 可任意 `seek(offset, 1/2)`。

```python
with open('a.txt', 'rb') as f:
    print(f.read(2))       # 读前 2 字节
    print(f.tell())        # 2
    f.seek(0)              # 回到开头
    f.seek(-3, 2)          # 从末尾往前 3 字节
    print(f.read())        # 最后 3 个字节
```

## 5. with 语句

```python
with open('a.txt', 'r+', encoding='utf-8') as f:
    data = f.read()
    f.write('append')
```

- `with` 块结束时**自动调用 `close()`**，即使块内发生异常也会关闭。
- 一个 `with` 可以同时打开多个文件：`with open('in.txt') as fin, open('out.txt', 'w') as fout:`。
- 等价写法：`f = open(...)` → `try: ... finally: f.close()`；考试首选 `with`。

## 6. 文本模式与二进制模式

| | 文本模式 `'r'` | 二进制模式 `'rb'` |
|---|---|---|
| 读写类型 | `str` | `bytes` |
| `encoding` 参数 | 可用 | **不可用**（报 `ValueError`） |
| 换行处理 | 自动转换换行符 | 原样读写字节 |
| 常用场景 | 文本、CSV | 图片、音频、pickle、压缩文件 |

```python
with open('a.txt', 'wb') as f:
    f.write('你好'.encode('utf-8'))
with open('a.txt', 'rb') as f:
    print(f.read().decode('utf-8'))    # 你好
```

## 7. pickle 模块（二进制序列化）

把 Python 对象（列表、字典、元组等）直接存成二进制文件，或从文件恢复。注意：必须用**二进制模式** `wb` / `rb`。

```python
import pickle

data = {'name': '小明', 'scores': [90, 85, 92]}
with open('data.pkl', 'wb') as f:
    pickle.dump(data, f)          # 写入文件

with open('data.pkl', 'rb') as f:
    obj = pickle.load(f)          # 读出还原
print(obj)                        # {'name': '小明', 'scores': [90, 85, 92]}
```

- `pickle.dumps(obj)` → `bytes`；`pickle.loads(b)` → 对象（不落地）。
- `json` 只能存基本类型且是文本；`pickle` 能存几乎任意对象但仅限 Python 且不可读。

## 8. 常见程序题模板

### 8.1 统计文件行数、字符数（普通/非空）

```python
with open('a.txt', encoding='utf-8') as f:
    lines = f.readlines()
total = len(lines)
nonempty = sum(1 for line in lines if line.strip())
chars = sum(len(line.strip()) for line in lines)   # 去掉每行换行后的字符数
print(total, nonempty, chars)
```

### 8.2 读文件并按行处理（成绩/单词统计）

```python
from collections import Counter
with open('words.txt', encoding='utf-8') as f:
    cnt = Counter(word for line in f for word in line.split())
for word, n in cnt.most_common():
    print(word, n)
```

### 8.3 读入所有数字求和

```python
with open('nums.txt', encoding='utf-8') as f:
    nums = [float(x) for line in f for x in line.split()]
print(f'{sum(nums):.2f}')
```

### 8.4 复制文件（二进制模式最稳）

```python
with open('src.bin', 'rb') as fin, open('dst.bin', 'wb') as fout:
    while True:
        chunk = fin.read(1024)
        if not chunk:
            break
        fout.write(chunk)
```

### 8.5 追加日志

```python
with open('log.txt', 'a', encoding='utf-8') as f:
    f.write('2026-01-01 登录成功\n')   # 不会清空原内容
```

## 9. 自测

::: details 1. 文件 f.txt 已存在，内容为 `abc`。执行下面代码后，文件内容是什么？
```python
with open('f.txt', 'w') as f:
    pass
```
**空文件**。`'w'` 模式打开就会清空，即使没有写任何内容。
:::

::: details 2. `open('no.txt')` 与 `open('no.txt', 'a')` 在文件不存在时分别怎样？
`open('no.txt')` 等价于 `'r'`，文件不存在抛 `FileNotFoundError`；`open('no.txt', 'a')` 会**创建**新文件。
:::

::: details 3. `f.readlines()` 与 `list(f)` 有什么区别？
结果基本相同：都是把每行作为元素（保留 `\n`）组成列表；`list(f)` 遍历文件对象，效果等价于 `readlines()`。
:::

::: details 4. 如何只读取文件的前 5 个字符，再读接下来的 5 个？
```python
with open('a.txt', encoding='utf-8') as f:
    print(f.read(5))
    print(f.read(5))
```
`read(size)` 读完后指针停在已读位置，再次调用继续往后读。
:::

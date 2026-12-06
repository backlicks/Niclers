export const lessons = {
  "Python": [
    {
      "title": "Что такое Python",
      "explanation": "Python — язык программирования. Команды записывают в файл, а интерпретатор выполняет их.",
      "code": "print('Привет, мир!')",
      "question": "Какая команда выводит текст?",
      "answer": "print",
      "accepted": "print"
    },
    {
      "title": "Переменные",
      "explanation": "Переменная хранит значение под именем. Для создания переменной используют знак равенства.",
      "code": "name = 'Аня'\nprint(name)",
      "question": "Как называется имя, в котором хранится значение?",
      "answer": "переменная",
      "accepted": "variable"
    },
    {
      "title": "Числа",
      "explanation": "Python умеет работать с целыми и дробными числами. Числа можно складывать и умножать.",
      "code": "age = 12\nnext_year = age + 1",
      "question": "Какой оператор выполняет сложение?",
      "answer": "+",
      "accepted": "+"
    },
    {
      "title": "Строки",
      "explanation": "Строка — это текст в кавычках. Строки можно объединять оператором +.",
      "code": "first = 'Привет'\nsecond = 'мир'\nprint(first + ' ' + second)",
      "question": "Какой тип данных хранит текст?",
      "answer": "строка",
      "accepted": "str"
    },
    {
      "title": "Логические значения",
      "explanation": "Булев тип имеет только два значения: True и False. Он нужен для условий.",
      "code": "is_ready = True",
      "question": "Как записывается логическое «истина»?",
      "answer": "True",
      "accepted": "true"
    },
    {
      "title": "Сравнение",
      "explanation": "Операторы сравнения проверяют отношения между значениями и возвращают True или False.",
      "code": "print(5 > 3)",
      "question": "Какой оператор проверяет «больше»?",
      "answer": ">",
      "accepted": ">"
    },
    {
      "title": "Условия if",
      "explanation": "if выполняет блок кода, только когда условие истинно. После условия ставится двоеточие.",
      "code": "if age >= 12:\n    print('Можно')",
      "question": "Какое ключевое слово начинает условие?",
      "answer": "if",
      "accepted": "if"
    },
    {
      "title": "Ветвление else",
      "explanation": "else задаёт альтернативный блок, когда условие if ложно.",
      "code": "if score >= 50:\n    print('Сдал')\nelse:\n    print('Повтори')",
      "question": "Какое слово задаёт альтернативу?",
      "answer": "else",
      "accepted": "else"
    },
    {
      "title": "Несколько условий elif",
      "explanation": "elif позволяет проверить дополнительное условие, если предыдущее не подошло.",
      "code": "if n > 0:\n    print('Плюс')\nelif n < 0:\n    print('Минус')",
      "question": "Какое слово добавляет ещё одну проверку?",
      "answer": "elif",
      "accepted": "elif"
    },
    {
      "title": "Цикл for",
      "explanation": "for перебирает элементы последовательности. Часто его используют с range.",
      "code": "for i in range(3):\n    print(i)",
      "question": "Какой цикл перебирает последовательность?",
      "answer": "for",
      "accepted": "for"
    },
    {
      "title": "Функция range",
      "explanation": "range создаёт последовательность чисел. Верхняя граница не включается.",
      "code": "for i in range(1, 4):\n    print(i)",
      "question": "Как называется функция диапазона?",
      "answer": "range",
      "accepted": "range"
    },
    {
      "title": "Цикл while",
      "explanation": "while повторяет блок, пока условие истинно. Важно менять условие, чтобы цикл завершился.",
      "code": "count = 0\nwhile count < 3:\n    count += 1",
      "question": "Какой цикл работает пока условие истинно?",
      "answer": "while",
      "accepted": "while"
    },
    {
      "title": "Списки",
      "explanation": "Список хранит несколько элементов в одном порядке. Его создают квадратными скобками.",
      "code": "colors = ['красный', 'синий']",
      "question": "Какие скобки создают список?",
      "answer": "квадратные",
      "accepted": "[]"
    },
    {
      "title": "Индекс списка",
      "explanation": "Индекс — позиция элемента. В Python нумерация начинается с нуля.",
      "code": "colors = ['red', 'blue']\nprint(colors[0])",
      "question": "С какого числа начинается индекс?",
      "answer": "0",
      "accepted": "ноль"
    },
    {
      "title": "Добавление в список",
      "explanation": "Метод append добавляет элемент в конец списка.",
      "code": "tasks = []\ntasks.append('учиться')",
      "question": "Какой метод добавляет элемент в конец?",
      "answer": "append",
      "accepted": "append"
    },
    {
      "title": "Длина списка",
      "explanation": "Функция len возвращает количество элементов в списке или символов в строке.",
      "code": "print(len([4, 8, 2]))",
      "question": "Какая функция узнаёт длину?",
      "answer": "len",
      "accepted": "len"
    },
    {
      "title": "Словари",
      "explanation": "Словарь хранит пары ключ–значение. Ключ помогает найти нужное значение.",
      "code": "user = {'name': 'Миша'}\nprint(user['name'])",
      "question": "Как называется структура с парами ключ–значение?",
      "answer": "словарь",
      "accepted": "dict"
    },
    {
      "title": "Кортежи",
      "explanation": "Кортеж похож на список, но обычно не изменяется после создания. Его записывают в круглых скобках.",
      "code": "point = (3, 5)",
      "question": "Какие скобки часто используют для кортежа?",
      "answer": "круглые",
      "accepted": "()"
    },
    {
      "title": "Множества",
      "explanation": "Множество хранит уникальные элементы и удаляет повторы.",
      "code": "unique = {1, 1, 2}",
      "question": "Какую особенность имеют элементы множества?",
      "answer": "уникальные",
      "accepted": "unique"
    },
    {
      "title": "Функции",
      "explanation": "Функция — именованный блок кода, который можно вызывать повторно. Её объявляют через def.",
      "code": "def greet():\n    print('Привет!')",
      "question": "Какое слово объявляет функцию?",
      "answer": "def",
      "accepted": "def"
    },
    {
      "title": "Параметры функций",
      "explanation": "Параметры позволяют передавать функции данные при вызове.",
      "code": "def greet(name):\n    print('Привет,', name)",
      "question": "Как называется переменная внутри объявления функции для входных данных?",
      "answer": "параметр",
      "accepted": "parameter"
    },
    {
      "title": "Возврат значения",
      "explanation": "return завершает функцию и возвращает результат вызывающему коду.",
      "code": "def double(x):\n    return x * 2",
      "question": "Какое слово возвращает результат?",
      "answer": "return",
      "accepted": "return"
    },
    {
      "title": "Импорт модулей",
      "explanation": "Модуль — файл с готовым кодом. import подключает его возможности.",
      "code": "import random\nprint(random.randint(1, 6))",
      "question": "Какое слово подключает модуль?",
      "answer": "import",
      "accepted": "import"
    },
    {
      "title": "Обработка ошибок",
      "explanation": "try и except позволяют обработать ошибку и не завершить программу неожиданно.",
      "code": "try:\n    number = int('abc')\nexcept ValueError:\n    print('Нужно число')",
      "question": "Какое слово начинает обработку возможной ошибки?",
      "answer": "try",
      "accepted": "try"
    },
    {
      "title": "Работа с файлами",
      "explanation": "open открывает файл. Конструкция with помогает корректно закрыть его после работы.",
      "code": "with open('note.txt', 'w') as file:\n    file.write('Привет')",
      "question": "Какой режим открывает файл для записи?",
      "answer": "w",
      "accepted": "w"
    },
    {
      "title": "Срезы",
      "explanation": "Срез получает часть последовательности. Правая граница не включается.",
      "code": "letters = ['a', 'b', 'c']\nprint(letters[0:2])",
      "question": "Как называется получение части списка?",
      "answer": "срез",
      "accepted": "slice"
    },
    {
      "title": "Генераторы списков",
      "explanation": "Генератор списка создаёт новый список короткой записью с выражением и циклом.",
      "code": "squares = [n*n for n in range(4)]",
      "question": "Что создаёт выражение [n*n for n in range(4)]?",
      "answer": "список",
      "accepted": "list"
    },
    {
      "title": "Классы",
      "explanation": "Класс описывает общий шаблон объектов: их данные и поведение.",
      "code": "class Dog:\n    pass",
      "question": "Какое слово объявляет класс?",
      "answer": "class",
      "accepted": "class"
    },
    {
      "title": "Объекты и self",
      "explanation": "Объект — экземпляр класса. self внутри метода ссылается на текущий объект.",
      "code": "class Dog:\n    def bark(self):\n        print('Гав')",
      "question": "Как обычно называется ссылка на текущий объект?",
      "answer": "self",
      "accepted": "self"
    },
    {
      "title": "Мини-проект",
      "explanation": "Соедини переменные, функции и ввод/вывод в маленькую программу. Разбей задачу на понятные шаги.",
      "code": "name = input('Имя: ')\nprint('Привет, ' + name)",
      "question": "Какая функция получает ввод пользователя?",
      "answer": "input",
      "accepted": "input"
    }
  ],
  "JavaScript": [
    {
      "title": "Что такое JavaScript",
      "explanation": "JavaScript добавляет веб-страницам логику и интерактивность. Браузер умеет выполнять JavaScript-код.",
      "code": "console.log('Привет, мир!');",
      "question": "Какая команда выводит сообщение в консоль?",
      "answer": "console.log",
      "accepted": "console.log"
    },
    {
      "title": "Переменные let",
      "explanation": "let создаёт переменную, значение которой можно изменить позже.",
      "code": "let score = 0;\nscore = 10;",
      "question": "Какое ключевое слово создаёт изменяемую переменную?",
      "answer": "let",
      "accepted": "let"
    },
    {
      "title": "Константы const",
      "explanation": "const объявляет переменную, которую нельзя переназначить.",
      "code": "const appName = 'Niclers';",
      "question": "Какое слово объявляет константу?",
      "answer": "const",
      "accepted": "const"
    },
    {
      "title": "Типы данных",
      "explanation": "JavaScript использует строки, числа, логические значения и другие типы.",
      "code": "const active = true;",
      "question": "Какое значение означает логическую истину?",
      "answer": "true",
      "accepted": "true"
    },
    {
      "title": "Строки",
      "explanation": "Строки содержат текст. Их можно соединять с помощью шаблонных строк.",
      "code": "const name = 'Лена';\nconsole.log(`Привет, ${name}`);",
      "question": "Какими символами ограничивают шаблонную строку?",
      "answer": "обратные кавычки",
      "accepted": "`"
    },
    {
      "title": "Арифметика",
      "explanation": "Операторы +, -, * и / выполняют арифметические действия.",
      "code": "const total = 8 + 4;",
      "question": "Какой оператор выполняет умножение?",
      "answer": "*",
      "accepted": "*"
    },
    {
      "title": "Сравнение",
      "explanation": "Оператор === сравнивает значения без автоматического приведения типов.",
      "code": "console.log(5 === '5');",
      "question": "Какой оператор проверяет строгое равенство?",
      "answer": "===",
      "accepted": "==="
    },
    {
      "title": "Условие if",
      "explanation": "if запускает блок, когда условие истинно.",
      "code": "if (score >= 10) {\n  console.log('Уровень открыт');\n}",
      "question": "Какое слово начинает условие?",
      "answer": "if",
      "accepted": "if"
    },
    {
      "title": "Ветка else",
      "explanation": "else выполняется, если условие if не выполнилось.",
      "code": "if (ready) {} else { console.log('Ждём'); }",
      "question": "Как называется альтернативная ветка?",
      "answer": "else",
      "accepted": "else"
    },
    {
      "title": "Логические операторы",
      "explanation": "&& означает И, || означает ИЛИ, ! меняет логическое значение на противоположное.",
      "code": "if (online && ready) { start(); }",
      "question": "Какой оператор означает логическое И?",
      "answer": "&&",
      "accepted": "&&"
    },
    {
      "title": "Функции",
      "explanation": "Функция объединяет действия, которые можно вызывать по имени.",
      "code": "function greet() {\n  console.log('Привет!');\n}",
      "question": "Какое ключевое слово объявляет такую функцию?",
      "answer": "function",
      "accepted": "function"
    },
    {
      "title": "Параметры",
      "explanation": "Параметры принимают данные при вызове функции.",
      "code": "function greet(name) {\n  console.log(name);\n}",
      "question": "Как называется входное имя name в объявлении функции?",
      "answer": "параметр",
      "accepted": "parameter"
    },
    {
      "title": "return",
      "explanation": "return возвращает значение из функции и завершает её выполнение.",
      "code": "function sum(a, b) {\n  return a + b;\n}",
      "question": "Какое слово возвращает результат?",
      "answer": "return",
      "accepted": "return"
    },
    {
      "title": "Стрелочные функции",
      "explanation": "Стрелочная функция — короткая форма записи функции с символами =>.",
      "code": "const double = n => n * 2;",
      "question": "Какие символы обозначают стрелочную функцию?",
      "answer": "=>",
      "accepted": "=>"
    },
    {
      "title": "Массивы",
      "explanation": "Массив хранит упорядоченный набор значений.",
      "code": "const colors = ['красный', 'синий'];",
      "question": "Какие скобки создают массив?",
      "answer": "квадратные",
      "accepted": "[]"
    },
    {
      "title": "Индексы массива",
      "explanation": "Индекс элемента массива начинается с нуля.",
      "code": "const first = colors[0];",
      "question": "Какой индекс у первого элемента?",
      "answer": "0",
      "accepted": "0"
    },
    {
      "title": "Метод push",
      "explanation": "push добавляет один или несколько элементов в конец массива.",
      "code": "colors.push('зелёный');",
      "question": "Какой метод добавляет элемент в конец массива?",
      "answer": "push",
      "accepted": "push"
    },
    {
      "title": "Метод map",
      "explanation": "map создаёт новый массив, преобразуя каждый элемент исходного массива.",
      "code": "const doubled = [1,2,3].map(n => n * 2);",
      "question": "Какой метод создаёт преобразованный массив?",
      "answer": "map",
      "accepted": "map"
    },
    {
      "title": "Метод filter",
      "explanation": "filter создаёт массив только из элементов, прошедших проверку.",
      "code": "const adults = ages.filter(age => age >= 18);",
      "question": "Какой метод отбирает элементы по условию?",
      "answer": "filter",
      "accepted": "filter"
    },
    {
      "title": "Цикл for",
      "explanation": "Цикл for повторяет блок кода заданное количество раз или пока условие истинно.",
      "code": "for (let i = 0; i < 3; i++) console.log(i);",
      "question": "Какое ключевое слово начинает цикл?",
      "answer": "for",
      "accepted": "for"
    },
    {
      "title": "Цикл for...of",
      "explanation": "for...of перебирает значения итерируемого объекта, например массива.",
      "code": "for (const color of colors) console.log(color);",
      "question": "Какой цикл удобно перебирает значения массива?",
      "answer": "for...of",
      "accepted": "for...of"
    },
    {
      "title": "Объекты",
      "explanation": "Объект хранит свойства в виде пар ключ–значение.",
      "code": "const user = { name: 'Ира', age: 12 };",
      "question": "Как называется структура с именованными свойствами?",
      "answer": "объект",
      "accepted": "object"
    },
    {
      "title": "Доступ к свойству",
      "explanation": "К свойству объекта можно обратиться через точку или квадратные скобки.",
      "code": "console.log(user.name);",
      "question": "Какой символ используется в записи user.name?",
      "answer": "точка",
      "accepted": "."
    },
    {
      "title": "DOM",
      "explanation": "DOM — объектное представление HTML-документа, с которым JavaScript может работать.",
      "code": "document.querySelector('h1');",
      "question": "Как называется объект документа в браузере?",
      "answer": "document",
      "accepted": "document"
    },
    {
      "title": "События",
      "explanation": "События сообщают о действиях пользователя. addEventListener назначает обработчик.",
      "code": "button.addEventListener('click', handleClick);",
      "question": "Какой метод назначает обработчик события?",
      "answer": "addEventListener",
      "accepted": "addEventListener"
    },
    {
      "title": "Классы CSS из JS",
      "explanation": "classList позволяет добавлять и удалять CSS-классы у элемента.",
      "code": "card.classList.add('active');",
      "question": "Какое свойство управляет списком CSS-классов?",
      "answer": "classList",
      "accepted": "classList"
    },
    {
      "title": "JSON",
      "explanation": "JSON — текстовый формат обмена данными. stringify превращает объект в JSON-строку.",
      "code": "const text = JSON.stringify({ ok: true });",
      "question": "Какой метод превращает объект в JSON-строку?",
      "answer": "stringify",
      "accepted": "stringify"
    },
    {
      "title": "Промисы",
      "explanation": "Promise представляет результат асинхронной операции, который может появиться позже.",
      "code": "fetch('/data').then(response => response.json());",
      "question": "Как называется объект результата асинхронной операции?",
      "answer": "Promise",
      "accepted": "promise"
    },
    {
      "title": "async и await",
      "explanation": "async объявляет асинхронную функцию, а await ждёт завершения промиса внутри неё.",
      "code": "async function load() {\n  const response = await fetch('/data');\n}",
      "question": "Какое слово ожидает результат промиса?",
      "answer": "await",
      "accepted": "await"
    },
    {
      "title": "Мини-проект",
      "explanation": "Собери интерактивное действие: найди кнопку, подпишись на click и измени текст элемента.",
      "code": "button.addEventListener('click', () => {\n  title.textContent = 'Готово!';\n});",
      "question": "Какое событие возникает при нажатии?",
      "answer": "click",
      "accepted": "click"
    }
  ],
  "HTML & CSS": [
    {
      "title": "Структура HTML",
      "explanation": "HTML задаёт структуру страницы с помощью элементов и тегов. Документ начинается с объявления doctype.",
      "code": "<!doctype html>\n<html lang='ru'>\n</html>",
      "question": "Какой тег является корневым элементом страницы?",
      "answer": "html",
      "accepted": "html"
    },
    {
      "title": "Заголовок h1",
      "explanation": "Тег h1 обозначает главный заголовок страницы. Обычно на странице есть один главный h1.",
      "code": "<h1>Мой сайт</h1>",
      "question": "Какой тег задаёт главный заголовок?",
      "answer": "h1",
      "accepted": "h1"
    },
    {
      "title": "Абзац p",
      "explanation": "Тег p создаёт абзац текста. Браузер отделяет его от соседних блоков.",
      "code": "<p>Привет! Это абзац.</p>",
      "question": "Какой тег создаёт абзац?",
      "answer": "p",
      "accepted": "p"
    },
    {
      "title": "Ссылки",
      "explanation": "Тег a создаёт ссылку. Атрибут href задаёт адрес перехода.",
      "code": "<a href='https://example.com'>Открыть</a>",
      "question": "Какой атрибут задаёт адрес ссылки?",
      "answer": "href",
      "accepted": "href"
    },
    {
      "title": "Изображения",
      "explanation": "Тег img вставляет изображение. Атрибут src указывает файл, а alt — описание.",
      "code": "<img src='cat.png' alt='Кот'>",
      "question": "Какой атрибут содержит путь к картинке?",
      "answer": "src",
      "accepted": "src"
    },
    {
      "title": "Списки ul",
      "explanation": "ul создаёт маркированный список, а каждый пункт обычно помещают в li.",
      "code": "<ul><li>Первый</li></ul>",
      "question": "Какой тег создаёт маркированный список?",
      "answer": "ul",
      "accepted": "ul"
    },
    {
      "title": "Нумерованные списки",
      "explanation": "ol создаёт упорядоченный список с нумерацией.",
      "code": "<ol><li>Шаг один</li></ol>",
      "question": "Какой тег создаёт нумерованный список?",
      "answer": "ol",
      "accepted": "ol"
    },
    {
      "title": "Кнопки",
      "explanation": "button создаёт интерактивную кнопку, на которую можно назначить действие.",
      "code": "<button>Нажми меня</button>",
      "question": "Какой тег создаёт кнопку?",
      "answer": "button",
      "accepted": "button"
    },
    {
      "title": "Формы",
      "explanation": "form объединяет поля для отправки пользовательских данных.",
      "code": "<form><input type='text'></form>",
      "question": "Какой тег объединяет поля формы?",
      "answer": "form",
      "accepted": "form"
    },
    {
      "title": "Поле ввода",
      "explanation": "input создаёт поле ввода. Атрибут type определяет вид поля.",
      "code": "<input type='text' placeholder='Имя'>",
      "question": "Какой тег создаёт поле ввода?",
      "answer": "input",
      "accepted": "input"
    },
    {
      "title": "Атрибут class",
      "explanation": "class присваивает элементу имя класса, по которому его можно стилизовать CSS.",
      "code": "<p class='note'>Важно</p>",
      "question": "Какой атрибут задаёт CSS-класс?",
      "answer": "class",
      "accepted": "class"
    },
    {
      "title": "Атрибут id",
      "explanation": "id задаёт элементу уникальный идентификатор в документе.",
      "code": "<section id='about'>О нас</section>",
      "question": "Какой атрибут задаёт уникальный идентификатор?",
      "answer": "id",
      "accepted": "id"
    },
    {
      "title": "Подключение CSS",
      "explanation": "Тег link в head подключает внешний файл стилей.",
      "code": "<link rel='stylesheet' href='style.css'>",
      "question": "Какой тег подключает внешний CSS-файл?",
      "answer": "link",
      "accepted": "link"
    },
    {
      "title": "CSS-селекторы",
      "explanation": "Селектор выбирает элементы, к которым применяются правила стилей.",
      "code": "p { color: blue; }",
      "question": "Какой селектор выбирает все абзацы?",
      "answer": "p",
      "accepted": "p"
    },
    {
      "title": "Цвет текста",
      "explanation": "Свойство color задаёт цвет текста элемента.",
      "code": "h1 { color: navy; }",
      "question": "Какое CSS-свойство меняет цвет текста?",
      "answer": "color",
      "accepted": "color"
    },
    {
      "title": "Фон",
      "explanation": "Свойство background-color задаёт цвет фона элемента.",
      "code": "body { background-color: black; }",
      "question": "Какое свойство задаёт цвет фона?",
      "answer": "background-color",
      "accepted": "background-color"
    },
    {
      "title": "Размер текста",
      "explanation": "font-size управляет размером символов текста.",
      "code": "p { font-size: 18px; }",
      "question": "Какое свойство задаёт размер шрифта?",
      "answer": "font-size",
      "accepted": "font-size"
    },
    {
      "title": "Отступы внутри",
      "explanation": "padding задаёт внутреннее пространство между содержимым и границей элемента.",
      "code": ".card { padding: 16px; }",
      "question": "Какое свойство задаёт внутренний отступ?",
      "answer": "padding",
      "accepted": "padding"
    },
    {
      "title": "Отступы снаружи",
      "explanation": "margin задаёт внешнее пространство вокруг элемента.",
      "code": ".card { margin: 12px; }",
      "question": "Какое свойство задаёт внешний отступ?",
      "answer": "margin",
      "accepted": "margin"
    },
    {
      "title": "Границы",
      "explanation": "border задаёт границу элемента: толщину, стиль и цвет.",
      "code": ".card { border: 1px solid gray; }",
      "question": "Какое свойство создаёт границу?",
      "answer": "border",
      "accepted": "border"
    },
    {
      "title": "Скругление",
      "explanation": "border-radius скругляет углы блока или кнопки.",
      "code": "button { border-radius: 12px; }",
      "question": "Какое свойство скругляет углы?",
      "answer": "border-radius",
      "accepted": "border-radius"
    },
    {
      "title": "Flexbox",
      "explanation": "display:flex включает flex-разметку для удобного размещения элементов в строке или колонке.",
      "code": ".row { display: flex; }",
      "question": "Какое значение display включает Flexbox?",
      "answer": "flex",
      "accepted": "flex"
    },
    {
      "title": "Выравнивание",
      "explanation": "justify-content распределяет элементы вдоль главной оси flex-контейнера.",
      "code": ".row { display: flex; justify-content: center; }",
      "question": "Какое свойство распределяет элементы по главной оси?",
      "answer": "justify-content",
      "accepted": "justify-content"
    },
    {
      "title": "CSS Grid",
      "explanation": "display:grid включает сеточную раскладку с колонками и строками.",
      "code": ".grid { display: grid; }",
      "question": "Какое значение display включает Grid?",
      "answer": "grid",
      "accepted": "grid"
    },
    {
      "title": "Ширина",
      "explanation": "width задаёт ширину элемента. Можно использовать px, %, rem и другие единицы.",
      "code": ".box { width: 200px; }",
      "question": "Какое свойство задаёт ширину?",
      "answer": "width",
      "accepted": "width"
    },
    {
      "title": "Адаптивность",
      "explanation": "Медиазапрос @media применяет стили при определённых размерах экрана или условиях.",
      "code": "@media (max-width: 600px) {\n  .grid { grid-template-columns: 1fr; }\n}",
      "question": "Какое правило создаёт медиазапрос?",
      "answer": "@media",
      "accepted": "@media"
    },
    {
      "title": "Псевдокласс hover",
      "explanation": ":hover выбирает элемент, когда указатель находится над ним.",
      "code": "button:hover { opacity: .8; }",
      "question": "Какой псевдокласс реагирует на наведение?",
      "answer": "hover",
      "accepted": ":hover"
    },
    {
      "title": "Переходы",
      "explanation": "transition делает изменение CSS-свойств плавным во времени.",
      "code": "button { transition: .2s; }",
      "question": "Какое свойство задаёт плавный переход?",
      "answer": "transition",
      "accepted": "transition"
    },
    {
      "title": "Семантические теги",
      "explanation": "header, main, nav и footer описывают смысловые части страницы и помогают структуре.",
      "code": "<main><article>Текст</article></main>",
      "question": "Какой тег обозначает основное содержимое страницы?",
      "answer": "main",
      "accepted": "main"
    },
    {
      "title": "Мини-проект страницы",
      "explanation": "Собери карточку профиля из заголовка, абзаца, изображения и кнопки, затем оформи её CSS.",
      "code": "<article class='card'>\n  <h1>Алекс</h1>\n  <p>Начинающий разработчик</p>\n</article>",
      "question": "Какой тег подходит для самостоятельной карточки-контента?",
      "answer": "article",
      "accepted": "article"
    }
  ],
  "Kotlin": [
    {
      "title": "Что такое Kotlin",
      "explanation": "Kotlin — современный язык программирования, который часто используют для Android-приложений.",
      "code": "fun main() {\n    println(\"Привет, мир!\")\n}",
      "question": "Как называется функция, с которой начинается простая программа Kotlin?",
      "answer": "main",
      "accepted": "main"
    },
    {
      "title": "Переменные val",
      "explanation": "val создаёт неизменяемую ссылку: повторно присвоить ей другое значение нельзя.",
      "code": "val name = \"Маша\"",
      "question": "Какое слово объявляет неизменяемую переменную?",
      "answer": "val",
      "accepted": "val"
    },
    {
      "title": "Переменные var",
      "explanation": "var создаёт переменную, значение которой можно менять.",
      "code": "var score = 0\nscore = 10",
      "question": "Какое слово объявляет изменяемую переменную?",
      "answer": "var",
      "accepted": "var"
    },
    {
      "title": "Тип Int",
      "explanation": "Int хранит целые числа без дробной части.",
      "code": "val age: Int = 12",
      "question": "Как называется тип целого числа?",
      "answer": "Int",
      "accepted": "int"
    },
    {
      "title": "Тип Double",
      "explanation": "Double хранит числа с дробной частью и большей точностью, чем Float.",
      "code": "val price: Double = 12.5",
      "question": "Как называется распространённый тип дробного числа?",
      "answer": "Double",
      "accepted": "double"
    },
    {
      "title": "Строки",
      "explanation": "String хранит текст. Строки записывают в двойных кавычках.",
      "code": "val city = \"Москва\"",
      "question": "Как называется тип текста?",
      "answer": "String",
      "accepted": "string"
    },
    {
      "title": "Интерполяция строк",
      "explanation": "В Kotlin можно вставлять значение переменной в строку с помощью $ перед именем.",
      "code": "val name = \"Ира\"\nprintln(\"Привет, $name\")",
      "question": "Какой символ вставляет переменную в строку?",
      "answer": "$",
      "accepted": "$"
    },
    {
      "title": "Логический тип",
      "explanation": "Boolean имеет два значения: true и false.",
      "code": "val isReady: Boolean = true",
      "question": "Как называется логический тип?",
      "answer": "Boolean",
      "accepted": "boolean"
    },
    {
      "title": "Условие if",
      "explanation": "if выполняет код, когда условие истинно. Его можно использовать как выражение.",
      "code": "if (age >= 18) println(\"Взрослый\")",
      "question": "Какое слово начинает условие?",
      "answer": "if",
      "accepted": "if"
    },
    {
      "title": "Ветка else",
      "explanation": "else задаёт действие, если условие if оказалось ложным.",
      "code": "if (online) {\n    println(\"Да\")\n} else {\n    println(\"Нет\")\n}",
      "question": "Какое слово задаёт альтернативную ветку?",
      "answer": "else",
      "accepted": "else"
    },
    {
      "title": "when",
      "explanation": "when выбирает ветку в зависимости от значения или условия. Это удобная форма множественного выбора.",
      "code": "when (day) {\n    1 -> println(\"Пн\")\n    else -> println(\"Другой день\")\n}",
      "question": "Как называется конструкция выбора в Kotlin?",
      "answer": "when",
      "accepted": "when"
    },
    {
      "title": "Диапазоны",
      "explanation": "Оператор .. создаёт диапазон от начального значения до конечного включительно.",
      "code": "for (n in 1..3) println(n)",
      "question": "Какой оператор создаёт диапазон с включённой границей?",
      "answer": "..",
      "accepted": ".."
    },
    {
      "title": "Цикл for",
      "explanation": "for перебирает элементы диапазона или коллекции.",
      "code": "for (i in 1..3) println(i)",
      "question": "Какой цикл перебирает элементы?",
      "answer": "for",
      "accepted": "for"
    },
    {
      "title": "Цикл while",
      "explanation": "while повторяет блок, пока условие остаётся истинным.",
      "code": "var n = 0\nwhile (n < 3) n++",
      "question": "Какой цикл повторяется пока условие истинно?",
      "answer": "while",
      "accepted": "while"
    },
    {
      "title": "Функции",
      "explanation": "fun объявляет функцию — отдельный блок кода, который можно вызывать по имени.",
      "code": "fun greet() {\n    println(\"Привет\")\n}",
      "question": "Какое слово объявляет функцию?",
      "answer": "fun",
      "accepted": "fun"
    },
    {
      "title": "Параметры функций",
      "explanation": "Параметры указывают в скобках после имени функции и задают входные данные.",
      "code": "fun greet(name: String) {\n    println(name)\n}",
      "question": "Где указывают параметры функции?",
      "answer": "в скобках",
      "accepted": "()"
    },
    {
      "title": "Возвращаемый тип",
      "explanation": "Тип результата функции указывают после двоеточия перед телом функции.",
      "code": "fun double(n: Int): Int {\n    return n * 2\n}",
      "question": "Какой символ отделяет имя функции от типа результата?",
      "answer": ":",
      "accepted": ":"
    },
    {
      "title": "Списки listOf",
      "explanation": "listOf создаёт список элементов. Обычный List предназначен для чтения.",
      "code": "val colors = listOf(\"red\", \"blue\")",
      "question": "Какая функция создаёт список только для чтения?",
      "answer": "listOf",
      "accepted": "listOf"
    },
    {
      "title": "Изменяемые списки",
      "explanation": "mutableListOf создаёт список, в который можно добавлять и удалять элементы.",
      "code": "val names = mutableListOf(\"Аня\")\nnames.add(\"Ира\")",
      "question": "Как создаётся изменяемый список?",
      "answer": "mutableListOf",
      "accepted": "mutableListOf"
    },
    {
      "title": "Доступ по индексу",
      "explanation": "Элементы списка доступны по индексу, который начинается с нуля.",
      "code": "val first = colors[0]",
      "question": "С какого числа начинается индекс?",
      "answer": "0",
      "accepted": "0"
    },
    {
      "title": "Классы",
      "explanation": "class объявляет класс — шаблон, по которому создают объекты.",
      "code": "class User(val name: String)",
      "question": "Какое слово объявляет класс?",
      "answer": "class",
      "accepted": "class"
    },
    {
      "title": "Свойства",
      "explanation": "Свойства хранят данные объекта. В первичном конструкторе их можно объявить через val или var.",
      "code": "class User(val name: String, var age: Int)",
      "question": "Какие ключевые слова часто объявляют свойства?",
      "answer": "val и var",
      "accepted": "val"
    },
    {
      "title": "Конструктор",
      "explanation": "Первичный конструктор указывается рядом с именем класса и принимает начальные значения.",
      "code": "class Point(val x: Int, val y: Int)",
      "question": "Где записан первичный конструктор в этой форме?",
      "answer": "после имени класса",
      "accepted": "class"
    },
    {
      "title": "Null safety",
      "explanation": "Тип String? допускает null, а обычный String — нет. Это помогает избегать ошибок отсутствующего значения.",
      "code": "var nickname: String? = null",
      "question": "Какой знак делает тип nullable?",
      "answer": "?",
      "accepted": "?"
    },
    {
      "title": "Безопасный вызов",
      "explanation": "Оператор ?. обращается к свойству только если объект не равен null.",
      "code": "val size = nickname?.length",
      "question": "Какой оператор безопасно обращается к nullable-значению?",
      "answer": "?.",
      "accepted": "?."
    },
    {
      "title": "Элвис-оператор",
      "explanation": "Оператор ?: задаёт значение по умолчанию, если выражение слева равно null.",
      "code": "val label = nickname ?: \"Гость\"",
      "question": "Какой оператор задаёт значение по умолчанию при null?",
      "answer": "?:",
      "accepted": "?:"
    },
    {
      "title": "Лямбды",
      "explanation": "Лямбда — функция без имени, которую можно передавать как значение.",
      "code": "val square = { n: Int -> n * n }",
      "question": "Какой символ отделяет параметры лямбды от тела?",
      "answer": "->",
      "accepted": "->"
    },
    {
      "title": "Работа с коллекциями",
      "explanation": "map преобразует каждый элемент коллекции и возвращает новую коллекцию.",
      "code": "val doubled = listOf(1,2,3).map { it * 2 }",
      "question": "Какой метод преобразует каждый элемент коллекции?",
      "answer": "map",
      "accepted": "map"
    },
    {
      "title": "Data class",
      "explanation": "data class предназначен для классов данных и автоматически создаёт полезные методы сравнения и копирования.",
      "code": "data class User(val name: String, val age: Int)",
      "question": "Какое слово объявляет класс данных?",
      "answer": "data",
      "accepted": "data"
    },
    {
      "title": "Мини-проект",
      "explanation": "Объедини класс, свойства и функцию, чтобы создать простую модель задачи.",
      "code": "data class Task(val title: String, var done: Boolean = false)\nfun main() {\n    val task = Task(\"Учиться\")\n    println(task.title)\n}",
      "question": "Как объявляется класс данных?",
      "answer": "data class",
      "accepted": "data class"
    }
  ]
};

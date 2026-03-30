/**
 * Проверяет, является ли строка правильной скобочной последовательностью
 * Использует стек для эффективной проверки
 * 
 * @param {string} s - строка, содержащая скобки () [] {}
 * @returns {boolean} true - если последовательность правильная, false - в противном случае
 */
function isValidBrackets(s) {
    if (s.length === 0) return true;
    
    if (s.length % 2 !== 0) return false;
    
    const stack = [];
    
    const brackets = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    const openingBrackets = new Set(['(', '[', '{']);
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        if (openingBrackets.has(char)) {
            stack.push(char);
        } 
        else if (brackets[char]) {
            if (stack.length === 0) {
                return false;
            }
            
            const lastOpening = stack.pop();
            if (lastOpening !== brackets[char]) {
                return false;
            }
        }
        else {
            return false;
        }
    }
    
    return stack.length === 0;
}

/**
 * Альтернативная реализация с использованием switch (более производительная)
 * 
 * @param {string} s - строка, содержащая скобки () [] {}
 * @returns {boolean} true - если последовательность правильная, false - в противном случае
 */
function isValidBracketsOptimized(s) {
    if (s.length === 0) return true;
    if (s.length % 2 !== 0) return false;
    
    const stack = [];
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        switch (char) {
            case '(':
            case '[':
            case '{':
                stack.push(char);
                break;
            case ')':
                if (stack.pop() !== '(') return false;
                break;
            case ']':
                if (stack.pop() !== '[') return false;
                break;
            case '}':
                if (stack.pop() !== '{') return false;
                break;
            default:
                return false;
        }
    }
    
    return stack.length === 0;
}

/**
 * Реализация с использованием объекта-словаря (еще один вариант)
 * 
 * @param {string} s - строка, содержащая скобки () [] {}
 * @returns {boolean} true - если последовательность правильная, false - в противном случае
 */
function isValidBracketsMap(s) {
    if (s.length === 0) return true;
    
    const stack = [];
    const pairs = {
        '(': ')',
        '[': ']',
        '{': '}'
    };
    
    for (let char of s) {
        if (pairs[char]) {
            stack.push(pairs[char]);
        } else {
            if (stack.length === 0 || stack.pop() !== char) {
                return false;
            }
        }
    }
    
    return stack.length === 0;
}

// ========== ТЕСТИРОВАНИЕ ==========

console.log('=== Задача 3: Проверка скобочной последовательности ===\n');

const testCases = [
    { input: "()", expected: true, description: "Простые круглые скобки" },
    { input: "()[]{}", expected: true, description: "Разные типы скобок" },
    { input: "(]", expected: false, description: "Несоответствие типов" },
    { input: "([)]", expected: false, description: "Неправильный порядок" },
    { input: "{[]}", expected: true, description: "Правильная вложенность" },
    { input: "", expected: true, description: "Пустая строка" },
    { input: "((()))", expected: true, description: "Глубокая вложенность" },
    { input: "((())", expected: false, description: "Незакрытая скобка" },
    { input: "())", expected: false, description: "Лишняя закрывающая" },
    { input: "{[()]}", expected: true, description: "Сложная правильная последовательность" },
    { input: "((((((((())))))))))", expected: false, description: "Длинная неправильная" },
    { input: "()[]{}()", expected: true, description: "Несколько последовательностей" },
    { input: "({[]})", expected: true, description: "Смешанная вложенность" },
    { input: "((((((((((", expected: false, description: "Только открывающие" },
    { input: ")))))))))", expected: false, description: "Только закрывающие" },
    { input: "{[}]", expected: false, description: "Перекрестные скобки" }
];

console.log("📋 Тестирование функции isValidBrackets:\n");

let passed = 0;
let failed = 0;

for (const test of testCases) {
    const result = isValidBrackets(test.input);
    const status = result === test.expected ? "✓" : "✗";
    const statusText = result === test.expected ? "ПРОЙДЕН" : "НЕ ПРОЙДЕН";
    
    if (result === test.expected) {
        passed++;
    } else {
        failed++;
    }
    
    console.log(`${status} ${statusText} | "${test.input}" -> ${result} (ожидалось: ${test.expected}) | ${test.description}`);
}

console.log(`\n📊 Результаты: ${passed} из ${testCases.length} тестов пройдено`);
if (failed > 0) {
    console.log(`❌ ${failed} тестов не пройдено`);
} else {
    console.log("✅ Все тесты успешно пройдены!");
}

console.log("\n=== Дополнительные тесты с большими строками ===\n");

const longValid = "({[]})".repeat(1000);
const longInvalid = "({[]})".repeat(1000) + "(";
const veryLong = "()".repeat(5000);

console.log("📏 Тестирование производительности:");
console.time("Valid (6000 символов)");
const validResult = isValidBrackets(longValid);
console.timeEnd("Valid (6000 символов)");
console.log(`   Результат: ${validResult} (ожидается true)`);

console.time("Invalid (6001 символов)");
const invalidResult = isValidBrackets(longInvalid);
console.timeEnd("Invalid (6001 символов)");
console.log(`   Результат: ${invalidResult} (ожидается false)`);

console.time("Very long (10000 символов)");
const veryLongResult = isValidBrackets(veryLong);
console.timeEnd("Very long (10000 символов)");
console.log(`   Результат: ${veryLongResult} (ожидается true)`);

// Сравнение производительности разных реализаций
console.log("\n=== Сравнение производительности реализаций ===\n");

const performanceTestString = "{[()]}{[()]}{[()]}{[()]}{[()]}{[()]}{[()]}{[()]}{[()]}{[()]}".repeat(1000);

console.time("isValidBrackets (стандартная)");
for (let i = 0; i < 100; i++) {
    isValidBrackets(performanceTestString);
}
console.timeEnd("isValidBrackets (стандартная)");

console.time("isValidBracketsOptimized (switch)");
for (let i = 0; i < 100; i++) {
    isValidBracketsOptimized(performanceTestString);
}
console.timeEnd("isValidBracketsOptimized (switch)");

console.time("isValidBracketsMap (map)");
for (let i = 0; i < 100; i++) {
    isValidBracketsMap(performanceTestString);
}
console.timeEnd("isValidBracketsMap (map)");

// Интерактивная проверка (если запущено в браузере)
if (typeof window !== 'undefined') {
    console.log("\n=== Интерактивный режим ===\n");
    console.log("Для проверки произвольной строки используйте функцию:");
    console.log("isValidBrackets('(ваша строка)')");
    console.log("\nПримеры:");
    console.log("isValidBrackets('{[()]}') // true");
    console.log("isValidBrackets('({[}])') // false");
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        isValidBrackets, 
        isValidBracketsOptimized, 
        isValidBracketsMap 
    };
}

function visualizeBracketsCheck(s) {
    console.log(`\n🔍 Визуализация проверки строки: "${s}"`);
    const stack = [];
    const brackets = { ')': '(', ']': '[', '}': '{' };
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
            console.log(`  ${i + 1}. Добавляем '${char}' в стек → [${stack.join(', ')}]`);
        } else if (char === ')' || char === ']' || char === '}') {
            if (stack.length === 0) {
                console.log(`  ${i + 1}. Ошибка: закрывающая '${char}', но стек пуст`);
                return false;
            }
            const last = stack.pop();
            if (last === brackets[char]) {
                console.log(`  ${i + 1}. Удаляем '${last}' из стека → [${stack.join(', ')}] (соответствует '${char}')`);
            } else {
                console.log(`  ${i + 1}. Ошибка: '${last}' не соответствует '${char}'`);
                return false;
            }
        }
    }
    
    const result = stack.length === 0;
    console.log(`\n  Результат: ${result ? '✅ Правильная последовательность' : '❌ Неправильная последовательность'}`);
    return result;
}

console.log("\n=== Визуализация работы алгоритма ===\n");
visualizeBracketsCheck("{[()]}");
visualizeBracketsCheck("([)]");
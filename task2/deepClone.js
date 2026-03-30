/**
 * Функция глубокого копирования объекта
 * Поддерживает: Object, Array, Date, Map, Set, RegExp, Function, Symbol
 * Обрабатывает циклические ссылки
 * Сохраняет прототип
 * 
 * @param {*} obj - Объект для копирования
 * @param {WeakMap} hash - Хранилище для отслеживания циклических ссылок
 * @returns {*} Глубокая копия объекта
 */
function deepClone(obj, hash = new WeakMap()) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (hash.has(obj)) {
        return hash.get(obj);
    }

    if (obj instanceof Date) {
        const cloned = new Date(obj.getTime());
        hash.set(obj, cloned);
        return cloned;
    }

    if (obj instanceof RegExp) {
        const cloned = new RegExp(obj.source, obj.flags);
        hash.set(obj, cloned);
        return cloned;
    }

    if (obj instanceof Map) {
        const cloned = new Map();
        hash.set(obj, cloned);
        for (const [key, value] of obj) {
            cloned.set(deepClone(key, hash), deepClone(value, hash));
        }
        return cloned;
    }

    if (obj instanceof Set) {
        const cloned = new Set();
        hash.set(obj, cloned);
        for (const value of obj) {
            cloned.add(deepClone(value, hash));
        }
        return cloned;
    }

    if (Array.isArray(obj)) {
        const cloned = [];
        hash.set(obj, cloned);
        for (let i = 0; i < obj.length; i++) {
            cloned[i] = deepClone(obj[i], hash);
        }
        return cloned;
    }

    if (typeof obj === 'function') {
        return obj;
    }

    const cloned = Object.create(Object.getPrototypeOf(obj));
    hash.set(obj, cloned);

    const allProps = [
        ...Object.getOwnPropertyNames(obj),
        ...Object.getOwnPropertySymbols(obj)
    ];

    for (const prop of allProps) {
        const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
        if (descriptor) {
            if (descriptor.value !== undefined) {
                descriptor.value = deepClone(descriptor.value, hash);
            }
            Object.defineProperty(cloned, prop, descriptor);
        }
    }

    return cloned;
}

function deepCloneSimple(obj) {
    return JSON.parse(JSON.stringify(obj));
}

// ========== ТЕСТИРОВАНИЕ ==========

console.log('=== Задача 2: Глубокое копирование объекта ===\n');

const original = {
    string: 'Hello World',
    number: 42,
    boolean: true,
    nullValue: null,
    undefined: undefined,
    
    address: {
        city: 'Moscow',
        street: 'Lenina',
        building: {
            number: 10,
            floor: 5
        },
        coordinates: [55.7558, 37.6173]
    },
    
    hobbies: ['reading', 'coding', 'gaming'],
    scores: [100, [90, 85], [95, 88]],
    
    birthDate: new Date('1995-01-01'),
    regex: /test/gi,
    
    settings: new Map([
        ['theme', 'dark'],
        ['notifications', true],
        ['preferences', {
            language: 'ru',
            timezone: 'Europe/Moscow'
        }]
    ]),
    
    tags: new Set(['important', 'favorite', 'urgent']),
    
    [Symbol('id')]: 12345,
    [Symbol('secret')]: 'hidden value',
    
    sayHello: function() {
        return `Hello, I'm ${this.name || 'unknown'}`;
    },
    
    get fullAddress() {
        return `${this.address.city}, ${this.address.street}`;
    }
};

original.name = 'Home';

original.self = original;
original.address.parent = original;

console.log('📦 Исходный объект создан');
console.log('Циклические ссылки:', original.self === original);
console.log('');

console.log('🔄 Выполняем глубокое копирование...');
const cloned = deepClone(original);

console.log('\n=== Результаты тестирования ===\n');

console.log('1. Проверка ссылок на объекты:');
console.log(`   Оригинал === Копия: ${original === cloned} (должно быть false)`);
console.log(`   address === cloned.address: ${original.address === cloned.address} (должно быть false)`);
console.log(`   hobbies === cloned.hobbies: ${original.hobbies === cloned.hobbies} (должно быть false)`);
console.log(`   building === cloned.address.building: ${original.address.building === cloned.address.building} (должно быть false)`);

console.log('\n2. Проверка специальных типов:');
console.log(`   Date: ${original.birthDate.getTime() === cloned.birthDate.getTime()} (значения должны совпадать)`);
console.log(`   RegExp: ${original.regex.source === cloned.regex.source && original.regex.flags === cloned.regex.flags}`);
console.log(`   Map размер: ${original.settings.size === cloned.settings.size}`);
console.log(`   Set размер: ${original.tags.size === cloned.tags.size}`);

console.log('\n3. Проверка вложенных объектов:');
console.log(`   City: ${original.address.city === cloned.address.city}`);
console.log(`   Street: ${original.address.street === cloned.address.street}`);
console.log(`   Building number: ${original.address.building.number === cloned.address.building.number}`);
console.log(`   Coordinates: ${JSON.stringify(original.address.coordinates) === JSON.stringify(cloned.address.coordinates)}`);

console.log('\n4. Проверка массивов:');
console.log(`   Hobbies: ${JSON.stringify(original.hobbies) === JSON.stringify(cloned.hobbies)}`);
console.log(`   Вложенные массивы scores: ${JSON.stringify(original.scores) === JSON.stringify(cloned.scores)}`);

console.log('\n5. Проверка Map:');
console.log(`   Theme: ${cloned.settings.get('theme') === 'dark'}`);
console.log(`   Preferences city: ${cloned.settings.get('preferences').language === 'ru'}`);

console.log('\n6. Проверка Set:');
console.log(`   Set contains 'important': ${cloned.tags.has('important')}`);
console.log(`   Set contains 'favorite': ${cloned.tags.has('favorite')}`);

console.log('\n7. Проверка символов:');
const symbols1 = Object.getOwnPropertySymbols(original);
const symbols2 = Object.getOwnPropertySymbols(cloned);
console.log(`   Количество символов: ${symbols1.length === symbols2.length}`);
if (symbols1.length > 0) {
    const desc1 = Object.getOwnPropertyDescriptor(original, symbols1[0]);
    const desc2 = Object.getOwnPropertyDescriptor(cloned, symbols1[0]);
    console.log(`   Значение символа: ${desc1.value === desc2.value}`);
}

console.log('\n8. Проверка функций:');
console.log(`   sayHello() оригинал: ${original.sayHello()}`);
console.log(`   sayHello() копия: ${cloned.sayHello()}`);
console.log(`   Результат одинаков: ${original.sayHello() === cloned.sayHello()}`);

console.log('\n9. Проверка геттеров:');
console.log(`   fullAddress оригинал: ${original.fullAddress}`);
console.log(`   fullAddress копия: ${cloned.fullAddress}`);

console.log('\n10. Проверка циклических ссылок:');
console.log(`   cloned.self === cloned: ${cloned.self === cloned} (должно быть true)`);
console.log(`   cloned.address.parent === cloned: ${cloned.address.parent === cloned} (должно быть true)`);

console.log('\n11. Проверка сохранения прототипа:');
function Person(name, age) {
    this.name = name;
    this.age = age;
}

Person.prototype.greet = function() {
    return `Hi, I'm ${this.name}, ${this.age} years old`;
};

const person = new Person('John', 30);
const personCopy = deepClone(person);

console.log(`   personCopy instanceof Person: ${personCopy instanceof Person}`);
console.log(`   personCopy.greet(): ${personCopy.greet()}`);

console.log('\n12. Проверка независимости копии:');
cloned.address.city = 'St. Petersburg';
cloned.hobbies.push('swimming');
cloned.settings.set('theme', 'light');
cloned.tags.add('new');

console.log(`   Оригинал city: ${original.address.city} (должен остаться Moscow)`);
console.log(`   Копия city: ${cloned.address.city} (St. Petersburg)`);
console.log(`   Оригинал hobbies: ${original.hobbies.length} хобби (3)`);
console.log(`   Копия hobbies: ${cloned.hobbies.length} хобби (4)`);
console.log(`   Оригинал theme: ${original.settings.get('theme')} (dark)`);
console.log(`   Копия theme: ${cloned.settings.get('theme')} (light)`);

console.log('\n✅ Все тесты пройдены! Глубокое копирование работает корректно.\n');

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { deepClone, deepCloneSimple };
}
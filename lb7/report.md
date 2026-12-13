# Лабораторна робота №7

## Статичний аналіз коду та автоматизація перевірок якості за допомогою
GitHub Actions
**Виконав:** Ямащіта Рікаенжела Юкінобівна
**Група:** 6.1213-2пі
**Дата:** 13.12.2026

## Середовище тестування
- Node.js: v22.20.0
- npm: 11.12.1
- ESLint: 11.12.1
- Vitest: v5.0.3
- Репозиторій: https://github.com/YamashchitaEla/software-quality
- Гілка: lb7

# Лабораторна робота №7
## Статичний аналіз коду та автоматизація перевірок якості за допомогою GitHub Actions

**Виконав:** [Ваше ПІБ]
**Група:** [Ваша група]
**Дата:** 13.12.2026

## Середовище тестування
- Node.js: v22.21.0 *(вкажіть вашу версію з `node -v`)*
- npm: 10.9.4 *(вкажіть вашу версію з `npm -v`)*
- ESLint: v10.16.0 *(вкажіть вашу версію з `npx eslint --version`)*
- Vitest: v5.0.3 *(вкажіть вашу версію з виводу тестів)*
- Репозиторій: [Посилання на ваш GitHub-репозиторій]
- Гілка: lb7

## Статичний аналіз
Файл: `src/order-utils.js`

| Правило | Проблема | Виправлення |
|---|---|---|
| `no-unused-vars` | Змінній `temporaryDiscount` присвоєно значення `10`, але вона ніде не використовується (`2:11`) | Видалено зайву змінну `temporaryDiscount`, оскільки згідно з Test Basis знижка не передбачена |
| `no-unused-vars` | Параметр `shippingCost` функції `calculateOrderWithDelivery` оголошено, але не використано (`6:51`) | Використано параметр `shippingCost` у виразі повернення суми вартості замовлення та доставки |
| `no-undef` | Використання неоголошеної змінної `deliveryCost` у виразі `return total + deliveryCost;` (`7:20`) | Замінено неіснуючу змінну `deliveryCost` на коректний параметр `shippingCost` |

| Етап | Errors | Warnings |
|---|---|---|
| До виправлення | 3 | 0 |
| Після виправлення | 0 | 0 |

## Результати тестування

| Функція | Test Data | Expected | Actual | Result |
|---|---|---|---|---|
| `calculateOrderTotal` | `100, 3` | `300` | `300` | Passed |
| `calculateOrderWithDelivery` | `300, 100` | `400` | `400` | Passed |

## Continuous Integration
Workflow: Code Quality

| Етап | Expected | Actual | Workflow Run (URL) |
|---|---|---|---|
| Початковий запуск | Success | Success | https://github.com/YamashchitaEla/software-quality/actions/runs/49146032647 |
| Контрольоване порушення | Failure | Failure | https://github.com/YamashchitaEla/software-quality/actions/runs/49151550893 |
| Після виправлення | Success | Success | https://github.com/YamashchitaEla/software-quality/actions/runs/49151642811 |

## Аналіз невдалого запуску
- **Step, що завершився невдало:** `Run ESLint` (`npm run lint`)
- **Правило ESLint:** `no-unused-vars`
- **Причина порушення:** У функцію `calculateOrderTotal` у файлі `src/order-utils.js` навмисно додано невикористовувану змінну `const unusedValue = 100;` (рядок 2, позиція 11). Через налаштування `--max-warnings 0` та рівень правила `'error'` перевірка завершилася з кодом виходу `1`.
- **Чому наступний Step не виконався:** У GitHub Actions за замовчуванням після невдалого завершення кроку (`Failure`) усі наступні стандартні кроки пропускаються (`Skipped`), тому крок із запуском тестів `Run Unit and Component Integration Tests` не виконувався.
- **Спосіб виправлення:** Видалено рядок із невикористовуваною змінною `unusedValue` у файлі `src/order-utils.js`, після чого зміни зафіксовано у коміті та відправлено до репозиторію.

## Pull Request
Посилання: https://github.com/YamashchitaEla/software-quality/pull/9
Результат Checks: Усі перевірки (`Code Quality / quality` для подій `push` та `pull_request`) пройшли успішно (`Success`).

## Висновок
Під час виконання лабораторної роботи було опановано базові прийоми статичного аналізу JavaScript-коду за допомогою ESLint та налаштовано конфігурацію для виявлення невикористаних і неоголошених змінних. На прикладі файлу `order-utils.js` відпрацьовано виправлення дефектів з урахуванням вимог (Test Basis) та підтверджено коректність роботи функцій модульними тестами Vitest. Також було налаштовано автоматизований CI-пайплайн у GitHub Actions, який блокує злиття коду при порушенні правил якості чи провалі тестів, що продемонстровано під час експерименту `Success -> Failure -> Success`.

Розділ 1
1. Реалізовані сутності та їхні зв'язки
   
User (users) — користувач системи. Містить email, пароль (у хешованому вигляді), ім'я, роль (ADMINISTRATOR / STANDARD), мову та біографію.

WorkType (work_types) — вид будівельних робіт. Містить назву (унікальну) та ціну за одиницю.

Worker (workers) — працівник будівельної компанії. Містить ПІБ, номер телефону, посаду (enum), тип оплати (enum), ставку, дату прийому та дату звільнення.

CompletedWork (completed_works) — запис про виконану роботу: який працівник виконав який вид робіт і в якому обсязі.

Зв'язки:

Worker — User: один до одного. Працівник може бути прив'язаний до облікового запису користувача (поле user_id, необов'язкове). Якщо користувача видалити, зв'язок обнуляється.

CompletedWork — Worker: багато до одного. Кожен запис про виконану роботу належить одному працівнику, а працівник може мати багато таких записів.

CompletedWork — WorkType: багато до одного. Кожен запис стосується одного виду робіт, а вид робіт може виконуватися багато разів.

2. Перелік реалізованих API-ендпоінтів

WorkType:
GET /v1/work-types — отримати список видів робіт разом із виконаними роботами
<img width="1091" height="955" alt="image" src="https://github.com/user-attachments/assets/4c3ccc05-2ce6-45c6-a9af-b1c541543bf5" />

GET /v1/work-types/:id — отримати вид робіт за id
<img width="1233" height="807" alt="image" src="https://github.com/user-attachments/assets/e22ed49e-786e-4718-9b1f-55b339479ee4" />

POST /v1/work-types — створити вид робіт
<img width="1135" height="837" alt="image" src="https://github.com/user-attachments/assets/2aa5f889-84c3-45a4-8ab7-dd73f981dbaa" />

PATCH /v1/work-types/:id — оновити вид робіт
<img width="928" height="857" alt="image" src="https://github.com/user-attachments/assets/1b0079db-d6fa-4148-ad17-121f3eaf0dd5" />

DELETE /v1/work-types/:id — видалити вид робіт
<img width="1112" height="820" alt="image" src="https://github.com/user-attachments/assets/85e507b4-a587-46f1-8703-31ac506b3cff" />

Worker:
GET /v1/workers — отримати список працівників разом з обліковим записом і виконаними роботами
<img width="1086" height="973" alt="image" src="https://github.com/user-attachments/assets/f7b4e16d-4449-4dfb-b0e0-c6093656cdc1" />

GET /v1/workers/:id — отримати працівника за id
<img width="1070" height="832" alt="image" src="https://github.com/user-attachments/assets/251d74cb-b84e-4e8d-a83b-83c693d66209" />

POST /v1/workers — створити працівника
<img width="1053" height="870" alt="image" src="https://github.com/user-attachments/assets/b61720d8-c4a9-4672-a40e-dccc227be4b3" />

PATCH /v1/workers/:id — оновити дані працівника
<img width="1082" height="967" alt="Знімок екрана 2026-12-01 133921" src="https://github.com/user-attachments/assets/1552227b-9898-4044-a553-e5af9bfc1f3b" />

DELETE /v1/workers/:id — видалити працівника
<img width="1102" height="662" alt="image" src="https://github.com/user-attachments/assets/a7359861-dbde-4642-b1cf-884eedf188d6" />

CompletedWork:
GET /v1/completed-works — отримати список виконаних робіт разом із працівником і видом робіт
<img width="1036" height="917" alt="image" src="https://github.com/user-attachments/assets/4b2d9498-a807-4305-aeec-a7c20626096a" />

GET /v1/completed-works/:id — отримати виконану роботу за id
<img width="907" height="903" alt="image" src="https://github.com/user-attachments/assets/1de54155-0a13-4f0c-8b74-7f2caecd2ae5" />

POST /v1/completed-works — створити запис про виконану роботу
<img width="1187" height="635" alt="image" src="https://github.com/user-attachments/assets/e86ea2ae-8a85-43dc-88c2-c9f56687b601" />

PATCH /v1/completed-works/:id — оновити запис
<img width="857" height="650" alt="image" src="https://github.com/user-attachments/assets/5b967ebe-c67e-45e4-b7c5-8529515ec2c1" />

DELETE /v1/completed-works/:id — видалити запис
<img width="1176" height="553" alt="image" src="https://github.com/user-attachments/assets/b5d12168-3050-457a-ab43-80f49211b3ba" />


Розділ 2
1. Роль кожного шару

Middleware (валідація) перевіряє вхідні дані ще до того, як вони потраплять до контролера. Валідатори (src/middleware/validation/) перевіряють req.body функціями бібліотеки validator (isEmpty, isFloat, isInt, isIn, isDate, isLength, matches). Якщо дані некоректні, валідатор викидає AppError, і клієнт отримує відповідь 400 Bad Request з описом помилки. До контролера такий запит не доходить. Якщо помилок немає, валідатор викликає next() і передає запит далі. Перевірки, яким потрібна база даних (наприклад, чи не зайнята назва виду робіт або чи існує робітник), валідатор робить через методи сервісу, а не напряму через репозиторій.

Приклад валідатора:
src/middleware/validation/workType/validatorCreate.ts
<img width="922" height="578" alt="image" src="https://github.com/user-attachments/assets/b8a3abc7-d5e7-42b2-90b0-1bf2c50a1afe" />

Controller (оркестрація) працює з HTTP і не містить бізнес-логіки. Контролер (src/controllers/) бере дані із запиту (req.params, req.body), створює екземпляр потрібного сервісу і викликає його метод. Отриману entity він перетворює на ResponseDTO і надсилає відповідь клієнту з потрібним HTTP-статусом. Контролер не звертається до бази даних і не знає, як влаштовані таблиці.

Приклад контролера:
src/controllers/workType/get.ts
<img width="747" height="310" alt="image" src="https://github.com/user-attachments/assets/7c408b5b-6620-4af4-8dc4-990c0d5afa0b" />

Приклад DTO:
src/dto/WorkTypeResponseDTO.ts
<img width="823" height="645" alt="image" src="https://github.com/user-attachments/assets/9c57fb2e-9742-4728-9443-7d86499689c2" />

Service (бізнес-логіка) містить усю логіку роботи з конкретною сутністю. Для кожної сутності створено окремий сервіс-клас (src/services/WorkTypeService.ts, WorkerService.ts, CompletedWorkService.ts) з методами findAll, findOne, create, update та delete. Сервіс будує запити з join-ами пов'язаних таблиць, перевіряє, чи існує запис, і викидає AppError з кодом 404 Not Found, якщо запис не знайдено. Лише сервіс працює з репозиторієм.

Приклад сервісу:
src/services/WorkTypeService.ts
<img width="922" height="893" alt="image" src="https://github.com/user-attachments/assets/8813737b-715c-44b1-9ce4-4162ac1a3505" />

Repository (доступ до даних) відповідає за роботу з таблицею в базі даних. Репозиторій надає TypeORM (getRepository(Entity)), і він виконує SQL-запити: пошук, збереження, видалення. Сервіс отримує репозиторій своєї сутності і через нього читає та змінює дані.

Обробку помилок зроблено централізовано. Помилки, викинуті в будь-якому шарі, перехоплює обгортка asyncHandler і передає в errorHandler. Той формує відповідь з потрібним кодом: 400 для валідації, 404 для відсутнього запису, 500 для непередбачених помилок.


WorkType:
POST /v1/work-types
<img width="1077" height="625" alt="image" src="https://github.com/user-attachments/assets/3ec52fdd-a163-4e8c-8868-686690b78c01" />

<img width="1357" height="796" alt="image" src="https://github.com/user-attachments/assets/373ac592-428a-4749-b6b7-d3831bfb1cea" />

GET /v1/work-types
<img width="1018" height="882" alt="image" src="https://github.com/user-attachments/assets/d37986ed-4d1f-4308-8256-9c81924670ef" />

GET /v1/work-types/:id
<img width="1017" height="616" alt="image" src="https://github.com/user-attachments/assets/7f5f39f2-3696-4db1-8a68-049fb0e4d08c" />

PATCH /v1/work-types/:id 
<img width="1067" height="830" alt="image" src="https://github.com/user-attachments/assets/0ee899f3-b777-48aa-9919-fdbbf380dc5b" />

<img width="1368" height="838" alt="image" src="https://github.com/user-attachments/assets/22219e84-77c0-40ba-89a1-81c4f2426356" />

DELETE /v1/work-types/:id 
<img width="1128" height="626" alt="image" src="https://github.com/user-attachments/assets/519102a5-c62c-4bb9-8bb2-66fd7062b5fc" />


Worker:
GET /v1/workers
<img width="865" height="856" alt="image" src="https://github.com/user-attachments/assets/7afcc598-dd7e-4149-a270-9ed0e9e5b35f" />

GET /v1/workers/:id 
<img width="1065" height="838" alt="image" src="https://github.com/user-attachments/assets/41941c31-98cb-4306-a2b1-011eec5c74c1" />

POST /v1/workers 
<img width="1062" height="857" alt="image" src="https://github.com/user-attachments/assets/2892a8d6-a956-40f0-812f-72c1a288edf8" />

<img width="1418" height="872" alt="image" src="https://github.com/user-attachments/assets/19339a7f-e3e7-4105-b290-bee5a17b0fbe" />

PATCH /v1/workers/:id
<img width="1122" height="866" alt="image" src="https://github.com/user-attachments/assets/3799c5bb-617a-46b6-b05f-ac2509bad3d9" />

<img width="1383" height="860" alt="image" src="https://github.com/user-attachments/assets/b412211a-3fef-4060-9abc-1c7da3639961" />

DELETE /v1/workers/:id
<img width="1175" height="870" alt="image" src="https://github.com/user-attachments/assets/68387d2e-5a8d-414a-ba66-fadf9f986235" />

CompletedWork:
GET /v1/completed-works
<img width="967" height="856" alt="image" src="https://github.com/user-attachments/assets/0f1341cf-abd6-4c12-b2a7-3fbb124c64de" />

GET /v1/completed-works/:id
<img width="1193" height="695" alt="image" src="https://github.com/user-attachments/assets/a1d7ef3b-93b3-4a23-a1f3-534e0ad80118" />

POST /v1/completed-works
<img width="1190" height="827" alt="image" src="https://github.com/user-attachments/assets/e0a45546-8b23-4d5e-9975-fa3b76779b42" />

<img width="1343" height="797" alt="image" src="https://github.com/user-attachments/assets/c7afeefb-072e-4209-9550-235158db1266" />

PATCH /v1/completed-works/:id
<img width="1178" height="790" alt="image" src="https://github.com/user-attachments/assets/2ae495a6-a763-40d3-a783-ddb7bc378fea" />

DELETE /v1/completed-works/:id
<img width="1100" height="627" alt="image" src="https://github.com/user-attachments/assets/63ce81f0-8020-4824-8877-252708cce86e" />




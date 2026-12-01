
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

Усі шляхи мають префікс /v1.

Авторизація:

POST /v1/auth/login — вхід, отримання JWT-токена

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



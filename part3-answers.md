 Event Loop?
 آلية في Node.js تخليه يشتغل بشكل غير متزامن (async) رغم إنه single-threaded، بيراقب الـ Call Stack، لما يفضى بياخد المهام من الـ Queue وينفذها.
----------------------------------------
Libuv?
مكتبة مكتوبة بلغة C، هي اللي بتوفر لـ Node.js الـ Event Loop والـ Thread Pool وكل عمليات الـ I/O زي الملفات والشبكة.
----------------------------------------
كيف Node.js يتعامل مع الـ Async?
بيبعت العملية لـ Libuv
Libuv بيبعتها إما للـ OS (شبكة) أو Thread Pool (ملفات)
لما تخلص بيحط الـ callback بالـ Queue
الـ Event Loop بياخدها وينفذها
----------------------------------------
الفرق بين Call Stack, Event Queue, Event Loop?
Call Stack : بينفذ الكود المتزامن سطر بسطر
Event Queue : بيخزن الـ callbacks الجاهزة
Event Loop : بيراقب الاثنين، لما الـ Stack يفضى بينقل من الـ Queue
----------------------------------------
ما هو Thread Pool وكيف تغير حجمه؟?
مجموعة threads (افتراضياً 4) لتنفيذ العمليات الثقيلة زي الملفات والـ crypto.
لتغيير الحجم:
UV_THREADPOOL_SIZE=8 node server.js
----------------------------------------
 Blocking vs Non-Blocking?
 Blocking : الكود بيوقف لحد ما العملية تخلص مثل fs.readFileSync
Non-Blocking : الكود بكمل والعملية بتشتغل بالخلفية مثل fs.readFile

/* Grammar Adventure: add future lessons to GRAMMAR_LESSONS using the same fields.
   Reference sheets are the user's uploaded infographics. The final three Future
   forms are supplementary teaching material based on the 12-Tenses overview. */
const GRAMMAR_LESSONS = [
{
 id:'present-simple',order:1,group:'present',icon:'🌞',title:'Present Simple',thai:'ปัจจุบันธรรมดา',short:'จริง • ประจำ • นิสัย',hook:'จริง • ประจำ • นิสัย',tag:'ใช้พูดเรื่องที่เกิดเป็นประจำหรือเป็นความจริง',
 formula:{yes:'S + V1 (s/es)',no:'S + do/does not + V1',ask:'Do/Does + S + V1 ?'},
 usage:['ความจริงทั่วไป เช่น The sun rises in the east.','กิจวัตรหรือนิสัย เช่น เล่นกีฬาทุกวัน','ตารางเวลาที่กำหนดไว้ เช่น รถไฟออกแปดโมง'],
 signals:['always','usually','often','sometimes','every day','never'],
 examples:[['He goes to school every day.','เขาไปโรงเรียนทุกวัน'],['She does not play football.','เธอไม่เล่นฟุตบอล'],['Does your sister like dogs?','น้องสาวของเธอชอบสุนัขไหม?']],
 tips:['He / She / It ในประโยคบอกเล่า เติม -s หรือ -es','เมื่อใช้ does / doesn’t แล้ว กริยาหลักต้องเป็น V1 ไม่เติม s'],
 memory:'นึกถึงตารางกิจวัตรของเรา: ทุกวัน = Present Simple',source:['present-simple-a.webp'],
 quiz:[['She ___ to school every day.',['go','goes','going','went'],1,'She เป็นเอกพจน์ เติม -es ที่ go'],['My brother ___ like spicy food.',['don’t','doesn’t','isn’t','didn’t'],1,'ใช้ doesn’t กับ he/she/it'],['___ they play football on Sundays?',['Does','Do','Did','Are'],1,'ประธาน they ใช้ Do'],['Which word often shows a habit?',['yesterday','tomorrow','every day','now'],2,'every day บอกกิจวัตร'],['Water ___ at 100°C at sea level.',['boil','boils','boiling','boiled'],1,'ความจริงทั่วไปใช้ Present Simple']]
},
{
 id:'present-continuous',order:2,group:'present',icon:'🎧',title:'Present Continuous',thai:'ปัจจุบันกำลังทำ',short:'กำลังทำ • ตอนนี้',hook:'ตอนนี้กำลังทำ = am/is/are + ing',tag:'กำลังเกิดขึ้นในขณะพูดหรือช่วงนี้',
 formula:{yes:'S + am/is/are + V-ing',no:'S + am/is/are not + V-ing',ask:'Am/Is/Are + S + V-ing ?'},
 usage:['กำลังกระทำอยู่ตอนนี้','สถานการณ์ชั่วคราวในช่วงนี้','สถานการณ์ที่กำลังเปลี่ยนแปลง'],
 signals:['now','right now','at the moment','currently','these days','Look!'],
 examples:[['I am studying English now.','ฉันกำลังเรียนภาษาอังกฤษตอนนี้'],['She is not sleeping.','เธอไม่ได้กำลังนอน'],['Are they playing football?','พวกเขากำลังเล่นฟุตบอลอยู่ไหม?']],
 tips:['อย่าลืม am/is/are หน้าคำกริยา -ing','make → making, run → running, lie → lying'],
 memory:'ถ้าจินตนาการเป็นวิดีโอสดตรงหน้า ใช้ am/is/are + ing',source:['present-continuous-a.webp'],
 quiz:[['Look! The dog ___ running.',['am','is','are','has'],1,'dog เป็นเอกพจน์ใช้ is'],['They ___ playing now.',['is','are','has','were'],1,'They ใช้ are'],['Which word signals NOW?',['yesterday','at the moment','last week','ago'],1,'at the moment = ขณะนี้'],['Choose the correct sentence.',['She reading.','She is read.','She is reading.','She reads now yesterday.'],2,'ต้องมี is + V-ing'],['I am ___ a book.',['read','reads','reading','readed'],2,'หลัง am ใช้ V-ing']]
},
{
 id:'present-perfect',order:3,group:'present',icon:'🏅',title:'Present Perfect',thai:'ปัจจุบันสมบูรณ์',short:'เกิดแล้ว • เกี่ยวกับตอนนี้',hook:'ทำแล้วในอดีต แต่ยังโยงถึงตอนนี้',tag:'ประสบการณ์ ผลลัพธ์ หรือเหตุการณ์ที่เกี่ยวข้องกับปัจจุบัน',
 formula:{yes:'S + have/has + V3',no:'S + have/has not + V3',ask:'Have/Has + S + V3 ?'},
 usage:['ประสบการณ์ที่ผ่านมาในชีวิต','เหตุการณ์ที่เพิ่งเกิดขึ้น','สิ่งที่เริ่มในอดีตและยังเกี่ยวข้องกับปัจจุบัน'],
 signals:['already','yet','just','ever','never','since','for'],
 examples:[['I have finished my homework.','ฉันทำการบ้านเสร็จแล้ว'],['She has not arrived yet.','เธอยังมาไม่ถึง'],['Have you ever seen a whale?','เธอเคยเห็นวาฬไหม?']],
 tips:['He/She/It ใช้ has ส่วน I/You/We/They ใช้ have','กริยาต้องเป็น V3 ไม่ใช่ V2 และอย่าสับสนกับเวลาที่จบแล้วชัดเจน เช่น yesterday'],
 memory:'have/has + V3 = เคย / แล้ว / ยังเกี่ยวกับตอนนี้',source:['present-perfect-a.webp'],
 quiz:[['She ___ finished her lunch.',['have','has','had','is'],1,'she ใช้ has'],['I have ___ my book.',['lose','lost','losing','loses'],1,'lost เป็น V3 ของ lose'],['Have you ___ been to Chiang Mai?',['yet','ever','ago','last'],1,'ever ใช้ถามประสบการณ์'],['He hasn’t done it ___.',['yesterday','yet','ago','last'],1,'yet มักใช้กับคำถามและปฏิเสธ'],['Which sentence fits Present Perfect?',['I saw her yesterday.','I have seen that movie.','I am watching now.','I will watch tomorrow.'],1,'have seen เป็น Present Perfect']]
},
{
 id:'present-perfect-continuous',order:4,group:'present',icon:'⏳',title:'Present Perfect Continuous',thai:'ปัจจุบันสมบูรณ์กำลังกระทำ',short:'เริ่มแล้ว • ยังทำต่อ',hook:'เริ่มก่อนหน้านี้ + ยังทำต่อถึงตอนนี้',tag:'เน้นระยะเวลาและความต่อเนื่องของการกระทำ',
 formula:{yes:'S + have/has been + V-ing',no:'S + have/has not been + V-ing',ask:'Have/Has + S + been + V-ing ?'},
 usage:['กิจกรรมเริ่มในอดีตและยังดำเนินต่อเนื่อง','เน้นว่าใช้เวลาทำมานานเท่าไร','อาจใช้กล่าวถึงกิจกรรมที่เพิ่งหยุดและมีผลในปัจจุบัน'],
 signals:['for','since','all day','recently','lately','how long'],
 examples:[['I have been studying for two hours.','ฉันเรียนมาเป็นเวลา 2 ชั่วโมงแล้ว'],['She has been working since morning.','เธอทำงานมาตั้งแต่เช้า'],['Have you been waiting long?','เธอรอมานานไหม?']],
 tips:['ต้องมี been และ V-ing ไม่ใช่ V3','for = ช่วงเวลา เช่น for two hours; since = จุดเริ่มต้น เช่น since Monday'],
 memory:'มี BEEN + ING เมื่ออยากเน้นว่า “ทำต่อเนื่องมานาน”',source:['present-perfect-continuous-a.webp','present-perfect-continuous-b.webp'],
 quiz:[['He has been ___ for an hour.',['read','reads','reading','readed'],2,'been ตามด้วย V-ing'],['I ___ been waiting since noon.',['am','have','was','had'],1,'I ใช้ have been'],['Which one shows a starting point?',['for two days','since Monday','all day','for a week'],1,'since ตามด้วยจุดเริ่มต้น'],['She has ___ studying.',['be','being','been','being a'],2,'โครงสร้าง have/has been + V-ing'],['Which sentence stresses duration?',['I study.','I have been studying for hours.','I studied yesterday.','I will study.'],1,'เน้นระยะเวลาที่ทำต่อเนื่อง']]
},
{
 id:'past-simple',order:5,group:'past',icon:'📜',title:'Past Simple',thai:'อดีตธรรมดา',short:'จบแล้ว • ในอดีต',hook:'เกิดขึ้นแล้ว และจบแล้วในอดีต',tag:'เล่าเหตุการณ์ที่เกิดและสิ้นสุดในอดีต',
 formula:{yes:'S + V2',no:'S + did not + V1',ask:'Did + S + V1 ?'},
 usage:['เหตุการณ์ที่เกิดและจบไปแล้ว','เหตุการณ์ต่อเนื่องกันในอดีต','นิสัยในอดีตที่ตอนนี้ไม่ทำแล้ว'],
 signals:['yesterday','last week','ago','in 2020','when I was young'],
 examples:[['I visited my aunt yesterday.','ฉันไปเยี่ยมป้าเมื่อวาน'],['He did not go to school.','เขาไม่ได้ไปโรงเรียน'],['Did you see the movie?','เธอได้ดูภาพยนตร์เรื่องนั้นไหม?']],
 tips:['ประโยคบอกเล่าใช้ V2; กริยาปกติเติม -ed แต่คำไม่ปกติต้องจำ','หลัง did / didn’t ใช้ V1 เสมอ เช่น did go ไม่ใช่ did went'],
 memory:'เห็น YESTERDAY ให้นึกถึง V2',source:['past-simple-a.webp','past-simple-b.webp'],
 quiz:[['We ___ a movie yesterday.',['watch','watched','watching','watches'],1,'yesterday → Past Simple'],['Did he ___ home?',['went','go','gone','going'],1,'หลัง Did ต้อง V1'],['She ___ not call me last night.',['does','did','is','has'],1,'ปฏิเสธอดีตใช้ did not'],['The past form of see is ___.',['seed','saw','seen','sees'],1,'see → saw (V2)'],['What happened ___?',['tomorrow','now','yesterday','next year'],2,'yesterday คืออดีต']]
},
{
 id:'past-continuous',order:6,group:'past',icon:'📺',title:'Past Continuous',thai:'อดีตกำลังดำเนินอยู่',short:'กำลังทำ • ตอนนั้นในอดีต',hook:'กำลังทำอยู่ “ตอนนั้น” ในอดีต',tag:'เหตุการณ์กำลังดำเนินอยู่ในช่วงเวลาหนึ่งในอดีต',
 formula:{yes:'S + was/were + V-ing',no:'S + was/were not + V-ing',ask:'Was/Were + S + V-ing ?'},
 usage:['กำลังทำอยู่ ณ ช่วงเวลาหนึ่งในอดีต','สองเหตุการณ์กำลังเกิดพร้อมกันในอดีต','การกระทำที่กำลังดำเนินอยู่ถูกอีกเหตุการณ์เข้ามาแทรก'],
 signals:['while','when','at that time','at 8 p.m. yesterday','all night'],
 examples:[['I was reading at 8 p.m. yesterday.','ฉันกำลังอ่านหนังสือเมื่อวานเวลา 2 ทุ่ม'],['They were playing while I was cooking.','พวกเขากำลังเล่นขณะที่ฉันกำลังทำอาหาร'],['I was walking when it started to rain.','ฉันกำลังเดินตอนที่ฝนเริ่มตก']],
 tips:['I/He/She/It → was; You/We/They → were','เหตุการณ์ที่เข้ามาขัดจังหวะมักใช้ Past Simple เช่น started'],
 memory:'ภาพเหตุการณ์ในอดีตกำลังเล่นอยู่ = was/were + ing',source:['past-continuous-a.webp','past-continuous-b.webp'],
 quiz:[['I ___ sleeping at 10 last night.',['am','was','were','have'],1,'I ใช้ was ใน Past Continuous'],['They ___ playing when it rained.',['is','are','was','were'],3,'they ใช้ were'],['When Dad called, I was ___.',['study','studied','studying','studies'],2,'was + V-ing'],['Which word can introduce two actions happening together?',['while','tomorrow','yesterday','yet'],0,'while ใช้ขณะสองเหตุการณ์เกิดพร้อมกัน'],['He was reading when the phone ___.',['ring','rang','rung','rings'],1,'เหตุการณ์แทรก ใช้ V2: rang']]
},
{
 id:'past-perfect',order:7,group:'past',icon:'⌛',title:'Past Perfect',thai:'อดีตกาลสมบูรณ์',short:'อดีต • ก่อนอดีต',hook:'เหตุการณ์หนึ่งเกิด “ก่อน” อีกเหตุการณ์ในอดีต',tag:'เปรียบเทียบสองเหตุการณ์ในอดีตว่าอะไรเกิดก่อน',
 formula:{yes:'S + had + V3',no:'S + had not + V3',ask:'Had + S + V3 ?'},
 usage:['พูดถึงเหตุการณ์ที่เกิดก่อนอีกเหตุการณ์หนึ่งในอดีต','บอกว่าสิ่งใดเสร็จสิ้นก่อนจุดเวลาในอดีต','บอกลำดับก่อน–หลังให้ชัดเจน'],
 signals:['before','after','by the time','already','earlier','when'],
 examples:[['I had left home before it rained.','ฉันออกจากบ้านไปแล้วก่อนฝนจะตก'],['She had studied before the exam began.','เธออ่านหนังสือแล้วก่อนสอบเริ่ม'],['Had you eaten before you came?','เธอกินอาหารแล้วหรือยังก่อนที่เธอจะมา?']],
 tips:['ต้องมี had + V3 (ไม่ใช่ had + V2)','ใช้เมื่อมีจุดอ้างอิงในอดีตว่าเกิดก่อนอะไร ไม่ใช่ใช้แทน Past Simple ทุกครั้ง'],
 memory:'มีอดีตสองเรื่อง เรื่องที่เกิดก่อน = HAD + V3',source:['past-perfect-a.webp'],
 quiz:[['She ___ left before we arrived.',['has','have','had','was'],2,'เกิดก่อนอีกเหตุการณ์ในอดีต → had'],['I had ___ my homework.',['finish','finishing','finished','finishes'],2,'had ต้องตามด้วย V3'],['By the time I came, they ___ eaten.',['have','has','had','are'],2,'จบก่อนจุดเวลาในอดีต'],['Which event happened first? “I had left before it rained.”',['It rained.','I left.','Both now.','Tomorrow.'],1,'had left บอกว่าออกไปก่อน'],['Negative Past Perfect is ___.',['hadn’t + V3','didn’t + V3','hasn’t + V2','isn’t + V-ing'],0,'รูปปฏิเสธ had not + V3']]
},
{
 id:'past-perfect-continuous',order:8,group:'past',icon:'🕰️',title:'Past Perfect Continuous',thai:'อดีตสมบูรณ์กำลังดำเนินอยู่',short:'ต่อเนื่อง • ก่อนจุดในอดีต',hook:'ทำต่อเนื่องมาแล้ว ก่อนอีกเหตุการณ์ในอดีต',tag:'เน้นระยะเวลาก่อนอีกเหตุการณ์หนึ่งในอดีต',
 formula:{yes:'S + had been + V-ing',no:'S + had not been + V-ing',ask:'Had + S + been + V-ing ?'},
 usage:['การกระทำดำเนินต่อเนื่องมาระยะหนึ่งก่อนเวลาในอดีต','เน้นว่าทำมาเป็นเวลานานเท่าไร ก่อนเหตุการณ์หนึ่งจะเกิด','ใช้ร่วมกับเหตุการณ์ใน Past Simple บ่อยครั้ง'],
 signals:['for','since','all day','before','when'],
 examples:[['I had been studying for two hours before he came.','ฉันเรียนต่อเนื่องมาสองชั่วโมงก่อนที่เขาจะมา'],['They had been waiting when the bus arrived.','พวกเขารอมาก่อนรถบัสมาถึง'],['Had she been working long before lunch?','เธอทำงานมานานก่อนพักกลางวันหรือไม่?']],
 tips:['สูตรต้องครบ had been + V-ing','อย่าสับสนกับ Past Perfect: had + V3 เน้นว่าเสร็จแล้ว; had been + V-ing เน้นต่อเนื่อง'],
 memory:'อดีตก่อนอดีต + ทำต่อเนื่อง = HAD BEEN + ING',source:['past-perfect-continuous-a.webp'],
 quiz:[['They had been ___ for an hour.',['wait','waiting','waited','waits'],1,'had been + V-ing'],['He ___ been running before it rained.',['have','has','had','is'],2,'อดีตต่อเนื่องก่อนอีกอดีต ใช้ had'],['Choose the correct form.',['had been work','had worked-ing','had been working','have been worked'],2,'ต้องมี had been + V-ing'],['Which best emphasizes duration before a past event?',['I worked.','I had been working for hours.','I will work.','I work daily.'],1,'เน้นระยะเวลาที่ทำก่อนจุดในอดีต'],['Which is a duration expression?',['for three hours','tomorrow','next year','now'],0,'for three hours = ระยะเวลา']]
},
{
 id:'future-simple',order:9,group:'future',icon:'🚀',title:'Future Simple',thai:'อนาคตเรียบง่าย',short:'คาดการณ์ • จะทำ',hook:'WILL + V1 = จะทำในอนาคต',tag:'คาดการณ์ ตัดสินใจทันที ให้สัญญา หรือเสนอช่วย',
 formula:{yes:'S + will + V1',no:'S + will not (won’t) + V1',ask:'Will + S + V1 ?'},
 usage:['คาดการณ์เหตุการณ์ในอนาคต','ตัดสินใจทันทีขณะพูด','สัญญาหรือเสนอความช่วยเหลือ'],
 signals:['tomorrow','next week','soon','later','in the future'],
 examples:[['I will visit my grandmother tomorrow.','ฉันจะไปเยี่ยมคุณยายพรุ่งนี้'],['I won’t be late again.','ฉันจะไม่มาสายอีก'],['Will you help me?','เธอจะช่วยฉันไหม?']],
 tips:['หลัง will ใช้ V1 ไม่เติม s และไม่เปลี่ยนเป็น V2','อย่าสับสนกับ be going to ซึ่งมักใช้เรื่องมีแผนหรือหลักฐานมาก่อน'],
 memory:'WILL + V1 = จะทำ / จะช่วย / จะสัญญา',source:['future-simple-a.webp'],
 quiz:[['I ___ help you with the bag.',['will','am','was','have'],0,'ข้อเสนอช่วยเหลือ ใช้ will'],['She will ___ tomorrow.',['goes','went','go','going'],2,'หลัง will ใช้ V1'],['They ___ come next week.',['will','were','did','have'],0,'next week เป็นอนาคต'],['Which is correct?',['Will she comes?','Will she come?','Does she will come?','She will coming.'],1,'Will + S + V1?'],['I think it ___ rain tomorrow.',['was','will','has','does'],1,'คาดการณ์ในอนาคต']]
},
{
 id:'future-continuous',order:10,group:'future',icon:'🛸',title:'Future Continuous',thai:'อนาคตกำลังดำเนินอยู่',short:'กำลังทำ • เวลาในอนาคต',hook:'ณ เวลาในอนาคต กำลังทำอยู่',tag:'บทเสริมจากภาพรวม 12 Tenses',supplement:true,
 formula:{yes:'S + will be + V-ing',no:'S + will not be + V-ing',ask:'Will + S + be + V-ing ?'},
 usage:['การกระทำที่จะกำลังดำเนินอยู่ ณ เวลาในอนาคต','ใช้พูดถึงกิจกรรมที่คาดว่าจะเกิดขึ้นช่วงเวลานั้น'],
 signals:['at this time tomorrow','at 8 p.m. tomorrow','this time next week'],
 examples:[['I will be reading at 8 p.m. tomorrow.','พรุ่งนี้สองทุ่มฉันจะกำลังอ่านหนังสือ'],['She will be studying tomorrow evening.','พรุ่งนี้เย็นเธอจะกำลังอ่านหนังสือ'],['Will they be playing at noon?','ตอนเที่ยงพวกเขาจะกำลังเล่นอยู่ไหม?']],
 tips:['ต้องมี will be และตามด้วย V-ing','เน้นสิ่งที่กำลังดำเนินอยู่ในอนาคต ไม่ใช่แค่จะทำ'],
 memory:'ภาพอนาคตที่กำลังเล่นอยู่ = WILL BE + ING',source:['tenses-overview.webp'],
 quiz:[['At 8 tomorrow, I will be ___.',['study','studying','studied','studies'],1,'will be + V-ing'],['Which is Future Continuous?',['I will eat.','I ate.','I will be eating.','I am eating.'],2,'will be eating'],['They ___ be playing at noon.',['will','are','were','had'],0,'Future Continuous เริ่มด้วย will'],['Which phrase points to a future time in progress?',['now','yesterday','at this time tomorrow','last year'],2,'เป็นเวลาในอนาคต'],['She will not be ___ tomorrow morning.',['work','worked','working','works'],2,'ปฏิเสธก็ใช้ V-ing']]
},
{
 id:'future-perfect',order:11,group:'future',icon:'🎯',title:'Future Perfect',thai:'อนาคตสมบูรณ์',short:'จะเสร็จ • ก่อนเวลาที่กำหนด',hook:'จะทำเสร็จแล้ว ก่อนจุดหนึ่งในอนาคต',tag:'บทเสริมจากภาพรวม 12 Tenses',supplement:true,
 formula:{yes:'S + will have + V3',no:'S + will not have + V3',ask:'Will + S + have + V3 ?'},
 usage:['กล่าวถึงสิ่งที่จะเสร็จก่อนจุดเวลาในอนาคต','เน้นผลลัพธ์ที่จะสำเร็จภายในเวลาที่กำหนด'],
 signals:['by tomorrow','by next week','by the time'],
 examples:[['I will have finished my homework by 8 p.m.','ฉันจะทำการบ้านเสร็จก่อนสองทุ่ม'],['By Friday, we will have finished the project.','ภายในวันศุกร์พวกเราจะทำโครงงานเสร็จ'],['Will she have left by noon?','เธอจะออกไปแล้วก่อนเที่ยงไหม?']],
 tips:['สูตรคือ will have + V3 ไม่ใช่ will has','by หมายถึงไม่ช้ากว่าจุดเวลานั้น'],
 memory:'BY + เวลาอนาคต → WILL HAVE + V3',source:['tenses-overview.webp'],
 quiz:[['By noon, I will have ___ lunch.',['eat','eating','eaten','eats'],2,'หลัง will have ใช้ V3'],['Which is Future Perfect?',['I have finished.','I will have finished.','I will finish.','I had finished.'],1,'will have + V3'],['By tomorrow, they ___ have left.',['has','will','had','are'],1,'ใช้ will have'],['Future Perfect usually points to ___.',['a deadline in the future','yesterday only','a habit','now'],0,'เน้นเสร็จก่อนกำหนดในอนาคต'],['She will have ___ by Friday.',['arrived','arrive','arriving','arrives'],0,'arrived เป็น V3']]
},
{
 id:'future-perfect-continuous',order:12,group:'future',icon:'🌌',title:'Future Perfect Continuous',thai:'อนาคตสมบูรณ์กำลังดำเนินอยู่',short:'ทำต่อเนื่อง • ครบเวลาในอนาคต',hook:'ทำต่อเนื่องมาจนครบช่วงเวลาในอนาคต',tag:'บทเสริมจากภาพรวม 12 Tenses',supplement:true,
 formula:{yes:'S + will have been + V-ing',no:'S + will not have been + V-ing',ask:'Will + S + have been + V-ing ?'},
 usage:['เน้นระยะเวลาที่กิจกรรมจะดำเนินต่อเนื่องมาถึงจุดหนึ่งในอนาคต','มักใช้ระบุระยะเวลาด้วย for'],
 signals:['for','by next month','by the time','by next year'],
 examples:[['By next month, he will have been working here for five years.','เดือนหน้าเขาจะทำงานที่นี่ต่อเนื่องครบห้าปี'],['By 6 p.m., I will have been studying for three hours.','เมื่อถึงหกโมงเย็น ฉันจะเรียนต่อเนื่องครบสามชั่วโมง'],['Will she have been waiting for long by then?','เมื่อถึงตอนนั้น เธอจะรอมานานแล้วไหม?']],
 tips:['โครงสร้างต้องครบ will have been + V-ing','เน้นระยะเวลาต่อเนื่อง จึงต่างจาก Future Perfect ที่เน้นผลสำเร็จ'],
 memory:'WILL HAVE BEEN + ING = ทำต่อเนื่องจนถึงเวลาอนาคต',source:['tenses-overview.webp'],
 quiz:[['By noon, I will have been ___ for hours.',['work','worked','working','works'],2,'will have been + V-ing'],['Which is correct?',['will been working','will have been working','will has been work','will have working'],1,'โครงสร้างครบ will have been + ing'],['It emphasizes ___.',['duration until a future point','a habit now','one past action','a question only'],0,'เน้นความต่อเนื่องจนถึงอนาคต'],['They will ___ been playing for two hours by 5.',['has','have','had','are'],1,'will have been'],['Which time phrase fits best?',['last night','yesterday','by next month','ago'],2,'จุดเวลาในอนาคต']]
}
];

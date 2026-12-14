// Each hotspot has a label, rectangle centre, dimensions, approach point and script.
const scenes=[
['field','Reed flats','05.46',[380,302],[
['Field worker',602,210,46,87,558,253,'worker'],['Lunch tin',90,386,38,32,144,394,'tin'],['Abandoned car',100,159,120,67,140,207,'car'],['Waterline',157,314,79,44,230,285,'pool'],['Foundry',345,65,84,38,350,175,'works'],['Handcart',656,231,55,47,621,272,'cart'],['Road sign',721,160,52,55,670,165,'sign']]],
['depot','East loop','06.08',[393,357],[
['Field road',37,364,55,42,63,331,'back'],['Mechanic',117,220,48,116,161,281,'mechanic'],['Newsstand',54,183,71,77,128,300,'papers'],['Timetable',223,235,60,78,278,313,'board'],['Bench',192,390,193,58,161,332,'bench'],['Collector poles',396,69,85,42,385,230,'poles'],['Conductor',583,191,47,102,551,267,'conductor'],['Board trolleybus',635,177,49,118,629,268,'bus']]],
['ride','Line seven','06.21',[0,0],[
['Headphones',250,201,133,144,0,0,'girl'],['Punched ticket',183,375,65,64,0,0,'ticket'],['Rain on glass',88,175,105,143,0,0,'window'],['Signal a stop',486,132,70,68,0,0,'bell'],['Morning paper',685,200,104,144,0,0,'reader']]],
['home','Linden Court','06.54',[338,356],[
['Swing',138,201,57,65,169,255,'boy'],['Parked car',108,347,148,65,245,325,'auto'],['Empty bench',293,221,68,44,299,262,'seat'],['Chalk squares',424,339,81,76,377,343,'chalk'],['Laundry day',632,230,48,112,592,300,'neighbor'],['Pigeons',611,345,62,43,555,349,'birds'],['Entry notices',511,163,32,50,478,271,'notices'],['Blue door',553,174,40,81,533,278,'door']]]
]
const names=['Dren　 /　 You','Milva　 /　 Field worker','Maren　 /　 Mother','Olska　 /　 Conductor','Branik　 /　 Mechanic','Sveya　 /　 Passenger','Voren　 /　 Retired printer','Davra　 /　 Upstairs','Tivik　 /　 Second floor']
function objective(){
return [
s.flats?'Follow the arrow to East Loop.':'Ask the field worker where you are.',
!s.map?'Read the timetable.':!s.fare?'Ask the conductor about your fare.':'Board the trolleybus through the front door.',
!s.stop?'Find your stop. Ask a passenger.':s.mile===2?'Signal for Linden Court.':'Watch the passing streets through the window.',
!s.entry?'Check the notices by the blue door.':!s.code?'Ask a neighbour about the lock.':'Open the blue door.'
][s.loc]}
const ask=(text,options)=>({text,options})
const mark=(key,text)=>()=>note(key,text)
const go=n=>()=>travel(n)
const scripts={
wake:()=>[
'There is a little lake where your ear was. Grass slowly straightens in the shape of your head.',
'The first time you try to get up, the horizon goes with you. The second time it stays put.',
'0|Dren Vaskel. Veshna. Keldren…|Dren Vaskel. Morning. Home…',
'Your name, the time of day, the place you want to be. A respectable start. Something in your breast pocket vibrates once and gives up.',
()=>toast('Click ground to walk　 •　 Click a glint to investigate')],
pocket:()=>[
'A tram token from a city that no longer has trams. Two smooth pumpkin seeds. A key with a patch of blue nail varnish. You rub it against your thumb.',
'Behind the lining a stiff piece of paper has worked its way down as far as the hem. You chase it round your body like a dog.',
'SEPARATION PAYMENT　 /　 Velska Electrical Works. Your signature runs uphill across a carbon copy. Under “years of continuous service” somebody has typed seventeen, crossed it out and put sixteen.',
ask('There is something written on the back.',{
'Hold it up to the light.':['A diagram in your own hand. Four circles arranged like the burners on a stove. The bottom left one has a small, emphatic cross.', 'Your father drew the same diagram every time the landlord changed a fuse. You can see his hands in the way you make a cross.'],
'Fold it small.':['A square, a smaller square. One last fold with the nail of your thumb. You could swallow it without water.']
}),mark('slip','Sixteen years at the Works. Yesterday was my last shift.')],
worker:()=>s.tin&&!s.returned?[
'1|Vrinka! Savra threl, dravik.|My tin! Give it here, coat.',
'She undoes both catches with the heel of her palm. She looks under the bread, then under the paper that the bread was wrapped in.',
ask('Her mouth tightens.',{
'I didn’t open it.':['1|Shtevra mel. Zhirki dvelek.|I know. Both hinges still squeal.','She opens and shuts it so you can hear. A thin little harmony.'],
'What’s missing?':['1|Brevnik. Sova raskel an mireth.|A note. My husband puts one in when he packs it.']
}),
'She licks a finger and runs it over the inside of the lid. A wet square of paper comes away.',
'1|“Kresha ven talvi.” Hesh. Kresha ven talvi.|“The tap is dripping.” Ha. The tap is dripping.',
'0|Sovek breth?|A love letter?',
'1|Trevna sorvi. Mel zhenka krest.|Third one this week. He wants me to bring a washer.',
'She tears the heel off the loaf. You eat it standing shoulder to shoulder, looking into the rain. Your hands stop shaking before you finish.',
mark('returned','Milva got her tin. A heel of bread settled my stomach.'),
()=>s.flats?[]:directions()]:s.flats?[
'1|Vrinka resh? Tulvi zorra, velken shrav.|Seen a red tin? I felt the cart jump by the water.',
ask('She has a boot on the shovel again.',{'Ask why she works alone.':milva,'Let her get on.':[]})]:[
'1|Veshna, dravik. Zelka thren morvi?|Morning, coat. Is there anybody in there?',
ask('The woman turns a clod with the economical violence of someone making a bed.',{
'Ask how long you’ve been here.':['0|Shorvi mel thren?|How long have I been here?','1|Shorvi? Pelnik drev, pelnik zel. Tovra ulkesh.|Long enough for the milk van to pass twice. He put his hazards on for you.','1|Mel drašta. Shravnik vrenka thov.|I waved him on. The van makes the bank crumble.'],
'Pretend you were looking for something.':['0|Mel ravka… kelvich.|I’m looking for… my key.','1|Kelvich tul dravik. Treshnik, shalva, kelvich.|It’s in your coat. Loose change, a cough and a key.','1|Dravik ghrevi. Mel velka.|Your coat jingles. I’ve got ears.'],
'Admit you don’t remember.':['0|Zhra mel. Shavri nol.|I’m afraid I’ve lost last night.','1|Klivra thren. Veshna birka.|Leave it there. The morning’s expensive enough.','She pushes her scarf higher with the back of her wrist. A soil print, dark as an eyebrow.']
}),...directions(),
'1|Vrinka resh, dravik. Veldra min. Shrav ven tulvi.|Red lunch tin, coat. Mine. Might be down by the water.',
ask('A fine net of roots dangles from the blade.',{'What are you digging for?':milva,'Thank her and go.':['0|Savel, Milva.|Thank you, Milva.']})],
tin:()=>s.tin?[s.returned?'Only two neat grooves remain in the mud. The cart has a very narrow wheelbase.':'The tin knocks against your knee. Show it to the woman by the cart.']:[
'Vermilion under the reeds. A rectangular tin with two brass catches, the kind sold with biscuits inside when there were still biscuits to spare.',
'There’s an M scratched into the lid, then another M with a much more confident hand. Under both, a fish.',
ask('The water is slowly claiming it.',{
'Lift it out by the wire.':['A mouthful of brown water spills from under the rolled lip. The catches have held. Something inside moves a centimetre and stops.',mark('tin','A red lunch tin by the ditch. Show it to the field worker.')],
'Leave it where it is.':['A drop hits the lid. For one second you are standing in a kitchen, waiting for the kettle.']
})],
car:()=>[
'Mint green under a crust of orange. The passenger door has gone pale where generations of people have rested an elbow.',
'Someone has tucked a folded jacket over the steering wheel to protect it from the sun. The roof has been missing for years.',
ask('The glove box hangs open.',{
'Look for a map.':['A district motoring atlas, solid with damp. The only page that comes loose is the one with the distances between cities.','Velska to the sea, 308 kilometres. In school you used to divide it by your walking speed. Twelve days if you brought enough cheese.'],
'Look in the mirror.':['Half a face. There is a piece of white confetti stuck to the wet line of your cheek.','You peel it off. A punched paper disc, the exact diameter of the holes in a time card. It comes apart like an aspirin.']
}),
'A square of upholstery has been cut neatly out of the seat. The same green as the patch on the woman’s cart.'],
pool:()=>[
'Little oil rainbows break against your shoes. Below the skin of the water a beetle is methodically rowing upside down.',
ask('Your mouth tastes like a pocket full of screws.',{
'Wash your face.':['Your hands go numb first. The cold travels up the two thin bones in each arm and meets behind your eyes.','For a moment you remember the washroom at the Works. Everyone taking his wedding ring out of his mouth and putting it back on after the shift.'],
'Watch the reflection.':['The chimneys ripple in the water. Three of them. Two red, one striped. You know which one has a nest.','The beetle finds the edge of a leaf and sets the world the right way up.']
})],
works:()=>[
'Three stacks. The nearest still has your initials on the foot of the ladder, under six coats of municipal red.',
'At six the hooter should go. People time eggs by it in the flats. Your mother used to lift the receiver and hold it out of the kitchen window if you overslept.',
'You wait through what feels like six. A lorry coughs on the bypass. The space after it is enormous.',
ask('A light travels along the roof.',{
'Count the windows.':['Eight for winding. Six for varnish. Three with frosted glass for accounts. The last two were bricked up after the winter the river froze solid.','The light is a man in a reflective jacket. He is taking the letters off the building, starting at the wrong end.',mark('roof','Someone is dismantling the sign at the Works.')],
'Look away.':['You pretend to be interested in a crow until the crow leaves.']
})],
cart:()=>[
'An enamel mug, a coil of twine, a green vinyl patch sewn on with fishing line. Beneath the sacking something shifts.',
'1|Krelki. Vezha krelki. Shath an volvek.|Frogs. Little frogs. I take them over the road.',
'0|Drev an drev?|Every time?',
'1|Vren shorva. Krelki nol.|The lorries have all day. Frogs don’t.',
'She tips the mug toward you. Two gold hemispheres examine you from the bottom. You tip your head back.'],
sign:()=>!s.flats?['The paint has peeled away in the shape of a country you don’t recognise. The arrow remains. Ask the woman which way it points.']:[
'EAST LOOP　 /　 1.2 km. Under the arrow a strip of stamped metal carries the little winged wheel of the city transport company.',
'You remember being tall enough to reach this sign on your father’s shoulders. It was straight then. Or one of you was.',
ask(s.tin&&!s.returned?'The lunch tin swings at your side.':'A trolley pole flashes beyond the bend.',{'Walk to the terminus.':go(1),'Stay in the field.':[]})],
back:()=>[ask('The road bends back toward the flats. Rain is beginning to fill your footprints.',{'Walk back to the field.':go(0),'Stay here.':[]})],
phone:()=>s.call?[s.honest?'Last outgoing call　 /　 Maren. You can still hear her spoon going round in the glass.':s.quiet?'You turned the ringer off. Her number is still there, black on the little green screen.':'Last outgoing call　 /　 Maren. You let her think you were at work.']:
['MISSED CALL　 /　 MAREN　 /　 04.13<br>One bar of charge. The green button has worn down to a smooth white hollow.',
ask('Your mother only rings before five if something has happened. Or if she thinks something has happened.',{
'Call her back.':callMother,
'Turn off the ringer for the morning.':['The tiny drawing of a bell acquires a diagonal line. It took three menus to do that.',()=>{s.quiet=true;note('call','I chose to leave Mother’s call unanswered.')}],
'Decide later.':[]
})],
mechanic:()=>[
'4|Kezh ven drah. Brevnik?|Stand to windward. Cigarette?',
ask('He offers an empty packet. There’s a single cigarette tucked behind his ear.',{
'Point to his ear.':['4|Threl? Sernik. Vesha mel shalven.|That? A spare part. I gave up this morning.','He transfers it carefully to the other ear.'],
'Show him your shaking hands.':['4|Melnor klivri. Rezha thumbri an valk.|I used to get that. Press your thumb into your palm.','You try it. It gives the trembling a smaller room to live in.']
}),
'4|Vaskel? Branik. Teshna, shavri morvek.|Vaskel? It’s Branik. We shared a locker, you animal.',
'His moustache used to be much wider. That is how you place him. Two copper wires beginning under the nose and finishing somewhere near the ears.',
ask('He rubs a speck off your lapel.',{
'Ask what happened last night.':lastNight,
'Ask how he got out of the Works.':['4|Kezh mel? Trelvi ven drozh. Mel shivka threl.|Got out? They sold the repair shop. I was in it.','4|Drev thren, drev thren. Nesh arka dravik.|Same floor, same hours. New name on the coat.','He shows you the ghost of a winged wheel under the transport company patch.','4|Zheltik mel brevi. Raska throv, Dren?|I could put your name down. Can you still wind a motor?',ask('He takes a stub of blue pencil from behind the other ear.',{'Give him your number.':['He writes it on the inside of the empty cigarette packet and tucks it deep into his shirt.',mark('job','Branik has my number for the repair shop.')],'Say you need a week.':['4|Velka sorvi. Keshna turel.|Take two. We’ve got no copper.']})]
}),
'4|Olska drevnik. Savel an shalvi.|Olska’s on today. Be nice to her.',
'He looks at the cigarette in your reflection in the kiosk glass. It is still behind his ear.'],
papers:()=>[
'A sun-bleached woman in a space helmet promises a future with more dairy products. Under her chin the day’s papers are stacked in an uncut bundle.',
'LOCAL WORKS TO BECOME A PARK. In the photograph the river has been persuaded to flow in the opposite direction.',
ask('The corner of a notice protrudes from under the string.',{
'Read the small print.':['Industrial park. A small distinction. One hundred and forty serviced plots, room for freight access. The old clock tower will be preserved “subject to expressions of interest”.','Someone has written, in the margin, I AM INTERESTED IN THE CLOCK. Then a phone number with one digit too few.'],
'Check the vacancies.':['Night porter, own dog essential. Assistant to a gentleman who sells ornamental birds. Experienced winder, under thirty.','You do the arithmetic twice, as if one of the figures might feel sorry for you.']
})],
board:()=>[
'Water has got behind the glass. The lower half of the city is drowning, street by street, in a shallow brown tide.',
'Two services leave the loop. The 4 runs to the cemetery on Sundays. The 7 runs to the baths by way of the Works, Glass Bridge and Linden Court.',
'Your finger stops at the little green rectangle for the baths. Where was it you used to change for home?',
ask('A pencilled amendment crosses out the old residential spur.',{
'Trace the replacement route.':['Seven used to swing west before the water tower. Now it crosses the river first. Your district is the first stop after Glass Bridge.','Someone has drawn seven tiny fish under the bridge. One is swimming against the others.'],
'Read the service notice.':['Residents of the estate should alight immediately after Glass Bridge. The request bell must be pressed before the vehicle reaches the bakery.','At the bottom a passenger has added, What bakery? Beneath that, in a different hand, You can still smell it.']
}),mark('map','Line 7 crosses Glass Bridge before Linden Court. Ask Olska about boarding.')],
bench:()=>[
'Green paint comes away on the back of your trousers. The bench is wet enough to make sitting a commitment.',
'Carved into the slat between your knees are the words UNTIL THEY TURN THE LIGHTS OUT. Below them someone has kept a tally. Forty-one groups of five.',
ask('A memory arrives with the smell of hot insulation.',{
'Sit with it.':['Your first payday. You and Branik sat here while the shop steward counted the money a second time. Each of you had been issued half a month and a box of defective switches.','A girl in a white dress offered to buy the switches. Her father was building a house. You carried them all the way to her gate and forgot to ask her name.','A week later there was a light in the half-built house. You went home past it for months.'],
'Get up before the paint sets.':['A green fleck on your finger. You press it on the bench exactly where it came from.']
})],
poles:()=>[
'The two long poles take current from separate wires. One up, one back. The ceramic collars have gone the colour of tea.',
'You used to think they were feelers and that at night, when everyone was asleep, the buses came here to touch foreheads.',
'The left shoe hits a joint. A blue spark opens and closes. For a moment every wet thread on your sleeve has a shadow.'],
conductor:()=>!s.map?['3|Leshka ven thral. Veshna mel kelvi nol.|Board’s over there. I haven’t had my tea yet.']:s.fare?['3|Velka, dravik. Kesh an drev.|In you get, coat. Mind the step.']:[
'3|Threlvi? Shern ven raska. Brevik an kel.|Seven? Show me your fare. Have it ready at the door.',
'You have exactly enough for a child under twelve. The conductor follows the progress of each coin with professional sorrow.',
ask('She sighs through her nose.',{
'Offer the old tram token.':['0|Threlki ven raska?|Will this do?','3|Kravnik! Mel shova treshki.|A tram token! I used to swallow these.','She holds it between her teeth to demonstrate the hiding place.','3|Sova mel zbirka. Vesh an drev.|My husband collects them. We’ll call it even.',mark('token','Olska took the tram token for her husband.')],
'Admit you spent the fare.':['0|Raska mel zavri. Shavri vinnek.|I drank my fare last night.','3|Veshna, Dren. Mel velka shavri.|Morning, Dren. I could smell last night.','She lifts the flap of her change purse. A small photograph is pinned inside, a boy with ears like handles.','3|Sernik mel. Vaskel shova kelven.|My son. You taught him to solder.','3|Threl drev an mel. Nesh velka.|This one’s on me. We’re square.',mark('kind','I told Olska the truth. She remembered her son’s first soldering lesson.')]
}),
'Her punch comes down with the satisfaction of a judge’s stamp. She gives you a warm ticket from the bottom of the roll.',
mark('fare','Fare settled. Board at the front door.'),
ask('She keeps a finger on the ticket.',{'Ask what her son does now.':['3|Sernik? Shravik sovra. Krelki an tulvi.|My boy? He tests the water. Counts frogs in the drains.','3|Thren velka. Mel shavri nol.|He likes it. I don’t ask questions.'],'Tuck the ticket away.':[]})],
bus:()=>s.fare?[ask('The rubber edge of the folding door is warm. Once you leave the loop you won’t be coming back this morning.',{'Board the seven.':go(2),'Wait a little longer.':[]})]:['The conductor has one shoe planted on the step. '+objective()],
depart:()=>[
'The door folds the terminus in half. With a soft electric groan the trolleybus pulls itself clear of the kerb.',
'3|Threlvi. Krovna, Zhelmost, Lendri. Shirka ven drev.|Seven. Works, Glass Bridge, Linden Court. Ring before your stop.',
'You find a seat above a heater. A wet stripe slowly darkens the fabric where your head touches it. The woman across the aisle is listening to something with a very long introduction.',
()=>toast('Talk to passengers　 •　 Watch the window to travel')],
girl:()=>s.song?['She has both earphones on now. With her finger she draws a rectangle on the misted glass and wipes out one little window at a time.']:[
'She lifts one padded cup away from her ear. Underneath, the skin is pink and faintly ridged.',
'5|Vesh? Threlvi zenka?|Yes? Is this your seat?',
'0|Lendri kelven? Mel velka nol.|Linden Court? I don’t know where to get off.',
'5|Zhelmost, trev shirka. Kresha vren, velka?|After Glass Bridge, ring. Hear the dripping?',
'You do. A regular drop of water on metal, then a soft knock. It comes from the headphones.',
ask('She offers you the loose earphone.',{
'Listen.':['On the tape a door opens. Someone walks down a corridor in very hard shoes. A man clears his throat with great ceremony. There is a laugh you recognise as your own.','0|Krovna? Zhelven drenki?|The Works? The winding room?','5|Sovel mel drevnik. Shavri kresha ven zhel.|My father was night watchman. That’s the leak over his desk.','5|Shorvi trelka. Krovna shavri nol.|Forty minutes. Then there won’t be any more of it.','A drawer slides out. You know before it comes that a spoon is going to fall. The little crash is so exactly right that your eyes sting.',mark('heard','Sveya recorded the winding room. I knew when the spoon would fall.')],
'Ask what she’s recording.':['5|Keldri shavren. Velka morvi. Trelka ven sorvi.|Rooms that are going. Their sound. One tape a week.','5|Shirka, kresta, zelnik. Drevi nol.|Bells, taps, the buzz of a light. No music.','She shows you a case labelled MUNICIPAL SWIMMING POOL, EMPTY. A tiny blue swimmer has been added in ballpoint.']
}),
'5|Dren Vaskel? Sovel shalva thren.|Dren Vaskel? Dad used to do your cough.',
'Her imitation is unkind, accurate and followed by a little bow.',
mark('song','Sveya’s father kept watch at the Works.'),stopNote()],
reader:()=>s.print?['6|Shirka ven Zhelmost. Mel trevna shalven.|Ring after the bridge. I’m going right to the end.']:[
'He folds the paper exactly along a column rule. One half of the mayor is left looking out across the aisle.',
'6|Lendri? Zhelmost trev. Shirka, dravik.|Linden Court? Just past Glass Bridge. Ring, coat.',
'0|Mel drovka Lendri?|How did you know where I’m going?',
'6|Kelvich blau. Davra shivka. Velka mel.|Blue on your key. Davra’s work. I know it.',
'He pulls out a key the colour of a summer sky. For a moment the two of you are holding matching keys like newlyweds.',
ask('His finger rests on a photograph of the old factory clock.',{
'Ask about the paper.':['6|Shestka. Veshna brevi shestka.|Six. I printed six of these editions.','He shows you the date. Six mornings printed on the same piece of paper, one above the other, in minutely different shades of black.','6|Shern shivka. Brevnik mel valka.|Testing the register. I kept one for myself.','On the bottom layer a football team is still celebrating a promotion it lost on appeal. A wedding has been printed across the goalkeeper’s chest.'],
'Ask whether he remembers your father.':['6|Vaskel sovel? Threlka shivri. Drevna velka!|Old Vaskel? Fixed the presses. What an ear!','6|Kresha ven zhel. Sovel threk, shavri zel.|One bad bearing. He’d put his cheek to the side and go quiet.','The old man rests his face against the vibrating window. After a while you do the same. The cold is good for your head.','6|Threlvi shivka. Dren, zelvi?|This seven’s in good order. How about you?','Before you can answer he turns a page.']
}),
mark('print','Voren recognised Davra’s blue key paint.'),stopNote()],
ticket:()=>[
'Five little windows punched through recycled paper. The back is an advertisement for denture repairs while you wait.',
'The old test for luck. Add the first three digits of the serial number and compare them with the last three.<br><br><b>3　1　7　　 2　5　4</b>',
ask('You do it on your fingers under the seat.',{
'Eleven each. Keep it.':['Your father used to eat the lucky ones. He would offer half to your mother, who always declined and always watched until he swallowed.',mark('lucky','A lucky ticket. Two elevens.')],
'Leave it for the next person.':['You slip it into the crack in the seat where a child might find it. For the length of a block you feel absurdly rich.',mark('gift','I left a lucky ticket on the seven.')]
})],
window:()=>s.mile===0?[
'The outskirts recede at the speed of a man on a bicycle. In fact there is a man on a bicycle. You run level with him for three blocks.',
'He has a curtain rail balanced on his shoulder. At each junction it sways like the needle on a very large instrument.',
'The trolleybus accelerates. Suddenly the Works are right against the glass. You could put a hand out and punch in.',
s.roof?'The man on the roof has got as far as the K. The name now reads like a command to get started.':'A man on the roof is taking down the enamel letters. From here they look small enough to fit in the palm of a hand.',
ask('There is still time to look at your old window.',{
'Look straight in.':['Your blue mug is upside down on the sill where you left it. Behind it, a pale rectangle where the winding machine used to stand.','Two women in outdoor coats are measuring the floor with a yellow tape. One has taken off her shoes to stand on a chair.','You want to tell them about the broken leg. The chair holds.'],
'Follow the cyclist instead.':['He takes a side street and disappears behind a wall. A little silver length of rail keeps pace with you above the bricks until it too turns away.']
}),()=>{s.mile=1;note('passed','The Works are behind us. Look out again for the bridge.')}]:
s.mile===1?[
'First the sound changes. The wheels begin to beat out pairs of low notes, one for each joint in the bridge.',
'The river is high. The tops of the plane trees on the lower walk are just visible, neat little green islands with sparrows on them.',
'The glass in Glass Bridge was a roof over the pedestrian lane. Only the metal ribs remain. Sunlight divides your hands into strips.',
'3|Zhelmost. Lendri trev. Shirka, shirka!|Glass Bridge. Linden Court next. Ring for it!',
()=>{s.mile=2;note('stop','Glass Bridge. Signal at the front of the aisle for Linden Court.')}]:
['The river slips behind the warehouses. The driver’s hand hovers over the door switches. Signal at the front of the aisle.'],
bell:()=>s.mile<2?['Your hand hovers under the strip of rubber. There’s a long wet walk home from here. '+objective()]:[
'The bell makes a sound like a teaspoon striking a tooth. It turns out to be exactly the frequency of your headache.',
'3|Lendri! Dravik, kelvich!|Linden Court! Coat, your key!',
'It has slipped out through the hole in the lining. Three people point at the same patch of floor.',
ask('The key is warm from the heater. The doors fold back.',{'Get off at Linden Court.':go(3),'Stay by the door for a moment.':[]})],
notices:()=>[
'BLOCK 18　 /　 ENTRANCE B. The B is a loop of blue paint round an older letter. Your thumb fits the chip on the handrail.',
'The notice under the lamp is fresh enough to curl against its drawing pins. NEW ENTRY SYSTEM. Keys now operate the inner door only. For the code, see the tenants’ representative.',
'Below it somebody has written DAVRA IS HANGING OUT THE WASH. Below that, in a child’s hand, SHE CAN’T BE OUT THERE FOREVER.',
mark('entry','Entrance B. The blue key fits the inner door. Davra knows the new code.'),
ask('A smaller notice has been almost covered up.',{
'Lift the corner.':['PIANO AVAILABLE. THIRD FLOOR. IF YOU CAN GET IT DOWN THE STAIRS YOU CAN HAVE IT.','The phone number is your mother’s. She has been trying to give away that piano since you left school. This is the first time she has put it in writing.',mark('piano','Mother has advertised the piano downstairs.')],
'Let it curl.':[]
})],
neighbor:()=>s.code?['7|Drevik, nulvek, drevik, nesh. Dren!|Two, zero, two, one. Dren!','She says it in time to the snapping of the pegs.']: [
'7|Veshna, Dren. Dravik tulvi an zhel.|Morning, Dren. That coat’s wet right through.',
'She plucks a thread off the shoulder, inspects it and lets it blow away. A cigarette has burnt almost to the filter without leaving the corner of her mouth.',
ask('You used to hide from Davra on the stairs. She could tell by your feet what mark you’d got at school.',{
'Ask about the new lock.':['7|Shern kelven. Brevnik drev, brevik drev. Velka nol?|New lock. Two notices, two meetings. Didn’t you hear?','0|Mel shavri krovna.|I was at the Works.','7|Shavri, shavri. Veshna thren.|Yesterday, yesterday. Well, you’re here today.'],
'Ask whether Mother’s up.':[s.call&&!s.quiet?'7|Maren? Shirka trev, fresha thren.|Maren? After your call she went to put clean sheets on.':'7|Maren? Drevna threl. Veshna velka drevnik.|Maren? Up all night. Counting the first buses.','7|Mel shalva zelka. Maren shalva nol.|I told her to go to bed. She told me where to go.','She takes the cigarette out of her mouth to laugh.']
}),
'7|Drevik, nulvek, drevik, nesh. Kelven drevna shirka.|Two, zero, two, one. Press the bell twice.',
'0|Zhra drevna?|Why twice?',
'7|Nesh ven kelven. Nesh ven Maren.|Once for the lock. Once so Maren knows it’s you.',
mark('code','2021. Ring twice so Mother knows it’s me.'),
ask('A sheet balloons between you. Her voice comes from a great distance.',{
'Help fold the sheet.':['The corners find each other, first across three metres of wet concrete, then across one. The two of you step forward together.','7|Dren, velka. Mel shavri krovna drevnik.|Dren, listen. I heard about the Works yesterday.','7|Mel shalva Maren nol. Brevnik threl.|I haven’t told Maren. That’s your piece of news.','The last fold is the width of your forearm. She takes the parcel and rests her chin on it.',mark('fold','Davra kept the news to herself.')],
'Get out of her way.':['She traps a corner under her chin and finishes the fold alone.']
})],
boy:()=>[
'8|Dren! Velka thren. Kresh, kresh, shal.|Dren! Listen to this. Squeak, squeak, quiet.',
'The boy on the swing pumps his legs. On every third pass the bearing fails to squeal.',
ask('He looks at you with the seriousness of a junior engineer.',{
'Put your ear to the frame.':['The vibration is in the left support. You can feel it through your jaw. You used to watch your father do this to the side of a printing press.','0|Tivik, shivra tul zhel. Yevka trevnik.|Tivik, it’s rubbing on the collar. Needs a little oil.','8|Yevka mel. Shal trevnik… shalvi.|I’ve got oil. But the quiet bit… I like it.','He lets it go round again. The pause is quite musical.',mark('swing','Tivik wants to keep the silence every third swing.')],
'Count the silent passes.':['On the fifth silence a pigeon coos. On the sixth a window slides up. On the seventh the boy jumps off, lands badly and looks round to see if you noticed.','You look with sudden concentration at a cloud.','8|Savel, Dren.|Thanks, Dren.']
}),
'8|Davra kelven. Shirka drevna, mel velka.|Davra knows the code. I heard her ring twice.'],
auto:()=>[
'For a terrible second you think the car from the marsh has beaten you home. Same crooked grille. Same patch of rust like a map of the inland sea.',
'Then you see the knitted cover on the steering wheel. The man on five makes them while he listens to football. Every time the visitors score he changes colour.',
'Three new stripes. A difficult weekend.'],
seat:()=>[
'On this bench your mother taught you how to tell the hour by the shadow of the television aerial. It worked for one perfect August.',
'Then the family on the roof moved to a better flat and took the aerial with them.',
ask('The slats are almost dry.',{
'Sit for a minute.':['A saucepan lid rattles six floors up. A bathroom window fogs. Two radios play the same song a half-second apart.','You can tell exactly which family has forgotten to put the rubber feet back under the washing machine. Under the concrete, the ground softly dances.','For a whole minute nobody needs anything from you.'],
'Stand in the old shadow.':['Where noon used to fall, a thin grass has come up between the slabs.']
})],
chalk:()=>[
'A chalk city for one foot at a time. The rain has taken the numbers from the first two squares. The last square is marked HOME.',
ask('A flat stone waits just behind the line.',{
'Try the first jump.':['A little internal delay between the instruction and the leg. Then you are standing, absurd and magnificent, on one foot.','8|Drevik ven shal! Shal, Dren!|Two feet on the double! Both, Dren!','You put both feet down. The boy nods as if an old agreement has been honoured.',mark('jump','I can still do the first jump.')],
'Leave the stone for the children.':['You move it a finger’s width to the left. The next player will have a clearer shot.']
})],
birds:()=>[s.returned?'A crumb of Milva’s bread has lodged in the seam of your cuff. You shake it free.':'You find the two pumpkin seeds in your pocket and crack them between your teeth.',
'One pigeon takes everything. The other walks three indignant circles round a reflection of the lamp.',
'You know that walk. You have done it outside the pay office.'],
door:()=>!s.entry?['Your blue key comes up against a square of black glass. A fresh notice is pinned just to the left.']:!s.code?['Four blank places light up. Ask Davra by the laundry about the new lock.']:[
'Two, zero, two, one. You press the brass bell. The lock hums under your hand. A stairwell smell comes out to meet you, boiled linen, onions and the mineral breath of wet stone.',
ask('One ring opens the door. Two tells her who it is.',{
'Ring again. Let her know.':['Up on the third floor something heavy scrapes back. The kitchen chair with the short leg.',()=>{s.rang=true;return ending()}],
'Slip inside quietly.':['The door catches on the broken tile. You lift it a little, the way your father showed you.',()=>{s.rang=false;return ending()}]
})]
}
function directions(){return [
'0|Keldren mel Lendri. Zhova thren?|I live in Linden Court. Where am I?',
'1|Velsha. Krovna trev, tulvi ven drev. Milva mel.|Reed flats. Beyond the Works, this side of the water. I’m Milva.',
'1|Shrevnik ven thral. Threlvi an Lendri. Kelvich thren?|Arrow to the loop. Seven to Linden Court. Got your key?',
'You touch the blue fleck of nail varnish through the fabric. It is the only thing you own that has kept its shape.',
mark('flats','Reed flats. The arrow leads to East Loop. Milva lost a red tin near the water.')]}
function milva(){return [
'1|Shrav ven tulvi. Zelka kesh. Trelna velka?|Clearing the ditch. You hear that little whistle?',
'For a while you hear only the beating of an enormous heart. Then a thinner sound behind it. Water sucking at a pipe.',
'1|Shalvi trev, tulvi ven keldren. Tresh kelven.|When it stops the water goes into the houses. Three kitchens.',
'0|Tresh kelven. Milva nesh?|Three kitchens. Just you?',
'1|Nesh shivka. Drevik brevi.|One works. Two write letters.',
'She is smiling. It takes you a while to realise that the other two kitchens have been writing to the council on her behalf.']}
function lastNight(){return [
'4|Shavri? Dren, mel shirka thren trelvi.|Last night? Dren, I rang you seven times.',
'4|Krovna shal. Veshnik threl. Shrav an drev.|They shut the Works. We had a drink. You wanted a walk.',
'0|Mel shalva morvi?|Did I say anything?',
'4|“Keldren mel.” Drev an drev. “Keldren mel.”|“I’m going home.” Over and over. “I’m going home.”',
'He rubs rain off the end of his nose with a surprisingly clean handkerchief.',
'4|Keldren sovel thren, Velsha. Dren, shavri drev.|Your dad’s old place was out there, on the flats. Easy mistake.',
'The old place came down when they straightened the road. You had forgotten the address. Apparently your feet hadn’t.',
mark('old','Last night I walked to a house that came down twenty years ago.')]}
function stopNote(){return mark('stop','Ring after Glass Bridge. Watch through the window.')}
function callMother(){return [
'She picks up halfway through the first ring. A spoon is going round in a glass.',
'2|Dren? Kresha ven zhel. Mel shalva drevnik.|Dren? The tap’s doing it again. I called the caretaker.',
'0|Veshna, marvi. Shirka ven mel?|Morning, Ma. Did you mean to ring me?',
'2|Drevik shirka. Nesh ven kresha. Nesh ven Dren.|Two calls. One for the tap. One for Dren.',
'She waits. The spoon goes round and round. Every third turn it catches the lip.',
ask('There is a way of saying it that will make her laugh. You can’t remember how it goes.',{
'Tell her about the grass and the Works.':['0|Marvi. Krovna shal. Mel shavri tul Velsha.|Ma. They closed the Works. I slept out on the flats.',
'The spoon stops. You hear a small, fierce breath through the gap where her back tooth used to be.',
'2|Tulvi ven dravik? Keldren drev, Dren.|Is your coat wet? Come straight home, Dren.',
'0|Mel raska nol. Veshna nol.|I’ve got no money. No job in the morning.',
'2|Veshna thren. Raska trev. Dravik, Dren?|You’ve got a morning. Money later. The coat, Dren?',
'0|Tulvi. Shal ven tulvi.|Wet. Completely wet.',
'2|Mel fresha shivri. Kelven shirka drevna.|I’ll put fresh things out. Ring twice downstairs.',
()=>{s.honest=true;note('call','I told Mother everything. She asked about the coat.')}],
'Say you’re finishing a long shift.':['0|Krovna shorvi. Mel drevnik, marvi.|Long shift. I’m on my way, Ma.',
'2|Shorvi. Trelna shal, Dren.|Long. The hooter didn’t go, Dren.',
'0|Zhelka shivri. Shirka trev.|They’re working on it. It’ll go later.',
'The spoon starts up again. She has never taken sugar in her tea.',
'2|Velka mel. Keldren drev.|I’ll listen for it. Come home.',
mark('call','I told Mother I was still working. She noticed the silence.')]
}),
'The little screen fades from green to grey. For a while you keep the phone against your ear.']}
function ending(){return [
s.returned?'There’s just enough bread left in your pocket to make the lining smell like a bakery. You decide to tell her about Milva first.':'You scrape a dark fringe of the flats off each shoe. There is a small new country on the mat.',
s.rang?'2|Dren? Dravik ven sherka!|Dren? Leave the coat on the landing!':'A thin gold bar of kitchen light reaches the first turn of the stairs. You put a foot on it.',
s.honest?'She knows. You can climb all three flights without having to invent a single sentence.':s.call&&!s.quiet?'The lie has lasted almost as far as the stairs. You try the first words of the truth out loud.':s.quiet?'You switch the ringer back on. In a minute you’ll be close enough to hear her without it.':'You press the green button. Upstairs, the telephone rings in perfect time with your steps.',
...(s.duet?['0|Marvi, threlka ven tulvi? Mel drevna shivri.|Ma, the boat song? I can still play my half.']:s.river?['You start counting how many steps it will take to get her down to the river. There are benches every hundred metres on the lower walk.']:[]),
s.job?'In a mechanic’s pocket on the far side of the city, your number is travelling to work.':s.heard?'Somewhere on the seven a girl rewinds a tape. The spoon rises from the floor.':'Through the wired glass you see the seven take the corner, two thin lines of light carrying it away.',
ask('07.02　 /　 LAST STOP, HOME<br><br>The stair light gives you ninety seconds. You take your time.',{'Return to title.':()=>{try{localStorage.removeItem(saveKey)}catch{}location.reload()}})]}

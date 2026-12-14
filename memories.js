// The notebook remembers places, even after the player has left them.
const memories=[
['A pencilled floor plan',[
'The first page of the notebook has been rubbed almost clean. If you hold it sideways there is a small house in the grain of the paper. Two rectangles and a lean-to. An apple tree drawn from above.',
'The tree has a much bigger room than anybody else. That seems right. In August you could spend a whole afternoon up there without seeing another person.',
ask('There is a cross by the gate. Try to walk the old house in your head.',{
'Go through the kitchen.':['Three steps down, because your father laid the path after the house had settled. The kitchen was always cool. A blue pipe, sweating through a bandage, ran along the wall at exactly the height of your forehead.','Your mother is twenty-nine. She has a string round her wrist and the other end is tied to a loose tooth in your mouth. She is peeling an apple with a little bone-handled knife.','You ask her to count to three. At two she sneezes. For years afterwards you are convinced your mother can sneeze at will.','The tooth is in a little matchbox by the sink. You can read the label in the memory, down to the weight of the matches. You cannot see your mother’s face.'],
'Take the side path.':['Your shoulder brushes a row of wet shirts. You can still identify your father’s good one by the stiff strip of fabric inside the collar where your mother sewed in a piece of a flour sack.','By the fence there is a place where the earth is particularly soft. Every spring the dog buries the same rubber boot. Every autumn your father digs it up when he plants the garlic.','The year the dog dies, your father comes in with the boot and stands for a while in the passage with a hand against the wall.','Next spring you bury it yourself. In October it comes up with a white garlic root growing straight through the rubber.']
}),
'In the drawing, a ruler line comes through the back of the house and out through the tree. The new road. A child has put wheels on the house and drawn a little man in a cap at the front.',
ask('The man has no hands. There was never room for hands when you drew people.',{
'Give him a steering wheel.':['The pencil goes through the paper at the first turn. You finish the circle on the page beneath.',mark('wheel','I put a steering wheel on the old house.')],
'Draw the tree again across the road.':['You give it as much space as you can. Half the crown ends up in the margin.',mark('tree','The apple tree has a new address.')]
})]],
['The night book',[
'There is a column in the middle of the notebook headed FAULTS. You kept a copy of the night book because on days when nothing had happened the foreman liked to make something up.',
'14 November. Light in the women’s cloakroom slow to come on. Tested. Found to be the delay between opening the door and finding the switch in the dark.',
'22 November. Excessive vibration. Traced to a small transistor radio left inside a tea chest. At half past three the national orchestra had begun a programme of marches.',
'The next entry is in Branik’s hand. He always started his letters at the bottom, as if he were building a fence.',
ask('3 December. At 02.16 all work ceased for eleven minutes.',{
'Remember the eleven minutes.':['The power went out across the district. You and Branik had a torch each. His was good for distance and yours lit up everything within two metres, including the inside of your pocket.','At first it seemed as though the factory had emptied. Then you heard breathing, a cough, a man using a thumbnail to pick a piece of apple from his teeth. Seventy people on your floor alone.','Somebody in packing started to whistle the tune they played on the radio before the weather. Somebody else came in with the second part. The woman at the end of your row could do the little bell at the finish.','When the lights came back you saw her for the first time in eight years without the blue shield over her face. She had a front tooth made entirely of gold.'],
'Read the foreman’s correction.':['Work did not cease. Staff remained at assigned stations throughout interruption. Time to be credited in full.','He had gone over every letter twice. Over the word “full” he had pressed so hard that you could feel it with your thumb on the next four pages.','You had spent the best years of your life doing an imitation of the way that man took his hat off with both hands. The first time you saw him in the street after his retirement you crossed to the other side.','A small postal receipt is stuck to the facing page. He sent the correction to head office at his own expense.']
}),
'Yesterday’s line is blank. You were going to write something funny for the next shift. You had even taken the cap off the pen.',
ask('There is enough room for one entry.',{
'Record the exact time.':['17.42. Isolated supply. Checked each station. Saw everybody out.',mark('record','Last shift ended at 17.42.')],
'Leave a message for the next shift.':['The kettle takes six minutes. If you put it on when the first belt stops, everyone can have tea before the bus.',mark('record','I left instructions for the kettle.')]
})]],
['A strip of piano music',[
'A treble clef, eight bars of music, a brown ring from the bottom of a glass. A teacher has written LEFT HAND VERY GOOD in the deliberate script adults use for children.',
'You could play the left hand of this piece on almost anything. A windowsill. The seam of your trousers. The ridge over the wheel of a trolleybus.',
'The right hand belonged to your mother. The two of you could never agree how fast the little boat in the song ought to travel.',
ask('Put your fingers on the edge of the notebook.',{
'Play it at her speed.':['A slow boat. Each dip of the oars is a whole afternoon. There is time to examine the elaborate roses on the iron frame and the small crack running from the middle pedal to the floor.','In the long rest before the last bar your mother lifts both hands and holds them palms upward. When you were little you used to put your hands in hers at this point, which made it difficult to finish.','Once she went on holding them there until the room got dark and your father came to see what had happened to the music.'],
'Play it as fast as you can.':['A racing boat. Spray over the bows. At the second turn the passengers lose their hats. Your mother makes an increasingly desperate attempt to keep up, her right elbow going like a pump.','By the time you reach the last bar you are both laughing too hard to land. Your father appears in the doorway with two wooden spoons and conducts the shipwreck.','After that, for a year, you insist on having a conductor. Even for scales.']
}),
'The paper has torn across the last note. In your memory it lasts until someone downstairs turns the television up.',
ask('You haven’t opened the lid in nearly ten years.',{
'Plan to ask her for the right hand.':['You practise the first four notes with your fingers tucked away under your sleeve.',mark('duet','Ask Mother if she still knows the boat song.')],
'Let the song end here.':['You tuck the paper back between the pages. A small boat with a roof over it.',mark('music','I remember the boat song.')]
})]],
['A list for Saturday',[
'You started a list last Saturday and got as far as the heading. Under it there is a perfect violet impression of a pressed flower. The flower itself is gone.',
'For sixteen years Saturday has been a narrow country between two long borders. First you slept through half of it. Then there was washing to do. Then you went round to your mother’s and saw what had broken.',
'On the way back you bought something entirely unnecessary from the little man who spread a carpet beside the underpass.',
ask('What was it last week?',{
'A folding ruler.':['Boxwood, with brass joints that click into place every fifteen centimetres. You spent the evening measuring things whose dimensions had been a matter of perfect indifference to you until then.','The kitchen table is three centimetres wider at one end. The longest book you own fits precisely inside the bathroom cabinet. From the bed to the front door is five metres and a hand.','You lay awake that night working out how much room there would be if you moved the table into the bedroom and put a little workbench in the kitchen.'],
'A postcard of the river.':['Before the embankment, before the two bridges. Somebody has picked out the swimming costumes by hand in rose-coloured ink.','The photographer must have stood where the ticket office stands now. There is a little patch of light on the water that survives every change of angle and every attempt to rub it off with a sleeve.','On the back a woman with beautiful handwriting asks her sister to send the larger of the two saucepans. Nothing about the holiday. No address. Just a very precise description of a lid.']
}),
'Today is Monday. For the first time in your adult life you have no idea where Saturday begins.',
ask('Put one thing on the list.',{
'Fix the tap.':['You draw a washer beside it, with an arrow to show the size. Tomorrow you can take the old one to the market and ask for another just like it.',mark('tap','Saturday. Fix the kitchen tap.')],
'Go down to the river with Mother.':['You write “if fine”, then cross it out. You both have coats.',mark('river','Saturday. Take Mother down to the river, even in rain.')]
})]]
]

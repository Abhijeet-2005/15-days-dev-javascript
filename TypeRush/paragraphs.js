const paragraphs = [
  {
    topic: "Technology",
    text: "At the railway station, Meera watched a ticket printer draw black letters without a drop of ink. A warm metal strip touched specially coated paper as it rolled past. Back in class she tried rubbing a coin across an old ticket. The line it left was enough to explain why her mother kept important receipts away from hot windows. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Programming",
    text: "When Ravi wrote a program to count visitors, the first person through the gate was always missing. He followed the instructions on paper with three friends playing the parts of the visitors. His counter started after the first guest had already entered. Moving a line above the loop took seconds, but finding the right question took the whole lunch break.",
  },
  {
    topic: "Education",
    text: "A quiet corner of the library became a classroom every Friday afternoon. Students brought a question they could explain and another they wanted to ask. The librarian handed out blank cards and helped match the topics. By the end of the month the cards filled a small box, and even the youngest readers had taken turns teaching something new. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Science",
    text: "Two identical cups of tea sat on the kitchen table. A metal spoon rested in one while a wooden spoon stood in the other. Before taking a sip, Tara noticed how quickly the metal handle felt warm. She drew a picture of heat moving along each handle and planned to repeat the experiment with a thermometer after school. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Nature",
    text: "After the first rain a narrow stream appeared beside our garden fence. Tiny leaves floated along the middle and gathered in circles behind stones. We marked the wet edge with sticks before going inside for lunch. By evening the stream had disappeared, leaving a winding trail of fine sand across the path and a small island of green leaves. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Space",
    text: "The astronomy club met on the roof just before sunset. Their first assignment was to find the moon while the sky was still blue. Each student sketched its position above the buildings and wrote down the time. A week of drawings made the changing view easier to understand than a single photograph of a perfectly clear night ever could. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Communication",
    text: "A school announcement sounded clear to everyone who had helped write it. Then a new student asked which hall the meeting would use. There were three halls on campus and all had green doors. The team added a landmark and a room number to the message. That small change saved a crowd of visitors a long walk across the grounds.",
  },
  {
    topic: "Innovation",
    text: "The vegetable seller needed a way to keep price cards upright on windy mornings. Her daughter cut a narrow slot into a spare wooden block and tested it with several sizes of card. The first block tipped over when a bus passed. A wider base fixed the problem, and by Saturday every basket in the stall had a readable price.",
  },
  {
    topic: "Computers",
    text: "Our computer lab had a folder full of files called final, latest and new. Finding the correct poster before a festival took longer than printing it. The design team agreed to put the date first and the event name next. A month later even a volunteer who had never used the lab could locate the original artwork without asking anyone.",
  },
  {
    topic: "General knowledge",
    text: "A map of the old town shows a market beside a bend in the river. Today the market stands several streets away from the water. Local records describe a flood that changed the channel many years ago. Walking between the two places helped our class understand why a row of shops still carries the name of a vanished bridge. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Technology",
    text: "On a crowded train, a commuter used a downloaded street map to plan the walk from the station. The phone had lost its network connection in a tunnel, yet the roads remained clear on the screen. When the train reached daylight, the location marker moved again. The map and the marker relied on different pieces of information to work. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Programming",
    text: "The first version of our guessing game told every player that the answer was too high. We printed the secret number and tried a smaller guess on purpose. The message stayed the same. Reading the comparison aloud made the mistake obvious, and a short list of sample guesses helped us check the next version before sharing it with friends. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Education",
    text: "Instead of copying a long definition from the board, our teacher asked us to draw a bicycle from memory. Several drawings had wheels and pedals with no way to connect them. We went outside to look at a real chain. Returning to our seats, we could finally explain how a small movement of the foot turns a much larger wheel.",
  },
  {
    topic: "Science",
    text: "A glass of cold water left a damp ring on the table even though the lid was tightly closed. To investigate, we filled a second glass with water at room temperature and watched both for ten minutes. Droplets formed on the cooler surface as water vapor in the nearby air condensed. A dry cloth made the difference easy to see.",
  },
  {
    topic: "Nature",
    text: "The neem tree outside our classroom holds a different audience at every hour. Sparrows visit the low branches before assembly, while a squirrel uses the upper limbs as a path to the roof. During the hottest part of the afternoon the whole tree seems quiet. Then a single rustling leaf reveals a bird resting deep in the shade. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Space",
    text: "Imagine sending a greeting to a friend on the moon. Even a radio signal would take a little over a second to reach the receiver. A reply would need time to travel back. During our classroom exercise two students waited between every sentence, and the rest of us learned how a small delay can change the rhythm of a conversation.",
  },
  {
    topic: "Communication",
    text: "At rehearsal the stage manager needed a silent way to tell the musicians when to begin. A raised hand worked well until the lights went down. The crew tried a small lamp behind the curtain and agreed on a simple signal. Everyone tested it from their own seat before the audience arrived, including the drummer hidden behind a tall speaker.",
  },
  {
    topic: "Innovation",
    text: "A pottery workshop kept losing track of which bowls were ready for the kiln. Paper labels curled in the damp air and ink ran across the shelves. An apprentice suggested moving a colored stone between two jars whenever a tray changed stages. The workshop tried the idea for a week before making fresh clay markers that could be used again.",
  },
  {
    topic: "Computers",
    text: "During a power cut the laptop continued playing a song from its internal drive. The wireless speaker went silent because its battery was empty. We traced the path from the saved file to the sound in the room, naming every device along the way. Suddenly the simple act of playing a song looked like a chain of small cooperating systems.",
  },
  {
    topic: "General knowledge",
    text: "In a small museum we found a set of brass weights arranged from largest to smallest. The guide invited us to balance a cloth bag of rice by combining different pieces. There were several ways to reach the same total. Our group spent the rest of the visit looking for the combination that used the fewest pieces of brass. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Technology",
    text: "A solar lamp near the playground stayed on long after the sun had set. The maintenance team showed us the panel on top and a battery inside the pole. We tracked the shadow of a nearby wall through the afternoon. Moving the panel a short distance gave it a clearer view of the sky during the winter school term. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Programming",
    text: "Our class built a tiny dictionary that could find a word only when every letter matched the stored spelling. A capital letter at the beginning caused a surprising number of failed searches. We decided to compare lowercase copies while keeping the original spelling for display. The next test included names, places and a few words with spaces around them. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Education",
    text: "A student learning fractions brought a length of ribbon to the study group. Folding it in half was easy, but dividing it into three equal parts took several attempts. Someone suggested laying the ribbon against a ruler at an angle. The group spent another hour exploring different ways to measure the same length using the tools already on the desk.",
  },
  {
    topic: "Science",
    text: "We placed a pencil in a clear jar of water and looked through the side. The pencil appeared to bend where it crossed the surface. Lifting it out showed that the wood was still straight. Our teacher asked us to move around the jar and describe how the apparent bend changed as light reached our eyes from different directions. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Nature",
    text: "A line of ants crossed the courtyard each morning on the way to a fallen mango. We drew their route on a sheet of paper and marked the cracks between the tiles. After a shower the next afternoon, the line followed a different edge of the courtyard. Both paths reached the same fruit without crossing the deepest puddles. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Space",
    text: "A model of the solar system filled the school corridor. The planets looked beautiful, but a sign warned that their sizes and distances used different scales. We took a ball outside to represent the sun and calculated where a small model of Earth would belong. The far end of the playground suddenly seemed much closer than we had expected. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Communication",
    text: "The debate team practiced listening by asking each speaker to summarize the previous argument before replying. At first everyone wanted to rush straight to their own points. After a few rounds the questions became shorter and more precise. Two students discovered they agreed on the main idea and had spent most of the morning using different words for it. We wrote down the details while the memory was fresh.",
  },
  {
    topic: "Innovation",
    text: "A cyclist wanted a simple way to carry library books through the rain. The first cover kept water out but took too long to open at the gate. A second version folded over the front of the basket and fastened with a loop. Testing it on a short ride revealed a loose corner that needed another stitch before the journey home.",
  },
  {
    topic: "Computers",
    text: "A portrait looked sharp on the small screen of a camera and blurry when projected onto a wall. We opened the same file in an editor and enlarged a tiny corner of the picture. Rows of colored squares appeared along the edge of a bright red scarf. The class could now see why a larger display cannot recover missing detail.",
  },
  {
    topic: "General knowledge",
    text: "The clock tower near the square has four faces, each pointing toward a different street. A repair worker invited our class to see the gears behind them. A common mechanism moved all four sets of hands together. From the pavement we had always imagined four separate clocks and wondered how anyone could keep them in agreement throughout the year. We wrote down the details while the memory was fresh.",
  },
];

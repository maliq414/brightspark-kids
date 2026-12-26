/*
  data.js: all the words and content the site uses.
  Every script shares one global object, BrightSpark. That lets the site work
  by double-clicking index.html, where ES modules are blocked by the browser.
*/
window.BrightSpark = window.BrightSpark || {};

BrightSpark.data = {
  // Change the site name here and it changes on every page.
  siteName: "BrightSpark Kids",

  /*
    Activity of the day. One is shown each day, in order, then the list repeats.
    linkText and linkHref are optional: leave both out for an activity that
    needs no page of the site.
  */
  activities: [
    {
      emoji: "🥭",
      title: "Draw your favourite fruit",
      steps: [
        "Think of a fruit you love, such as mango, pawpaw or orange.",
        "Draw it as big as you can.",
        "Add a funny face and give your fruit a name."
      ],
      linkText: "Go to Create",
      linkHref: "create.html"
    },
    {
      emoji: "👏🏾",
      title: "Make a clapping pattern",
      steps: [
        "Clap twice, then tap your knees once.",
        "Repeat it four times without stopping.",
        "Now invent your own pattern and teach it to someone."
      ]
    },
    {
      emoji: "🔎",
      title: "Go on a letter hunt",
      steps: [
        "Choose any letter, such as B.",
        "Find five things around you that start with it.",
        "Use all five words in one silly sentence."
      ],
      linkText: "Play with words in Learn",
      linkHref: "learn.html"
    },
    {
      emoji: "🛒",
      title: "Open a pretend shop",
      steps: [
        "Choose five things and give each one a price in naira.",
        "Pretend you have ₦500 to spend. What can you buy?",
        "Work out how much change you would get."
      ],
      linkText: "Practise maths in Learn",
      linkHref: "learn.html"
    },
    {
      emoji: "🐐",
      title: "Tell a story about a musical goat",
      steps: [
        "Imagine a goat who wants to play the drums.",
        "Decide what goes wrong at the goat's first show.",
        "Tell someone how the goat fixes it."
      ],
      linkText: "Find more stories",
      linkHref: "stories.html"
    },
    {
      emoji: "🔺",
      title: "Search for shapes",
      steps: [
        "Find a circle, a square and a triangle where you are.",
        "Count how many of each you can see.",
        "Draw a house using only those three shapes."
      ],
      linkText: "Go to Create",
      linkHref: "create.html"
    },
    {
      emoji: "💌",
      title: "Make a thank-you card",
      steps: [
        "Think of someone who helped you this week.",
        "Fold a piece of paper and draw a picture on the front.",
        "Write one thing you want to thank them for."
      ]
    },
    {
      emoji: "🍃",
      title: "Be a leaf detective",
      steps: [
        "With a grown-up, find two different leaves on the ground.",
        "Look at their shapes, edges and lines.",
        "Draw both leaves. Then wash your hands."
      ],
      linkText: "Go to Create",
      linkHref: "create.html"
    },
    {
      emoji: "👋🏾",
      title: "Say hello in three languages",
      steps: [
        "Say “Sannu”. That is hello in Hausa.",
        "Say “Ndewo”. That is hello in Igbo.",
        "Say “Báwo ni”. That means “How are you?” in Yoruba. Which other greetings do you know?"
      ]
    },
    {
      emoji: "🦎",
      title: "Invent a new animal",
      steps: [
        "Mix two animals together, such as a lizard and a parrot.",
        "Decide what it eats and what sound it makes.",
        "Draw it and give it a name."
      ],
      linkText: "Go to Create",
      linkHref: "create.html"
    },
    {
      emoji: "🧵",
      title: "Design a cloth pattern",
      steps: [
        "Look at the patterns on clothes around you.",
        "Choose two shapes and two colours.",
        "Repeat them in rows to make your own cloth."
      ],
      linkText: "Go to Create",
      linkHref: "create.html"
    },
    {
      emoji: "🧠",
      title: "Play the missing-thing game",
      steps: [
        "Put five safe things from around the house on a table.",
        "Look carefully, then close your eyes while someone takes one away.",
        "Can you say what is missing?"
      ],
      linkText: "Play memory games in Learn",
      linkHref: "learn.html"
    },
    {
      emoji: "☁️",
      title: "Find pictures in the clouds",
      steps: [
        "Look at the clouds, but never straight at the Sun.",
        "Find a cloud that looks like something else.",
        "Draw what you saw. On a clear day, invent your own cloud."
      ],
      linkText: "Go to Create",
      linkHref: "create.html"
    },
    {
      emoji: "🔢",
      title: "Jump and count",
      steps: [
        "Count in twos up to 20, with one jump for each number.",
        "How many jumps did you do?",
        "Now try counting in fives up to 50."
      ],
      linkText: "Practise maths in Learn",
      linkHref: "learn.html"
    }
  ],

  // ---------- Stories ----------

  /*
    "id" becomes part of the address, so use small letters and hyphens only.
    Each question works like a quiz question: answer, others, hint and why.
  */
  stories: [
    {
      id: "quiet-drum",
      title: "Tola’s Quiet Drum",
      picture: "🥁",
      friend: "drum",
      about: "Everyone wants to be the loudest. Who will listen?",
      paragraphs: [
        "Tola’s uncle gave her a small drum for school music day. When she tapped it, the sound was as soft as a cat walking on sand.",
        "“That drum is too quiet,” said Emeka. He hit his own big drum. BOOM! The windows shook.",
        "At practice, everybody played at the same time. BOOM went the big drum. CLANG went the bell. RATTLE went the shakers. Each child tried to be louder than the next.",
        "Bisi, the singer, stopped and put her hands over her ears. “I cannot hear my own voice,” she said sadly.",
        "Tola’s heart beat fast. She did not like speaking in front of people, but she had an idea. “Let us take turns,” she said, “and listen to each other.”",
        "She began to tap. Tum, tum, tum. Bisi began to sing. Emeka waited. At the end of each line, he added one gentle boom. It was just right.",
        "On music day, the whole hall became still so that nobody missed a note. Then everyone clapped and clapped.",
        "“Your quiet drum helped us hear each other,” said Emeka. “Will you teach me to play softly?” Tola smiled. “Yes,” she said, “if you teach me to go BOOM!”"
      ],
      questions: [
        {
          text: "How did Tola’s drum sound?",
          answer: "Very soft",
          others: ["Like thunder", "Like a bell"],
          hint: "Look at the first part of the story. What animal is walking on sand?",
          why: "It was as soft as a cat walking on sand."
        },
        {
          text: "Why could Bisi not hear her own voice?",
          answer: "Everyone was playing loudly at once",
          others: ["She had forgotten the song", "She was standing outside"],
          hint: "Think about what all the other children were trying to be.",
          why: "Each child was trying to be louder than the next."
        },
        {
          text: "What was Tola’s idea?",
          answer: "To take turns and listen",
          others: ["To buy a bigger drum", "To stop the music day"],
          hint: "Find the words Tola says when her heart is beating fast.",
          why: "When they took turns and listened, the music sounded just right."
        }
      ],
      lesson: "Quiet people have good ideas too, and listening helps a team.",
      makeYourOwn: "make a soft sound and a loud sound with your hands. Turn them into a tune."
    },
    {
      id: "broken-pot",
      title: "Musa and the Broken Pot",
      picture: "🐐",
      friend: "goat",
      about: "Nobody saw what happened, except one small goat.",
      paragraphs: [
        "Musa kicked his ball across the yard. It flew past the washing line, over the hens and straight into Mama Ladi’s clay water pot. CRACK!",
        "Water ran over the ground. Musa looked left. He looked right. Nobody had seen him, except Biri the goat. Musa picked up his ball and hid behind the wall.",
        "Soon Mama Ladi came out. “My pot!” she cried. Then she saw Biri standing in the water. “You naughty goat! No tasty leaves for you tonight.”",
        "Biri looked at Musa with round, puzzled eyes. Musa’s tummy felt tight, as if he had swallowed a stone.",
        "He could stay quiet. Nobody would ever know. But he would know, and Biri would be hungry for something she did not do.",
        "Musa walked out slowly. “Mama Ladi, it was not Biri,” he said. “My ball broke your pot. I am sorry. I was afraid to tell you.”",
        "Mama Ladi was quiet for a moment. “I am sad about my pot,” she said, “but I am glad you told me the truth. Now, how shall we put this right?”",
        "Musa fetched her water in a bucket and swept up the small pieces. They filled the biggest piece with soil and planted a pepper seed in it. And Biri? She got two bunches of leaves, and Musa gave them to her himself."
      ],
      questions: [
        {
          text: "What broke the pot?",
          answer: "Musa’s ball",
          others: ["Biri the goat", "A strong wind"],
          hint: "Read the first part again. What flew over the hens?",
          why: "Musa kicked his ball, and it hit the pot."
        },
        {
          text: "Why did Musa’s tummy feel tight?",
          answer: "Biri was being blamed for what he did",
          others: ["He had eaten too much", "He had lost his ball"],
          hint: "Think about what Mama Ladi had just said to the goat.",
          why: "Musa knew it was unfair for Biri to be blamed."
        },
        {
          text: "What did Musa do to put things right?",
          answer: "He told the truth and helped",
          others: ["He ran away from home", "He hid the pieces"],
          hint: "Look at what he said to Mama Ladi, and what he did afterwards.",
          why: "He said sorry, fetched water and cleaned up."
        }
      ],
      lesson: "Telling the truth can feel hard, but it is the first step to putting things right.",
      makeYourOwn: "draw what grew in Mama Ladi’s broken pot."
    },
    {
      id: "sleepy-seed",
      title: "Zainab’s Sleepy Seed",
      picture: "🌱",
      friend: "bean",
      about: "All the other seeds have woken up. What is hers waiting for?",
      paragraphs: [
        "Zainab’s class planted beans. Each child had one seed, one cup of soil and one spoon of water. “Now we care for them and wait,” said their teacher.",
        "On Monday, Zainab looked in her cup. Only soil. On Tuesday, she looked again. Only soil.",
        "By Friday, there were little green shoots in every cup but one. Zainab’s cup was still brown and bare.",
        "“Maybe I should dig it up and look,” she said to Grandpa that evening. Grandpa shook his head. “A seed is busy where we cannot see it,” he said. “First it sends a root down. If you dig it up, you may hurt it.”",
        "On Monday, her friend Chidi moved his chair closer. “You can help me care for my plant while you wait for yours,” he said. So they watered his plant together, and Zainab felt a little better.",
        "On Tuesday, she looked in her own cup. The soil had a tiny crack. On Wednesday, a pale green loop was pushing through it, like someone stretching after a long sleep.",
        "“Good morning!” shouted Zainab. The whole class ran to look. They cheered for the smallest plant in the room.",
        "Her bean grew leaf by leaf. When a new girl joined the class and her own seed was slow, Zainab moved her chair closer. “Do not worry,” she said. “Yours is busy. We can wait together.”"
      ],
      questions: [
        {
          text: "What did Zainab want to do when her seed did not grow?",
          answer: "Dig it up and look",
          others: ["Throw a party", "Give it to Grandpa"],
          hint: "Look at what she says to Grandpa in the evening.",
          why: "She wanted to look, but digging could have hurt the seed."
        },
        {
          text: "What does a seed do first, according to Grandpa?",
          answer: "It sends a root down",
          others: ["It makes a flower", "It grows a big leaf"],
          hint: "It happens under the soil, where we cannot see it.",
          why: "The root grows down first, then the shoot pushes up."
        },
        {
          text: "How did Chidi help Zainab?",
          answer: "He let her help care for his plant",
          others: ["He did her homework", "He gave her a new cup"],
          hint: "He moved his chair closer. What did he say next?",
          why: "Sharing his plant made waiting easier. Later, Zainab was kind in the same way."
        }
      ],
      lesson: "Some good things take time. Waiting is easier with a friend.",
      makeYourOwn: "with a grown-up, plant a bean and draw it every few days."
    },
    {
      id: "heavy-basket",
      title: "The Tortoise Who Said Yes",
      picture: "🐢",
      friend: "tortoise",
      about: "The basket is heavy, the hill is high and the rain is coming.",
      paragraphs: [
        "Tortoise was taking a basket of yams to his sister, who lived on the other side of the hill. The basket was heavy, and the path was steep.",
        "“Shall I help you?” asked Hare. “No, thank you,” said Tortoise. “I can do it by myself.”",
        "“Shall I find you an easier path?” called Parrot from a tree. “No, thank you,” puffed Tortoise. “I can do it by myself.”",
        "Halfway up the hill, the basket tipped. Bump! Bump! Bump! The yams rolled all the way down to the bottom. Dark clouds were filling the sky.",
        "Tortoise sat down. A tiny voice spoke beside his foot. It was Ant. “I am small,” she said, “but I would like to help.”",
        "Tortoise opened his mouth to say no. Then he looked at the hill, the yams and the clouds. “Yes, please,” he said. It was easier to say than he expected.",
        "Ant called her family, and they found every yam in the long grass. Hare carried the basket. Parrot flew ahead and found a gentle path. Tortoise led the way to his sister’s door, just as the first raindrop fell.",
        "That night they all ate pounded yam together. “I thought asking for help would make me look small,” said Tortoise. “But it only made our dinner table bigger.”"
      ],
      questions: [
        {
          text: "What was Tortoise carrying?",
          answer: "Yams",
          others: ["Oranges", "Stones"],
          hint: "Everyone ate them, pounded, at the end of the story.",
          why: "He was taking a basket of yams to his sister."
        },
        {
          text: "What did Tortoise say to Hare and Parrot?",
          answer: "“I can do it by myself.”",
          others: ["“Please carry me.”", "“I do not like you.”"],
          hint: "He said the same thing to both of them.",
          why: "He was polite, but he would not let them help."
        },
        {
          text: "What did Tortoise learn?",
          answer: "It is good to accept help",
          others: ["Small animals cannot help", "Never visit your sister"],
          hint: "Think about what changed after he said “Yes, please”.",
          why: "With everyone’s help, he got there before the rain."
        }
      ],
      lesson: "Asking for help is not a weakness, and even a small friend can do a lot.",
      makeYourOwn: "think of another animal who could have helped. What would it do?"
    },
    {
      id: "missing-chick",
      title: "Mama Hen and the Missing Chick",
      picture: "🐔",
      friend: "hen",
      about: "There should be seven chicks. So why can she only find six?",
      paragraphs: [
        "Every evening, Mama Hen counted her seven chicks before bedtime. “One, two, three, four, five, six …” She stopped. There was no seven!",
        "She looked under the basket. She looked behind the water bucket. She even looked inside an old shoe. No chick.",
        "“Count again,” said Goat, who was chewing slowly. Mama Hen counted again, faster this time. “One-two-three-four-five-six!” Still six.",
        "“When I hurry, I make mistakes,” said Goat. “Try it slowly, and let your chicks help you.”",
        "So Mama Hen asked the chicks to stand in a line. Each one said a number. “One!” “Two!” “Three!” “Four!” “Five!” “Six!”",
        "Then a sleepy little voice said, “Seven!” Everybody looked left. Everybody looked right. The voice was coming from above them.",
        "There, tucked between Mama Hen’s own wings, sat the smallest chick. “It is warm up here,” he said. “I could see everybody!”",
        "Mama Hen laughed until her feathers shook. After that, she always counted slowly. And she always checked her own back first."
      ],
      questions: [
        {
          text: "How many chicks did Mama Hen have?",
          answer: "Seven",
          others: ["Five", "Six"],
          hint: "Look at the very first sentence of the story.",
          why: "She had seven chicks, but at first she could only find six."
        },
        {
          text: "What did Goat tell her to do?",
          answer: "Count slowly, with the chicks helping",
          others: ["Stop looking and go to sleep", "Buy a new basket"],
          hint: "Goat makes mistakes when he hurries.",
          why: "Going slowly and working together solved the problem."
        },
        {
          text: "Where was the smallest chick?",
          answer: "On Mama Hen’s back",
          others: ["Inside an old shoe", "Behind the water bucket"],
          hint: "It was a warm place, high up, with a good view.",
          why: "He was sitting between her wings the whole time."
        }
      ],
      lesson: "If something does not work, slow down and try it another way.",
      makeYourOwn: "draw a yard with seven chicks hiding in it. Ask someone to find them all."
    },
    {
      id: "parrots-song",
      title: "The Parrot Who Copied Everyone",
      picture: "🦜",
      friend: "parrot",
      about: "She can sound like anybody. But what does she sound like?",
      paragraphs: [
        "Kiki the parrot could copy any sound. She could ring like a bicycle bell. She could bark like a dog. She could even sneeze like the baker.",
        "The animals laughed and clapped. “Do the goat! Do the motorbike!” they called. Kiki did them all.",
        "One day, a small bird landed on her branch. “That was funny,” he said. “Now will you sing me your own song?”",
        "Kiki opened her beak. Out came the bell. She tried again. Out came the dog. “I do not think I have a song,” she said quietly.",
        "That evening, she sat alone and listened. The leaves went shush, shush. The river went plip, plop. Kiki began to hum along.",
        "The hum wobbled. It squeaked in the middle. But it did not belong to a bell, a dog or a baker. It was new.",
        "Each night she changed it a little. She added a whistle. She took out a squeak, then missed it and put it back.",
        "At the next full moon, Kiki sang for everyone. Nobody shouted for the motorbike. When she finished, the small bird said, “Now I know what you sound like.”"
      ],
      questions: [
        {
          text: "What could Kiki do very well at the start?",
          answer: "Copy sounds",
          others: ["Swim across the river", "Ride a bicycle"],
          hint: "Think about the bell, the dog and the baker.",
          why: "She could sound like almost anything she heard."
        },
        {
          text: "Why was Kiki quiet when the small bird asked for her song?",
          answer: "She thought she did not have one",
          others: ["She had a sore throat", "She was angry with him"],
          hint: "Look at what she says after she tries twice.",
          why: "She had always copied others and had never made a song of her own."
        },
        {
          text: "How did Kiki make her song?",
          answer: "She listened, tried and changed it",
          others: ["She bought it at the market", "She copied the small bird"],
          hint: "Look at what she did in the evenings.",
          why: "She worked on it a little each night, and she even kept a squeak that she liked."
        }
      ],
      lesson: "Copying can help you learn, but there is something only you can make.",
      makeYourOwn: "listen to the sounds around you and turn two of them into a short song."
    },
    {
      id: "rainy-butterflies",
      title: "Ngozi’s Rainy-Day Butterflies",
      picture: "🦋",
      friend: "butterfly",
      about: "No football, no lights and a lot of rain. What a day!",
      paragraphs: [
        "It was Saturday, and Ngozi had been waiting all week to play football. Then the rain came. It drummed on the roof and turned the pitch into a lake.",
        "“This is the worst day,” said Ngozi. Just then, the lights went out as well. Her little brother Obi began to cry.",
        "Ngozi looked around. On the table were old newspapers, some string and the ends of three crayons. It was not much.",
        "She folded a piece of paper, tore it carefully and opened it again. Two wings! “Look, Obi,” she said. “A butterfly.” Obi stopped crying to look.",
        "He coloured one wing orange and wanted the other wing to match. They made another, and another. One had stripes. One had spots. One was a bit torn, so they said it was a very old butterfly with many stories.",
        "Mummy tied the string from the window to the door. They hung up the butterflies, and each time the wind blew in, the whole room seemed to fly.",
        "When the lights came back, nobody noticed at first. They were too busy naming butterfly number twelve.",
        "“The rain has stopped,” said Mummy. “Do you want to play football now?” Ngozi looked at the string. There was still one small space. “In a minute,” she said."
      ],
      questions: [
        {
          text: "Why could Ngozi not play football?",
          answer: "It was raining hard",
          others: ["She had lost the ball", "She had to go to school"],
          hint: "What turned the pitch into a lake?",
          why: "The rain covered the pitch with water."
        },
        {
          text: "What did Ngozi use to make the butterflies?",
          answer: "Old newspapers",
          others: ["New cloth", "Banana leaves"],
          hint: "Look at what was on the table.",
          why: "She used old newspapers, string and the ends of three crayons."
        },
        {
          text: "What did they do with the torn butterfly?",
          answer: "They gave it a story",
          others: ["They threw it away", "They hid it from Mummy"],
          hint: "They said it was very old.",
          why: "They decided it was an old butterfly with many stories, so it still belonged."
        }
      ],
      lesson: "When a plan goes wrong, you can still make something good with what you have.",
      makeYourOwn: "fold some old paper, tear or cut half a butterfly and open it. Do the wings match?"
    },
    {
      id: "clean-stream",
      title: "The Little Fish and the Stuck Stream",
      picture: "🐟",
      friend: "fish",
      about: "The water has stopped moving. Who can set it free?",
      paragraphs: [
        "Fimi was a small fish in a bright stream. She loved to race the bubbles. But one morning, there were no bubbles. The water was hardly moving.",
        "She swam to the old bridge and found out why. Bottles, bags and tins were stuck between the stones. The stream could not squeeze through.",
        "Fimi pushed a bottle with her nose. It did not move. She pushed until she was tired. “I am too small,” she said.",
        "“Too small to push,” said Crab, “but you are the brightest thing in the water. Can you make somebody look?”",
        "Two children, Bola and Sam, were crossing the bridge with their aunt. Fimi jumped. SPLASH! Her scales flashed in the sun. “Look at that fish!” said Bola. They leaned over. Then they saw the rubbish too.",
        "“That is why the stream is so slow,” said Sam. Their aunt fetched gloves, a rake and a big sack. She stood in the water and pulled the rubbish out. The children held the sack open on the bank.",
        "Glug. Gurgle. WHOOSH! The stream rushed under the bridge again, and a hundred bubbles came with it.",
        "The next week, there was a new bin beside the bridge, with a painted sign: “Please keep our stream clean.” In the corner, Bola had drawn one small, bright fish."
      ],
      questions: [
        {
          text: "Why had the stream stopped moving?",
          answer: "Rubbish was blocking it",
          others: ["It had frozen", "A crab drank the water"],
          hint: "What did Fimi find between the stones?",
          why: "Bottles, bags and tins were stuck under the bridge."
        },
        {
          text: "How did Fimi help?",
          answer: "She jumped so that people would look",
          others: ["She pushed all the bottles out", "She painted a sign"],
          hint: "Crab said she was the brightest thing in the water.",
          why: "Her splash made the children look over the bridge and see the rubbish."
        },
        {
          text: "What was new beside the bridge the next week?",
          answer: "A bin and a sign",
          others: ["A boat", "A football pitch"],
          hint: "It gives people a better place for their rubbish.",
          why: "The bin and the sign helped people to keep the stream clean."
        }
      ],
      lesson: "You may be too small to fix a problem alone, but you can help others to see it.",
      makeYourOwn: "design a sign that asks people to look after a place you love."
    }
  ],

  // ---------- Badges ----------

  /*
    "count" says what is being counted. You can use:
    stars, daily, maths, words, memory, quiz, market, drawing, pattern, story (written),
    storiesRead (different stories finished) or art (drawings and patterns).
    "needed" is how many it takes to earn the badge.
  */
  badges: [
    { name: "First Spark", picture: "✨", how: "Earn your first star.", count: "stars", needed: 1 },
    { name: "Star Collector", picture: "🌟", how: "Earn 20 stars.", count: "stars", needed: 20 },
    { name: "Number Explorer", picture: "🔢", how: "Finish Maths Quest 3 times.", count: "maths", needed: 3 },
    { name: "Word Weaver", picture: "🔤", how: "Finish Word Builder 3 times.", count: "words", needed: 3 },
    { name: "Memory Keeper", picture: "🧠", how: "Finish Memory Match 3 times.", count: "memory", needed: 3 },
    { name: "Curious Mind", picture: "🔎", how: "Finish Quick Quiz 3 times.", count: "quiz", needed: 3 },
    { name: "Market Star", picture: "🛒", how: "Finish Market Money 3 times.", count: "market", needed: 3 },
    { name: "Bright Artist", picture: "🎨", how: "Save 3 pictures or patterns.", count: "art", needed: 3 },
    { name: "Storyteller", picture: "✏️", how: "Write and save 2 stories.", count: "story", needed: 2 },
    { name: "Story Lover", picture: "📚", how: "Finish 4 different stories.", count: "storiesRead", needed: 4 },
    { name: "Story Champion", picture: "🏆", how: "Finish 8 different stories.", count: "storiesRead", needed: 8 },
    { name: "Day Maker", picture: "🌞", how: "Do the activity of the day on 5 days.", count: "daily", needed: 5 }
  ],

  // ---------- Create ----------

  colours: [
    { name: "Dark blue", value: "#1e2a5e" },
    { name: "Red", value: "#d62828" },
    { name: "Orange", value: "#f77f00" },
    { name: "Yellow", value: "#ffd23f" },
    { name: "Green", value: "#2a9d4b" },
    { name: "Blue", value: "#2b7de9" },
    { name: "Purple", value: "#7b3fa0" },
    { name: "Pink", value: "#f28ab2" },
    { name: "Dark brown", value: "#5c3a21" },
    { name: "Light brown", value: "#b9804f" }
  ],

  stamps: [
    { name: "Star", picture: "⭐" },
    { name: "Flower", picture: "🌸" },
    { name: "Tree", picture: "🌳" },
    { name: "Sun", picture: "☀️" },
    { name: "Goat", picture: "🐐" },
    { name: "Fish", picture: "🐟" },
    { name: "Bird", picture: "🐦" },
    { name: "Ball", picture: "⚽" }
  ],

  // These join up as: "One day, [character] was [place]. Suddenly, [problem]."
  // Each character must be one person or animal, so that "was" is right.
  storyStarters: {
    characters: [
      "a clever tortoise",
      "a very small elephant",
      "a girl who could talk to birds",
      "a boy with a magic drum",
      "a goat who loved to dance",
      "a grandmother who built robots",
      "a shy lion",
      "a robot with a kind heart",
      "a bus driver with a secret map",
      "a parrot who knew a hundred jokes"
    ],
    places: [
      "at a noisy market",
      "beside a wide river",
      "on top of a tall hill",
      "at a school in the clouds",
      "in a forest full of fireflies",
      "on a long bus journey",
      "at a birthday party",
      "in a garden where the vegetables could sing",
      "on a sandy beach",
      "in a village painted every colour"
    ],
    problems: [
      "all the colours began to disappear",
      "a tiny door opened in the ground",
      "the music stopped and nobody knew why",
      "it started to rain orange juice",
      "a lost baby animal asked for help",
      "everyone forgot how to laugh",
      "a strange letter fell from the sky",
      "the biggest pot of jollof rice went missing",
      "the lights went out and something giggled",
      "the only bridge floated away"
    ]
  },

  // ---------- Learn ----------

  // The ids are used as labels in "words" and "quiz" below, so keep them matching.
  levels: [
    { id: "5-7", label: "5 to 7" },
    { id: "8-9", label: "8 to 9" },
    { id: "10-12", label: "10 to 12" }
  ],

  // makeYourOwn appears at the end of a round, so each visit ends with creating.
  games: {
    maths: {
      title: "Maths Quest",
      makeYourOwn: "invent a number puzzle about things near you and ask someone to solve it."
    },
    words: {
      title: "Word Builder",
      makeYourOwn: "choose a secret word, mix up its letters on paper and give someone a clue."
    },
    memory: {
      title: "Memory Match",
      makeYourOwn: "draw four pairs of small cards on paper and play with someone."
    },
    quiz: {
      title: "Quick Quiz",
      makeYourOwn: "think of a question about something you know well and ask someone."
    },
    market: {
      title: "Market Money",
      makeYourOwn: "draw some pretend notes, put prices on five things and open your own stall."
    }
  },

  /*
    Market Money. "notes" are the naira notes each age group can use.
    The game makes up the prices, so that there is always a way to pay exactly.
  */
  market: {
    notes: {
      "5-7": [10, 20, 50],
      "8-9": [50, 100, 200, 500],
      "10-12": [50, 100, 200, 500, 1000]
    },
    things: [
      { one: "a mango", many: "mangoes", picture: "🥭" },
      { one: "an orange", many: "oranges", picture: "🍊" },
      { one: "a banana", many: "bananas", picture: "🍌" },
      { one: "a pineapple", many: "pineapples", picture: "🍍" },
      { one: "a tomato", many: "tomatoes", picture: "🍅" },
      { one: "a corn cob", many: "corn cobs", picture: "🌽" },
      { one: "a carrot", many: "carrots", picture: "🥕" },
      { one: "a basket", many: "baskets", picture: "🧺" }
    ]
  },

  names: ["Ada", "Tunde", "Musa", "Amina", "Chidi", "Zainab", "Efe", "Bola", "Ngozi", "Sam"],

  // Pretend prices, chosen to make good sums.
  shopItems: [
    { plural: "oranges", price: 100 },
    { plural: "pencils", price: 50 },
    { plural: "puff-puffs", price: 50 },
    { plural: "bananas", price: 100 },
    { plural: "exercise books", price: 200 },
    { plural: "stickers", price: 20 }
  ],

  // Use small letters only, with 3 to 8 letters and no spaces.
  words: {
    "5-7": [
      { word: "goat", clue: "a farm animal with horns that says “maa”" },
      { word: "fish", clue: "an animal that swims and has fins" },
      { word: "sun", clue: "it gives us light in the daytime" },
      { word: "rice", clue: "small grains used to make jollof" },
      { word: "drum", clue: "you tap it to make music" },
      { word: "milk", clue: "a white drink that comes from cows" },
      { word: "tree", clue: "a tall plant with a trunk and branches" },
      { word: "book", clue: "it has pages for you to read" },
      { word: "bird", clue: "an animal with feathers and wings" },
      { word: "yam", clue: "a big root vegetable you can pound" }
    ],
    "8-9": [
      { word: "mango", clue: "a sweet, juicy fruit with one big, flat stone" },
      { word: "school", clue: "a place where children go to learn" },
      { word: "market", clue: "a busy place with many people buying and selling" },
      { word: "rabbit", clue: "a furry animal with long ears that hops" },
      { word: "pepper", clue: "it makes your soup taste hot" },
      { word: "planet", clue: "Earth is one, and so is Mars" },
      { word: "garden", clue: "a place where people grow flowers or vegetables" },
      { word: "lizard", clue: "a small reptile you may see running up a wall" },
      { word: "bridge", clue: "it helps people and cars cross a river" },
      { word: "doctor", clue: "a person who helps you when you are ill" }
    ],
    "10-12": [
      { word: "elephant", clue: "the largest animal living on land" },
      { word: "triangle", clue: "a shape with three sides" },
      { word: "gravity", clue: "the force that pulls things towards the ground" },
      { word: "harvest", clue: "the time when farmers gather their crops" },
      { word: "village", clue: "a place where people live that is smaller than a town" },
      { word: "fraction", clue: "a part of a whole, such as one half" },
      { word: "hospital", clue: "a building where sick people are cared for" },
      { word: "umbrella", clue: "you hold it over your head in the rain" },
      { word: "mosquito", clue: "a tiny flying insect, and some kinds spread malaria" },
      { word: "computer", clue: "a machine that follows instructions called programs" }
    ]
  },

  memoryPictures: [
    { emoji: "🐐", word: "goat" },
    { emoji: "🐟", word: "fish" },
    { emoji: "🌳", word: "tree" },
    { emoji: "🐦", word: "bird" },
    { emoji: "📖", word: "book" },
    { emoji: "🍌", word: "banana" },
    { emoji: "🚌", word: "bus" },
    { emoji: "🐘", word: "elephant" },
    { emoji: "⚽", word: "ball" },
    { emoji: "🔑", word: "key" }
  ],

  memoryInstructions: {
    "5-7": "Find two pictures that are the same.",
    "8-9": "Match each picture to its word.",
    "10-12": "Match each multiplication to its answer."
  },

  /*
    Quick Quiz. "answer" is the right one and "others" are the wrong ones.
    The game mixes them up. "hint" helps after a wrong answer, so it should
    not give the answer away. "why" explains the right answer.
  */
  quiz: {
    "5-7": [
      {
        text: "How many legs does a spider have?",
        answer: "8",
        others: ["6", "10"],
        hint: "It has the same number of legs on each side: four and four.",
        why: "A spider has 8 legs. An insect, such as an ant, has 6."
      },
      {
        text: "Which animal gives us milk?",
        answer: "Cow",
        others: ["Hen", "Lizard"],
        hint: "Think of an animal that feeds its baby with milk.",
        why: "Cows make milk for their calves, and people drink it too."
      },
      {
        text: "What do most plants need to grow?",
        answer: "Sunlight and water",
        others: ["Sugar and tea", "Toys and shoes"],
        hint: "Think about what comes from the sky.",
        why: "Plants use sunlight, water and air to make their food."
      },
      {
        text: "What do we call a baby goat?",
        answer: "A kid",
        others: ["A cub", "A chick"],
        hint: "People sometimes use the same word for a child.",
        why: "A baby goat is a kid. A baby lion is a cub, and a baby hen is a chick."
      },
      {
        text: "How many days are there in one week?",
        answer: "7",
        others: ["5", "10"],
        hint: "Say the days on your fingers, starting with Monday.",
        why: "There are 7 days, from Monday to Sunday."
      },
      {
        text: "What colour do you get when you mix blue and yellow paint?",
        answer: "Green",
        others: ["Red", "Black"],
        hint: "Many leaves are this colour.",
        why: "Blue and yellow paint mix to make green."
      },
      {
        text: "Which part of your body do you use to smell?",
        answer: "Nose",
        others: ["Ear", "Elbow"],
        hint: "It is in the middle of your face.",
        why: "Your nose helps you smell food, flowers and more."
      },
      {
        text: "Which of these animals can fly?",
        answer: "Parrot",
        others: ["Goat", "Tortoise"],
        hint: "Look for the animal with feathers.",
        why: "A parrot is a bird, and it uses its wings to fly."
      },
      {
        text: "Which shape has three sides?",
        answer: "Triangle",
        others: ["Square", "Circle"],
        hint: "It has three corners too.",
        why: "A triangle has three sides and three corners."
      },
      {
        text: "What does ice turn into when it gets warm?",
        answer: "Water",
        others: ["Sand", "Milk"],
        hint: "Think of an ice cube left in a cup.",
        why: "Ice is frozen water, so it melts back into water."
      },
      {
        text: "What gives us light and heat in the daytime?",
        answer: "The Sun",
        others: ["The Moon", "The clouds"],
        hint: "It rises in the morning and sets in the evening.",
        why: "The Sun is a star. It gives Earth light and heat."
      },
      {
        text: "Which animal has a hard shell on its back?",
        answer: "Tortoise",
        others: ["Dog", "Hen"],
        hint: "This animal walks very slowly.",
        why: "A tortoise can pull its head and legs in, so the shell protects it."
      },
      {
        text: "How many legs does a hen have?",
        answer: "2",
        others: ["4", "6"],
        hint: "It has the same number of legs as you.",
        why: "Hens are birds, and birds have 2 legs."
      },
      {
        text: "Where do fish live?",
        answer: "In water",
        others: ["In trees", "In the clouds"],
        hint: "Fish need fins to move around there.",
        why: "Fish live in places such as rivers, lakes and the sea."
      },
      {
        text: "Which part of your body do you use to hear?",
        answer: "Ears",
        others: ["Knees", "Teeth"],
        hint: "You have two, one on each side of your head.",
        why: "Your ears pick up sounds, such as music and voices."
      },
      {
        text: "Which day comes just after Monday?",
        answer: "Tuesday",
        others: ["Sunday", "Friday"],
        hint: "Say the days of the week in order.",
        why: "Monday comes first, then Tuesday, then Wednesday."
      },
      {
        text: "Which of these animals is the tallest?",
        answer: "Giraffe",
        others: ["Goat", "Lion"],
        hint: "It has a very long neck.",
        why: "The giraffe is the tallest animal in the world."
      },
      {
        text: "Which sweet food do honeybees make?",
        answer: "Honey",
        others: ["Cake", "Jam"],
        hint: "It is golden and sticky, and bees keep it in their hive.",
        why: "Honeybees make honey from nectar, a sweet juice found in flowers."
      },
      {
        text: "How many wheels does a bicycle have?",
        answer: "2",
        others: ["3", "4"],
        hint: "There is one at the front and one at the back.",
        why: "“Bi” means two, so a bicycle has 2 wheels."
      },
      {
        text: "What should you do just before you eat?",
        answer: "Wash your hands",
        others: ["Play in the mud", "Put on your shoes"],
        hint: "It helps to keep germs away from your food.",
        why: "Soap and water wash away germs that could make you ill."
      },
      {
        text: "When is the best time to look for stars in the sky?",
        answer: "At night",
        others: ["At lunchtime", "In the middle of the morning"],
        hint: "The sky needs to be dark.",
        why: "Stars are easy to see at night. In the day, sunlight makes the sky too bright."
      },
      {
        text: "Which of these grows on a tree?",
        answer: "Mango",
        others: ["Yam", "Carrot"],
        hint: "The other two grow under the ground.",
        why: "Mangoes hang from the branches of mango trees."
      },
      {
        text: "What do we call a baby dog?",
        answer: "A puppy",
        others: ["A kitten", "A calf"],
        hint: "The other two grow up to be a cat and a cow.",
        why: "A baby dog is a puppy. A kitten is a baby cat, and a calf is a baby cow."
      },
      {
        text: "Count the fingers and thumbs on two hands. How many do most people have?",
        answer: "10",
        others: ["5", "20"],
        hint: "Count one hand first, then carry on with the other.",
        why: "Most people have 5 on each hand, and 5 + 5 = 10."
      }
    ],

    "8-9": [
      {
        text: "What is the capital city of Nigeria?",
        answer: "Abuja",
        others: ["Lagos", "Kano"],
        hint: "It is near the middle of the country.",
        why: "Abuja became the capital in 1991. Before that, it was Lagos."
      },
      {
        text: "Which part of your body pumps blood?",
        answer: "Heart",
        others: ["Stomach", "Brain"],
        hint: "It is in your chest, and it beats faster when you run.",
        why: "Your heart pumps blood all around your body."
      },
      {
        text: "How many legs does an insect have?",
        answer: "6",
        others: ["4", "8"],
        hint: "It has three on each side.",
        why: "Adult insects, such as ants and beetles, have 6 legs."
      },
      {
        text: "Which planet is closest to the Sun?",
        answer: "Mercury",
        others: ["Earth", "Mars"],
        hint: "It is also the smallest planet that goes around our Sun.",
        why: "Mercury is the closest planet to the Sun. Venus comes next, then Earth."
      },
      {
        text: "Which part of a plant takes in water from the soil?",
        answer: "Roots",
        others: ["Flowers", "Fruit"],
        hint: "You usually cannot see this part, because it is underground.",
        why: "Roots take in water and also hold the plant in place."
      },
      {
        text: "What can a caterpillar grow up to be?",
        answer: "A butterfly or moth",
        others: ["A spider", "A snail"],
        hint: "It will have wings.",
        why: "A caterpillar becomes a pupa, then comes out as a butterfly or moth."
      },
      {
        text: "How many minutes are there in one hour?",
        answer: "60",
        others: ["24", "100"],
        hint: "Half an hour is 30 minutes.",
        why: "There are 60 minutes in an hour, and 24 hours in a day."
      },
      {
        text: "Which is the largest continent?",
        answer: "Asia",
        others: ["Africa", "Europe"],
        hint: "India and China are part of it.",
        why: "Asia is the largest continent. Africa is the second largest."
      },
      {
        text: "What colours are on Nigeria’s flag?",
        answer: "Green and white",
        others: ["Red and yellow", "Blue and black"],
        hint: "One of the colours is the colour of farmland.",
        why: "The flag has a white stripe between two green stripes."
      },
      {
        text: "Which gas from the air does your body need to stay alive?",
        answer: "Oxygen",
        others: ["Carbon dioxide", "Helium"],
        hint: "Your lungs take it in, and your blood carries it around your body.",
        why: "Your body uses oxygen to get energy from food."
      },
      {
        text: "Which of these animals is a mammal?",
        answer: "Bat",
        others: ["Parrot", "Crocodile"],
        hint: "Mammals have hair or fur and feed their babies with milk.",
        why: "Bats are mammals that can fly. Parrots are birds, and crocodiles are reptiles."
      },
      {
        text: "Which of these will a magnet pull towards it?",
        answer: "An iron nail",
        others: ["A plastic spoon", "A wooden ruler"],
        hint: "Look for something made of metal.",
        why: "Magnets attract iron. They do not attract plastic or wood."
      },
      {
        text: "How many states does Nigeria have?",
        answer: "36",
        others: ["30", "42"],
        hint: "Work out 6 × 6.",
        why: "Nigeria has 36 states and the Federal Capital Territory, where Abuja is."
      },
      {
        text: "Which is the largest ocean in the world?",
        answer: "The Pacific Ocean",
        others: ["The Atlantic Ocean", "The Indian Ocean"],
        hint: "It lies between Asia and the Americas.",
        why: "The Pacific is the largest ocean. The Atlantic is the second largest."
      },
      {
        text: "Which parts of your body fill with air when you breathe in?",
        answer: "Lungs",
        others: ["Kidneys", "Bones"],
        hint: "You have two of them inside your chest.",
        why: "Your lungs take in oxygen and let out carbon dioxide."
      },
      {
        text: "How many days are there in a leap year?",
        answer: "366",
        others: ["360", "365"],
        hint: "February has one extra day in a leap year.",
        why: "Most years have 365 days. A leap year has one more, 29 February."
      },
      {
        text: "Which of these is a liquid?",
        answer: "Milk",
        others: ["A stone", "A wooden spoon"],
        hint: "A liquid can be poured, and it takes the shape of its cup.",
        why: "Milk flows and can be poured. Stone and wood are solids."
      },
      {
        text: "Which of these animals is a reptile?",
        answer: "Crocodile",
        others: ["Frog", "Hen"],
        hint: "Reptiles have dry, scaly skin and no feathers.",
        why: "Crocodiles are reptiles. Frogs are amphibians, and hens are birds."
      },
      {
        text: "Which planet is often called the Red Planet?",
        answer: "Mars",
        others: ["Venus", "Jupiter"],
        hint: "It is the fourth planet from the Sun.",
        why: "Mars looks red because its soil is full of rusty iron."
      },
      {
        text: "Why do we have day and night?",
        answer: "Earth spins around",
        others: ["The Moon covers the Sun", "The Sun switches off"],
        hint: "It takes about 24 hours to happen once.",
        why: "As Earth spins, the side facing the Sun has day and the other side has night."
      },
      {
        text: "How many sides does a hexagon have?",
        answer: "6",
        others: ["5", "8"],
        hint: "It has one more side than a pentagon.",
        why: "A hexagon has 6 sides. A pentagon has 5, and an octagon has 8."
      },
      {
        text: "Which of these foods has the most protein to help your body grow?",
        answer: "Beans",
        others: ["Sugar", "Cucumber"],
        hint: "People use this food to make akara and moin moin.",
        why: "Beans are full of protein, which helps your body grow and repair itself."
      },
      {
        text: "Which river gave Nigeria its name?",
        answer: "The River Niger",
        others: ["The River Benue", "The River Ogun"],
        hint: "Look closely at the first five letters of “Nigeria”.",
        why: "Nigeria is named after the River Niger, which flows through the country."
      },
      {
        text: "Which land animal can run the fastest?",
        answer: "Cheetah",
        others: ["Lion", "Elephant"],
        hint: "It is a slim, wild cat with black spots.",
        why: "The cheetah is the fastest land animal, but only for a short time."
      }
    ],

    "10-12": [
      {
        text: "What do we call the way green plants make their own food?",
        answer: "Photosynthesis",
        others: ["Digestion", "Evaporation"],
        hint: "The word begins with “photo”, which comes from a word for light.",
        why: "In photosynthesis, plants use light, water and carbon dioxide to make sugar."
      },
      {
        text: "Which is the largest planet that goes around our Sun?",
        answer: "Jupiter",
        others: ["Saturn", "Earth"],
        hint: "It has a giant storm called the Great Red Spot.",
        why: "Jupiter is the largest planet. Saturn is the second largest."
      },
      {
        text: "Where is the longest bone in the human body?",
        answer: "In the thigh",
        others: ["In the upper arm", "In the foot"],
        hint: "It is between two large joints, and it helps you stand and run.",
        why: "The thigh bone is called the femur. It joins your hip to your knee."
      },
      {
        text: "Which two rivers meet at Lokoja in Nigeria?",
        answer: "Niger and Benue",
        others: ["Ogun and Osun", "Cross and Kaduna"],
        hint: "The name of one river sounds a lot like the name of the country.",
        why: "The River Benue joins the River Niger at Lokoja, in Kogi State."
      },
      {
        text: "In which year did Nigeria become independent?",
        answer: "1960",
        others: ["1914", "1999"],
        hint: "It was between 1950 and 1970.",
        why: "Nigeria became independent on 1 October 1960."
      },
      {
        text: "What is it called when liquid water turns into a gas?",
        answer: "Evaporation",
        others: ["Condensation", "Freezing"],
        hint: "This happens when a puddle dries up on a hot day.",
        why: "In evaporation, liquid water becomes water vapour, which is a gas."
      },
      {
        text: "At sea level, at about what temperature does pure water boil?",
        answer: "100°C",
        others: ["50°C", "200°C"],
        hint: "On the Celsius scale, water freezes at 0. Boiling is a round number too.",
        why: "Pure water boils at about 100°C at sea level, and a little lower on high mountains."
      },
      {
        text: "Which force pulls a dropped ball towards the ground?",
        answer: "Gravity",
        others: ["Friction", "Magnetism"],
        hint: "This force also keeps the Moon going around Earth.",
        why: "Earth’s gravity pulls objects towards its centre."
      },
      {
        text: "Which part of your blood carries oxygen around your body?",
        answer: "Red blood cells",
        others: ["White blood cells", "Platelets"],
        hint: "These cells give blood its colour.",
        why: "Red blood cells carry oxygen. White blood cells help fight germs."
      },
      {
        text: "What is the imaginary line around the middle of Earth called?",
        answer: "The Equator",
        others: ["The Prime Meridian", "The Tropic of Cancer"],
        hint: "It is the same distance from the North Pole and the South Pole.",
        why: "The Equator divides Earth into the northern and southern halves."
      },
      {
        text: "Which of these is a renewable source of energy?",
        answer: "Sunlight",
        others: ["Coal", "Petrol"],
        hint: "Renewable means that nature keeps replacing it.",
        why: "Solar panels use sunlight. Coal and petrol come from fuels that take millions of years to form."
      },
      {
        text: "What do we call an animal that eats both plants and animals?",
        answer: "Omnivore",
        others: ["Herbivore", "Carnivore"],
        hint: "“Omni” means “all”.",
        why: "Omnivores eat plants and animals. Herbivores eat plants, and carnivores eat other animals."
      },
      {
        text: "How many chambers does the human heart have?",
        answer: "4",
        others: ["2", "6"],
        hint: "There are two on the left side, and the same number on the right.",
        why: "The heart has 4 chambers: two atria at the top and two ventricles at the bottom."
      },
      {
        text: "What is the chemical formula for water?",
        answer: "H₂O",
        others: ["CO₂", "O₂"],
        hint: "Water is made of hydrogen and oxygen.",
        why: "Each water molecule has two hydrogen atoms and one oxygen atom."
      },
      {
        text: "Which gas do plants take from the air to make their food?",
        answer: "Carbon dioxide",
        others: ["Oxygen", "Helium"],
        hint: "There is more of this gas in the air you breathe out than in the air you breathe in.",
        why: "Plants use carbon dioxide, water and light to make sugar."
      },
      {
        text: "Which is the smallest prime number?",
        answer: "2",
        others: ["1", "3"],
        hint: "A prime number has exactly two factors. How many factors does 1 have?",
        why: "The factors of 2 are 1 and 2. The number 1 has only one factor, so it is not prime."
      },
      {
        text: "What do the three angles inside a flat triangle add up to?",
        answer: "180°",
        others: ["90°", "360°"],
        hint: "It is the same as the angle on a straight line.",
        why: "The angles in a flat triangle always add up to 180°."
      },
      {
        text: "Which country is on Nigeria’s western border?",
        answer: "Benin",
        others: ["Cameroon", "Chad"],
        hint: "There is also a city in Edo State with this word in its name.",
        why: "Benin is to the west, Niger to the north, Chad to the north-east and Cameroon to the east."
      },
      {
        text: "Who wrote the novel “Things Fall Apart”?",
        answer: "Chinua Achebe",
        others: ["Wole Soyinka", "Chimamanda Ngozi Adichie"],
        hint: "It was his first novel, and it came out in 1958.",
        why: "Chinua Achebe’s book has been translated into many languages."
      },
      {
        text: "Which prize did the Nigerian writer Wole Soyinka win in 1986?",
        answer: "The Nobel Prize in Literature",
        others: ["The Nobel Peace Prize", "The Nobel Prize in Physics"],
        hint: "He is known for his plays and poems.",
        why: "He was the first Nigerian to win a Nobel Prize."
      },
      {
        text: "Which kind of rock forms when hot, melted rock cools?",
        answer: "Igneous",
        others: ["Sedimentary", "Metamorphic"],
        hint: "Its name comes from the Latin word for fire.",
        why: "Granite and basalt are igneous rocks."
      },
      {
        text: "What joins your muscles to your bones?",
        answer: "Tendons",
        others: ["Ligaments", "Nerves"],
        hint: "You can feel a strong one at the back of your ankle.",
        why: "Tendons join muscle to bone. Ligaments join one bone to another."
      },
      {
        text: "About how long does Earth take to go once around the Sun?",
        answer: "365 days",
        others: ["24 hours", "30 days"],
        hint: "Think about how long you wait from one birthday to the next.",
        why: "It takes about 365 and a quarter days. The extra quarters are why we have leap years."
      },
      {
        text: "Which instrument measures temperature?",
        answer: "Thermometer",
        others: ["Barometer", "Compass"],
        hint: "“Thermal” means to do with heat.",
        why: "A thermometer measures temperature. A barometer measures air pressure, and a compass shows direction."
      }
    ]
  }
};

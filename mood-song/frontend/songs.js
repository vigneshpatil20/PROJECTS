const SONGS = [
  {
    "name": "Happy",
    "artist": "Pharrell Williams",
    "language": "English",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Can't Stop the Feeling!",
    "artist": "Justin Timberlake",
    "language": "English",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Shake It Off",
    "artist": "Taylor Swift",
    "language": "English",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Uptown Funk",
    "artist": "Mark Ronson ft. Bruno Mars",
    "language": "English",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Walking on Sunshine",
    "artist": "Katrina and the Waves",
    "language": "English",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Badtameez Dil",
    "artist": "Benny Dayal",
    "language": "Hindi",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Gallan Goodiyaan",
    "artist": "Various Artists",
    "language": "Hindi",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "London Thumakda",
    "artist": "Labh Janjua, Sonu Kakkar, Neha Kakkar",
    "language": "Hindi",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Kar Gayi Chull",
    "artist": "Badshah, Fazilpuria, Sukriti Kakar, Neha Kakkar",
    "language": "Hindi",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Ilahi",
    "artist": "Arijit Singh",
    "language": "Hindi",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Butta Bomma",
    "artist": "Armaan Malik",
    "language": "Telugu",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Ramuloo Ramulaa",
    "artist": "Anurag Kulkarni, Mangli",
    "language": "Telugu",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Naatu Naatu",
    "artist": "Rahul Sipligunj, Kaala Bhairava",
    "language": "Telugu",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Seeti Maar",
    "artist": "Jaspreet Jasz, Rita",
    "language": "Telugu",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Mind Block",
    "artist": "Blaaze, Ranina Reddy",
    "language": "Telugu",
    "tags": [
      "happy",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Celebration",
      "Travel"
    ]
  },
  {
    "name": "Someone Like You",
    "artist": "Adele",
    "language": "English",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Fix You",
    "artist": "Coldplay",
    "language": "English",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Someone You Loved",
    "artist": "Lewis Capaldi",
    "language": "English",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Let Her Go",
    "artist": "Passenger",
    "language": "English",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "The Night We Met",
    "artist": "Lord Huron",
    "language": "English",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Channa Mereya",
    "artist": "Arijit Singh",
    "language": "Hindi",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Agar Tum Saath Ho",
    "artist": "Alka Yagnik, Arijit Singh",
    "language": "Hindi",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Kabira",
    "artist": "Tochi Raina, Rekha Bhardwaj",
    "language": "Hindi",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Tadap Tadap",
    "artist": "KK, Dominique Cerejo",
    "language": "Hindi",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Tujhe Bhula Diya",
    "artist": "Mohit Chauhan, Shekhar Ravjiani, Shruti Pathak",
    "language": "Hindi",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Adiga Adiga",
    "artist": "Sid Sriram",
    "language": "Telugu",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Undiporaadhey",
    "artist": "Sid Sriram",
    "language": "Telugu",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Yedho Adaganaa",
    "artist": "Pradeep Kumar",
    "language": "Telugu",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Neeve",
    "artist": "G. V. Prakash Kumar",
    "language": "Telugu",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Oke Oka Lokam",
    "artist": "Sid Sriram",
    "language": "Telugu",
    "tags": [
      "sad",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Numb",
    "artist": "Linkin Park",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "In the End",
    "artist": "Linkin Park",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Believer",
    "artist": "Imagine Dragons",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Stronger",
    "artist": "Kanye West",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Eye of the Tiger",
    "artist": "Survivor",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Lose Yourself",
    "artist": "Eminem",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Thunderstruck",
    "artist": "AC/DC",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Warriors",
    "artist": "Imagine Dragons",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Faint",
    "artist": "Linkin Park",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "The Pretender",
    "artist": "Foo Fighters",
    "language": "English",
    "tags": [
      "angry",
      "pop"
    ],
    "energy": "High",
    "contexts": [
      "Workout"
    ]
  },
  {
    "name": "Yellow",
    "artist": "Coldplay",
    "language": "English",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Banana Pancakes",
    "artist": "Jack Johnson",
    "language": "English",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Better Together",
    "artist": "Jack Johnson",
    "language": "English",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Ocean Eyes",
    "artist": "Billie Eilish",
    "language": "English",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Sunflower",
    "artist": "Post Malone, Swae Lee",
    "language": "English",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Clair de Lune",
    "artist": "Claude Debussy",
    "language": "Instrumental",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "River Flows in You",
    "artist": "Yiruma",
    "language": "Instrumental",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Experience",
    "artist": "Ludovico Einaudi",
    "language": "Instrumental",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Nuvole Bianche",
    "artist": "Ludovico Einaudi",
    "language": "Instrumental",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Gymnopédie No. 1",
    "artist": "Erik Satie",
    "language": "Instrumental",
    "tags": [
      "chill",
      "pop"
    ],
    "energy": "Low",
    "contexts": [
      "Study / College",
      "Night / Relaxation"
    ]
  },
  {
    "name": "Tum Hi Ho",
    "artist": "Arijit Singh",
    "language": "Hindi",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Raabta",
    "artist": "Arijit Singh",
    "language": "Hindi",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Kesariya",
    "artist": "Arijit Singh",
    "language": "Hindi",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Pehla Nasha",
    "artist": "Udit Narayan, Sadhana Sargam",
    "language": "Hindi",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Hawayein",
    "artist": "Arijit Singh",
    "language": "Hindi",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Inkem Inkem Inkem Kaavaale",
    "artist": "Sid Sriram",
    "language": "Telugu",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Samajavaragamana",
    "artist": "Sid Sriram",
    "language": "Telugu",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Vachindamma",
    "artist": "Sid Sriram",
    "language": "Telugu",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Oh Sita Hey Rama",
    "artist": "SPB Charan, Ramya Behara",
    "language": "Telugu",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  },
  {
    "name": "Kadalalle",
    "artist": "Sid Sriram, Aishwarya Ravichandran",
    "language": "Telugu",
    "tags": [
      "romantic",
      "pop"
    ],
    "energy": "Medium",
    "contexts": [
      "Everyday"
    ]
  }
];

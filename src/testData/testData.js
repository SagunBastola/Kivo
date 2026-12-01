export const tenQuizzes = [
  // 1. Science
  {
    quizName: "Space & Astronomy Basics",
    category: "Science",
    difficulty: "Easy",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Solar System",
        durationSec: 420,
        questions: [
          {
            questionText: "Which planet is closest to the Sun?",
            points: 1,
            options: [
              { text: "Venus", isCorrect: false },
              { text: "Mercury", isCorrect: true },
              { text: "Mars", isCorrect: false },
            ],
          },
          {
            questionText: "Which planet is known as the Red Planet?",
            points: 1,
            options: [
              { text: "Mars", isCorrect: true },
              { text: "Jupiter", isCorrect: false },
              { text: "Saturn", isCorrect: false },
            ],
          },
          {
            questionText: "Which is the largest planet in our solar system?",
            points: 1,
            options: [
              { text: "Neptune", isCorrect: false },
              { text: "Saturn", isCorrect: false },
              { text: "Jupiter", isCorrect: true },
            ],
          },
          {
            questionText: "Which planet has the most prominent ring system?",
            points: 1,
            options: [
              { text: "Saturn", isCorrect: true },
              { text: "Uranus", isCorrect: false },
              { text: "Mercury", isCorrect: false },
            ],
          },
          {
            questionText: "What is Earth's only natural satellite?",
            points: 1,
            options: [
              { text: "Titan", isCorrect: false },
              { text: "The Moon", isCorrect: true },
              { text: "Europa", isCorrect: false },
            ],
          },
          {
            questionText: "Which planet rotates on its side with an extreme axial tilt?",
            points: 1,
            options: [
              { text: "Venus", isCorrect: false },
              { text: "Uranus", isCorrect: true },
              { text: "Mars", isCorrect: false },
            ],
          },
          {
            questionText: "Which planet is the hottest due to its thick carbon dioxide atmosphere?",
            points: 1,
            options: [
              { text: "Mercury", isCorrect: false },
              { text: "Venus", isCorrect: true },
              { text: "Neptune", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Stars & Galaxies",
        durationSec: 420,
        questions: [
          {
            questionText: "What type of star is our Sun?",
            points: 1,
            options: [
              { text: "G-type main-sequence star", isCorrect: true },
              { text: "Red supergiant", isCorrect: false },
              { text: "White dwarf", isCorrect: false },
            ],
          },
          {
            questionText: "Which galaxy is Earth located in?",
            points: 1,
            options: [
              { text: "Andromeda", isCorrect: false },
              { text: "Milky Way", isCorrect: true },
              { text: "Triangulum", isCorrect: false },
            ],
          },
          {
            questionText: "What is the closest star system to the Sun?",
            points: 2,
            options: [
              { text: "Alpha Centauri", isCorrect: true },
              { text: "Sirius", isCorrect: false },
              { text: "Betelgeuse", isCorrect: false },
            ],
          },
          {
            questionText: "What do astronomers call a region in space where gravity pulls so strongly that light cannot escape?",
            points: 1,
            options: [
              { text: "Nebula", isCorrect: false },
              { text: "Black hole", isCorrect: true },
              { text: "Pulsar", isCorrect: false },
            ],
          },
          {
            questionText: "Which major spiral galaxy is closest to the Milky Way?",
            points: 1,
            options: [
              { text: "Andromeda", isCorrect: true },
              { text: "Sombrero", isCorrect: false },
              { text: "Whirlpool", isCorrect: false },
            ],
          },
          {
            questionText: "What is a cloud of gas and dust in space called?",
            points: 1,
            options: [
              { text: "Quasar", isCorrect: false },
              { text: "Nebula", isCorrect: true },
              { text: "Comet", isCorrect: false },
            ],
          },
          {
            questionText: "Which element makes up most of the Sun's mass?",
            points: 1,
            options: [
              { text: "Helium", isCorrect: false },
              { text: "Hydrogen", isCorrect: true },
              { text: "Oxygen", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Space Exploration",
        durationSec: 420,
        questions: [
          {
            questionText: "Who was the first human to walk on the Moon?",
            points: 1,
            options: [
              { text: "Buzz Aldrin", isCorrect: false },
              { text: "Neil Armstrong", isCorrect: true },
              { text: "Yuri Gagarin", isCorrect: false },
            ],
          },
          {
            questionText: "Who was the first human in space?",
            points: 1,
            options: [
              { text: "Yuri Gagarin", isCorrect: true },
              { text: "Alan Shepard", isCorrect: false },
              { text: "John Glenn", isCorrect: false },
            ],
          },
          {
            questionText: "Which NASA space telescope launched in 1990 and orbits Earth?",
            points: 1,
            options: [
              { text: "Hubble Space Telescope", isCorrect: true },
              { text: "Kepler", isCorrect: false },
              { text: "Spitzer", isCorrect: false },
            ],
          },
          {
            questionText: "Which Apollo mission first landed humans on the Moon?",
            points: 1,
            options: [
              { text: "Apollo 10", isCorrect: false },
              { text: "Apollo 11", isCorrect: true },
              { text: "Apollo 13", isCorrect: false },
            ],
          },
          {
            questionText: "Which rover landed on Mars in February 2021?",
            points: 2,
            options: [
              { text: "Spirit", isCorrect: false },
              { text: "Perseverance", isCorrect: true },
              { text: "Sojourner", isCorrect: false },
            ],
          },
          {
            questionText: "What is the name of the first artificial Earth satellite launched in 1957?",
            points: 1,
            options: [
              { text: "Explorer 1", isCorrect: false },
              { text: "Sputnik 1", isCorrect: true },
              { text: "Voyager 1", isCorrect: false },
            ],
          },
          {
            questionText: "Which spacecraft is the farthest human-made object from Earth?",
            points: 2,
            options: [
              { text: "Voyager 1", isCorrect: true },
              { text: "New Horizons", isCorrect: false },
              { text: "Juno", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 2. Literature
  {
    quizName: "Classic World Literature",
    category: "Literature",
    difficulty: "Medium",
    durationSec: 1350,
    rounds: [
      {
        roundName: "19th Century Novels",
        durationSec: 450,
        questions: [
          {
            questionText: "Who wrote 'Pride and Prejudice'?",
            points: 1,
            options: [
              { text: "Charlotte Bronte", isCorrect: false },
              { text: "Jane Austen", isCorrect: true },
              { text: "Mary Shelley", isCorrect: false },
            ],
          },
          {
            questionText: "Who authored 'Crime and Punishment'?",
            points: 2,
            options: [
              { text: "Leo Tolstoy", isCorrect: false },
              { text: "Fyodor Dostoevsky", isCorrect: true },
              { text: "Anton Chekhov", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Frankenstein'?",
            points: 1,
            options: [
              { text: "Mary Shelley", isCorrect: true },
              { text: "Bram Stoker", isCorrect: false },
              { text: "Emily Bronte", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Moby-Dick'?",
            points: 1,
            options: [
              { text: "Mark Twain", isCorrect: false },
              { text: "Herman Melville", isCorrect: true },
              { text: "Nathaniel Hawthorne", isCorrect: false },
            ],
          },
          {
            questionText: "Who is the author of 'Wuthering Heights'?",
            points: 1,
            options: [
              { text: "Emily Bronte", isCorrect: true },
              { text: "Anne Bronte", isCorrect: false },
              { text: "George Eliot", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Great Expectations'?",
            points: 1,
            options: [
              { text: "Charles Dickens", isCorrect: true },
              { text: "Thomas Hardy", isCorrect: false },
              { text: "Oscar Wilde", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Les Miserables'?",
            points: 1,
            options: [
              { text: "Alexandre Dumas", isCorrect: false },
              { text: "Victor Hugo", isCorrect: true },
              { text: "Gustave Flaubert", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Drama & Theater",
        durationSec: 450,
        questions: [
          {
            questionText: "Which play by William Shakespeare features the characters Rosencrantz and Guildenstern?",
            points: 2,
            options: [
              { text: "Macbeth", isCorrect: false },
              { text: "Hamlet", isCorrect: true },
              { text: "Othello", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Waiting for Godot'?",
            points: 2,
            options: [
              { text: "Samuel Beckett", isCorrect: true },
              { text: "Harold Pinter", isCorrect: false },
              { text: "Arthur Miller", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote the play 'Death of a Salesman'?",
            points: 1,
            options: [
              { text: "Tennessee Williams", isCorrect: false },
              { text: "Arthur Miller", isCorrect: true },
              { text: "Eugene O'Neill", isCorrect: false },
            ],
          },
          {
            questionText: "In Shakespeare's 'Romeo and Juliet', in which city is the play set?",
            points: 1,
            options: [
              { text: "Venice", isCorrect: false },
              { text: "Verona", isCorrect: true },
              { text: "Milan", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'A Doll's House'?",
            points: 2,
            options: [
              { text: "Henrik Ibsen", isCorrect: true },
              { text: "August Strindberg", isCorrect: false },
              { text: "Anton Chekhov", isCorrect: false },
            ],
          },
          {
            questionText: "Which Greek playwright wrote 'Oedipus Rex'?",
            points: 2,
            options: [
              { text: "Sophocles", isCorrect: true },
              { text: "Euripides", isCorrect: false },
              { text: "Aristophanes", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'The Importance of Being Earnest'?",
            points: 1,
            options: [
              { text: "George Bernard Shaw", isCorrect: false },
              { text: "Oscar Wilde", isCorrect: true },
              { text: "Noel Coward", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Poetry & Mythology",
        durationSec: 450,
        questions: [
          {
            questionText: "Who composed the epic poems 'The Iliad' and 'The Odyssey'?",
            points: 1,
            options: [
              { text: "Virgil", isCorrect: false },
              { text: "Homer", isCorrect: true },
              { text: "Ovid", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'The Divine Comedy'?",
            points: 2,
            options: [
              { text: "Dante Alighieri", isCorrect: true },
              { text: "Petrarch", isCorrect: false },
              { text: "Giovanni Boccaccio", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote the poem 'The Raven'?",
            points: 1,
            options: [
              { text: "Walt Whitman", isCorrect: false },
              { text: "Edgar Allan Poe", isCorrect: true },
              { text: "Robert Frost", isCorrect: false },
            ],
          },
          {
            questionText: "Which poet wrote 'Paradise Lost'?",
            points: 2,
            options: [
              { text: "John Milton", isCorrect: true },
              { text: "John Donne", isCorrect: false },
              { text: "William Blake", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Leaves of Grass'?",
            points: 1,
            options: [
              { text: "Emily Dickinson", isCorrect: false },
              { text: "Walt Whitman", isCorrect: true },
              { text: "Langston Hughes", isCorrect: false },
            ],
          },
          {
            questionText: "In Greek mythology, who flew too close to the Sun with wax wings?",
            points: 1,
            options: [
              { text: "Perseus", isCorrect: false },
              { text: "Icarus", isCorrect: true },
              { text: "Theseus", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'The Road Not Taken'?",
            points: 1,
            options: [
              { text: "Robert Frost", isCorrect: true },
              { text: "T.S. Eliot", isCorrect: false },
              { text: "W.B. Yeats", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 3. Sports
  {
    quizName: "Global Sports Trivia",
    category: "Sports",
    difficulty: "Hard",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Olympics & Football",
        durationSec: 420,
        questions: [
          {
            questionText: "Which country won the first FIFA World Cup in 1930?",
            points: 2,
            options: [
              { text: "Brazil", isCorrect: false },
              { text: "Argentina", isCorrect: false },
              { text: "Uruguay", isCorrect: true },
            ],
          },
          {
            questionText: "Which city hosted the Summer Olympics in 1992?",
            points: 2,
            options: [
              { text: "Seoul", isCorrect: false },
              { text: "Barcelona", isCorrect: true },
              { text: "Atlanta", isCorrect: false },
            ],
          },
          {
            questionText: "How many players are on the field per team in standard association football?",
            points: 1,
            options: [
              { text: "10", isCorrect: false },
              { text: "11", isCorrect: true },
              { text: "12", isCorrect: false },
            ],
          },
          {
            questionText: "Which player has won the most FIFA World Cup tournaments as a player?",
            points: 2,
            options: [
              { text: "Pele", isCorrect: true },
              { text: "Diego Maradona", isCorrect: false },
              { text: "Lionel Messi", isCorrect: false },
            ],
          },
          {
            questionText: "In which sport did Michael Phelps win 23 Olympic gold medals?",
            points: 1,
            options: [
              { text: "Rowing", isCorrect: false },
              { text: "Swimming", isCorrect: true },
              { text: "Athletics", isCorrect: false },
            ],
          },
          {
            questionText: "Which country hosted the 2014 FIFA World Cup?",
            points: 1,
            options: [
              { text: "South Africa", isCorrect: false },
              { text: "Brazil", isCorrect: true },
              { text: "Russia", isCorrect: false },
            ],
          },
          {
            questionText: "How many rings are on the Olympic flag?",
            points: 1,
            options: [
              { text: "4", isCorrect: false },
              { text: "5", isCorrect: true },
              { text: "6", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Tennis & Cricket",
        durationSec: 420,
        questions: [
          {
            questionText: "Which Grand Slam tennis tournament is played on grass courts?",
            points: 1,
            options: [
              { text: "French Open", isCorrect: false },
              { text: "Wimbledon", isCorrect: true },
              { text: "US Open", isCorrect: false },
            ],
          },
          {
            questionText: "How many balls are in a standard over in cricket?",
            points: 1,
            options: [
              { text: "5", isCorrect: false },
              { text: "6", isCorrect: true },
              { text: "8", isCorrect: false },
            ],
          },
          {
            questionText: "Which Grand Slam tournament is played on clay courts at Roland Garros?",
            points: 1,
            options: [
              { text: "Australian Open", isCorrect: false },
              { text: "French Open", isCorrect: true },
              { text: "Wimbledon", isCorrect: false },
            ],
          },
          {
            questionText: "Which country won the inaugural ICC Men's T20 World Cup in 2007?",
            points: 2,
            options: [
              { text: "Pakistan", isCorrect: false },
              { text: "India", isCorrect: true },
              { text: "Australia", isCorrect: false },
            ],
          },
          {
            questionText: "In tennis, what score comes after 30 in a game?",
            points: 1,
            options: [
              { text: "40", isCorrect: true },
              { text: "45", isCorrect: false },
              { text: "50", isCorrect: false },
            ],
          },
          {
            questionText: "How many players are on each side in a standard cricket match?",
            points: 1,
            options: [
              { text: "9", isCorrect: false },
              { text: "11", isCorrect: true },
              { text: "12", isCorrect: false },
            ],
          },
          {
            questionText: "Who has won the most men's Grand Slam singles titles in tennis history?",
            points: 2,
            options: [
              { text: "Roger Federer", isCorrect: false },
              { text: "Rafael Nadal", isCorrect: false },
              { text: "Novak Djokovic", isCorrect: true },
            ],
          },
        ],
      },
      {
        roundName: "Motorsports & Athletics",
        durationSec: 420,
        questions: [
          {
            questionText: "How long is a standard Olympic marathon?",
            points: 2,
            options: [
              { text: "40.195 km", isCorrect: false },
              { text: "42.195 km", isCorrect: true },
              { text: "45.000 km", isCorrect: false },
            ],
          },
          {
            questionText: "Which circuit hosts the Monaco Grand Prix in Formula 1?",
            points: 1,
            options: [
              { text: "Circuit de Monaco", isCorrect: true },
              { text: "Silverstone", isCorrect: false },
              { text: "Monza", isCorrect: false },
            ],
          },
          {
            questionText: "Who holds the men's 100m world record?",
            points: 1,
            options: [
              { text: "Tyson Gay", isCorrect: false },
              { text: "Usain Bolt", isCorrect: true },
              { text: "Noah Lyles", isCorrect: false },
            ],
          },
          {
            questionText: "Which Italian constructor is the oldest surviving team in Formula 1?",
            points: 1,
            options: [
              { text: "Ferrari", isCorrect: true },
              { text: "Alfa Romeo", isCorrect: false },
              { text: "Maserati", isCorrect: false },
            ],
          },
          {
            questionText: "How many events make up a men's Olympic decathlon?",
            points: 2,
            options: [
              { text: "8", isCorrect: false },
              { text: "10", isCorrect: true },
              { text: "12", isCorrect: false },
            ],
          },
          {
            questionText: "Which endurance race takes place annually in France over 24 hours?",
            points: 2,
            options: [
              { text: "24 Hours of Daytona", isCorrect: false },
              { text: "24 Hours of Le Mans", isCorrect: true },
              { text: "Spa 24 Hours", isCorrect: false },
            ],
          },
          {
            questionText: "In pole vault, what material replaced bamboo and aluminum to allow much higher vaults?",
            points: 2,
            options: [
              { text: "Carbon fiber and fiberglass", isCorrect: true },
              { text: "Titanium", isCorrect: false },
              { text: "Hickory wood", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 4. History
  {
    quizName: "World History Milestones",
    category: "History",
    difficulty: "Medium",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Ancient Civilizations",
        durationSec: 420,
        questions: [
          {
            questionText: "Which ancient civilization built Machu Picchu?",
            points: 1,
            options: [
              { text: "Aztec", isCorrect: false },
              { text: "Inca", isCorrect: true },
              { text: "Maya", isCorrect: false },
            ],
          },
          {
            questionText: "Which ancient civilization developed cuneiform writing?",
            points: 2,
            options: [
              { text: "Sumerians in Mesopotamia", isCorrect: true },
              { text: "Ancient Egyptians", isCorrect: false },
              { text: "Minoans", isCorrect: false },
            ],
          },
          {
            questionText: "Which river was central to Ancient Egyptian civilization?",
            points: 1,
            options: [
              { text: "Tigris", isCorrect: false },
              { text: "Nile", isCorrect: true },
              { text: "Jordan", isCorrect: false },
            ],
          },
          {
            questionText: "Who was the first Emperor of a unified China?",
            points: 2,
            options: [
              { text: "Qin Shi Huang", isCorrect: true },
              { text: "Emperor Wu of Han", isCorrect: false },
              { text: "Kublai Khan", isCorrect: false },
            ],
          },
          {
            questionText: "Which ancient city was destroyed by the eruption of Mount Vesuvius in 79 CE?",
            points: 1,
            options: [
              { text: "Athens", isCorrect: false },
              { text: "Pompeii", isCorrect: true },
              { text: "Carthage", isCorrect: false },
            ],
          },
          {
            questionText: "What script was used in Ancient Egypt for formal inscriptions?",
            points: 1,
            options: [
              { text: "Hieroglyphics", isCorrect: true },
              { text: "Linear B", isCorrect: false },
              { text: "Sanskrit", isCorrect: false },
            ],
          },
          {
            questionText: "Which ancient wonder stood in Alexandria and guided ships into harbor?",
            points: 2,
            options: [
              { text: "Colossus of Rhodes", isCorrect: false },
              { text: "Lighthouse of Alexandria", isCorrect: true },
              { text: "Temple of Artemis", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Medieval & Early Modern",
        durationSec: 420,
        questions: [
          {
            questionText: "In what year was the Magna Carta sealed in England?",
            points: 2,
            options: [
              { text: "1066", isCorrect: false },
              { text: "1215", isCorrect: true },
              { text: "1492", isCorrect: false },
            ],
          },
          {
            questionText: "Who invented the movable-type printing press in Europe around 1440?",
            points: 1,
            options: [
              { text: "Johannes Gutenberg", isCorrect: true },
              { text: "Leonardo da Vinci", isCorrect: false },
              { text: "Galileo Galilei", isCorrect: false },
            ],
          },
          {
            questionText: "Which empire's capital fell to Ottoman forces in 1453?",
            points: 2,
            options: [
              { text: "Byzantine Empire", isCorrect: true },
              { text: "Roman Republic", isCorrect: false },
              { text: "Persian Empire", isCorrect: false },
            ],
          },
          {
            questionText: "Who led the Norman conquest of England in 1066?",
            points: 1,
            options: [
              { text: "Richard the Lionheart", isCorrect: false },
              { text: "William the Conqueror", isCorrect: true },
              { text: "Alfred the Great", isCorrect: false },
            ],
          },
          {
            questionText: "Which Portuguese explorer's expedition completed the first circumnavigation of the Earth?",
            points: 2,
            options: [
              { text: "Ferdinand Magellan", isCorrect: true },
              { text: "Vasco da Gama", isCorrect: false },
              { text: "Bartolomeu Dias", isCorrect: false },
            ],
          },
          {
            questionText: "What period of European cultural, artistic, and scientific rebirth began in the 14th century?",
            points: 1,
            options: [
              { text: "The Renaissance", isCorrect: true },
              { text: "The Enlightenment", isCorrect: false },
              { text: "The Reformation", isCorrect: false },
            ],
          },
          {
            questionText: "Which trade route connected East Asia with the Mediterranean for centuries?",
            points: 1,
            options: [
              { text: "Amber Road", isCorrect: false },
              { text: "Silk Road", isCorrect: true },
              { text: "Spice Route", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "20th Century World",
        durationSec: 420,
        questions: [
          {
            questionText: "In which year did World War II end?",
            points: 1,
            options: [
              { text: "1944", isCorrect: false },
              { text: "1945", isCorrect: true },
              { text: "1946", isCorrect: false },
            ],
          },
          {
            questionText: "In which year did the Berlin Wall fall?",
            points: 1,
            options: [
              { text: "1987", isCorrect: false },
              { text: "1989", isCorrect: true },
              { text: "1991", isCorrect: false },
            ],
          },
          {
            questionText: "Which organization was founded in 1945 after World War II to promote international cooperation?",
            points: 1,
            options: [
              { text: "League of Nations", isCorrect: false },
              { text: "United Nations", isCorrect: true },
              { text: "ASEAN", isCorrect: false },
            ],
          },
          {
            questionText: "Which ship sank on its maiden voyage in April 1912?",
            points: 1,
            options: [
              { text: "RMS Lusitania", isCorrect: false },
              { text: "RMS Titanic", isCorrect: true },
              { text: "HMHS Britannic", isCorrect: false },
            ],
          },
          {
            questionText: "Who led India's non-violent independence movement against British rule?",
            points: 1,
            options: [
              { text: "Jawaharlal Nehru", isCorrect: false },
              { text: "Mahatma Gandhi", isCorrect: true },
              { text: "Subhas Chandra Bose", isCorrect: false },
            ],
          },
          {
            questionText: "What was the name of the U.S. program that developed the first nuclear weapons during World War II?",
            points: 2,
            options: [
              { text: "Operation Overlord", isCorrect: false },
              { text: "Manhattan Project", isCorrect: true },
              { text: "Apollo Project", isCorrect: false },
            ],
          },
          {
            questionText: "In which year was the Universal Declaration of Human Rights adopted by the UN General Assembly?",
            points: 2,
            options: [
              { text: "1945", isCorrect: false },
              { text: "1948", isCorrect: true },
              { text: "1950", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 5. Geography
  {
    quizName: "World Geography & Landmarks",
    category: "Geography",
    difficulty: "Easy",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Countries & Capitals",
        durationSec: 420,
        questions: [
          {
            questionText: "What is the capital city of Japan?",
            points: 1,
            options: [
              { text: "Kyoto", isCorrect: false },
              { text: "Tokyo", isCorrect: true },
              { text: "Osaka", isCorrect: false },
            ],
          },
          {
            questionText: "What is the capital city of Canada?",
            points: 1,
            options: [
              { text: "Toronto", isCorrect: false },
              { text: "Ottawa", isCorrect: true },
              { text: "Vancouver", isCorrect: false },
            ],
          },
          {
            questionText: "What is the capital city of Australia?",
            points: 1,
            options: [
              { text: "Sydney", isCorrect: false },
              { text: "Canberra", isCorrect: true },
              { text: "Melbourne", isCorrect: false },
            ],
          },
          {
            questionText: "What is the capital city of Brazil?",
            points: 1,
            options: [
              { text: "Rio de Janeiro", isCorrect: false },
              { text: "Brasilia", isCorrect: true },
              { text: "Sao Paulo", isCorrect: false },
            ],
          },
          {
            questionText: "Which country is both in Europe and Asia?",
            points: 1,
            options: [
              { text: "Turkiye", isCorrect: true },
              { text: "Portugal", isCorrect: false },
              { text: "Chile", isCorrect: false },
            ],
          },
          {
            questionText: "What is the capital city of Egypt?",
            points: 1,
            options: [
              { text: "Alexandria", isCorrect: false },
              { text: "Cairo", isCorrect: true },
              { text: "Luxor", isCorrect: false },
            ],
          },
          {
            questionText: "Which country has the largest land area in the world?",
            points: 1,
            options: [
              { text: "China", isCorrect: false },
              { text: "Russia", isCorrect: true },
              { text: "United States", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Mountains, Rivers & Oceans",
        durationSec: 420,
        questions: [
          {
            questionText: "Which is the highest mountain above sea level on Earth?",
            points: 1,
            options: [
              { text: "K2", isCorrect: false },
              { text: "Mount Everest", isCorrect: true },
              { text: "Kangchenjunga", isCorrect: false },
            ],
          },
          {
            questionText: "Which ocean is the largest on Earth?",
            points: 1,
            options: [
              { text: "Atlantic Ocean", isCorrect: false },
              { text: "Pacific Ocean", isCorrect: true },
              { text: "Indian Ocean", isCorrect: false },
            ],
          },
          {
            questionText: "Which South American river has the largest water discharge volume?",
            points: 1,
            options: [
              { text: "Parana River", isCorrect: false },
              { text: "Amazon River", isCorrect: true },
              { text: "Orinoco River", isCorrect: false },
            ],
          },
          {
            questionText: "Which mountain range separates Europe from Asia in western Russia?",
            points: 2,
            options: [
              { text: "Ural Mountains", isCorrect: true },
              { text: "Carpathians", isCorrect: false },
              { text: "Pyrenees", isCorrect: false },
            ],
          },
          {
            questionText: "Which sea lies between Jordan and Israel?",
            points: 1,
            options: [
              { text: "Red Sea", isCorrect: false },
              { text: "Dead Sea", isCorrect: true },
              { text: "Caspian Sea", isCorrect: false },
            ],
          },
          {
            questionText: "Which is the longest mountain range above water on Earth?",
            points: 2,
            options: [
              { text: "Rockies", isCorrect: false },
              { text: "Andes", isCorrect: true },
              { text: "Alps", isCorrect: false },
            ],
          },
          {
            questionText: "Which ocean borders Antarctica to the south?",
            points: 1,
            options: [
              { text: "Southern Ocean", isCorrect: true },
              { text: "Arctic Ocean", isCorrect: false },
              { text: "Indian Ocean", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Deserts & Continents",
        durationSec: 420,
        questions: [
          {
            questionText: "Which is the largest hot desert in the world?",
            points: 1,
            options: [
              { text: "Gobi Desert", isCorrect: false },
              { text: "Sahara Desert", isCorrect: true },
              { text: "Kalahari Desert", isCorrect: false },
            ],
          },
          {
            questionText: "Which continent has the most sovereign countries?",
            points: 1,
            options: [
              { text: "Asia", isCorrect: false },
              { text: "Africa", isCorrect: true },
              { text: "Europe", isCorrect: false },
            ],
          },
          {
            questionText: "In which continent is the Atacama Desert located?",
            points: 2,
            options: [
              { text: "North America", isCorrect: false },
              { text: "South America", isCorrect: true },
              { text: "Africa", isCorrect: false },
            ],
          },
          {
            questionText: "Which continent is completely south of the equator?",
            points: 1,
            options: [
              { text: "Antarctica", isCorrect: true },
              { text: "South America", isCorrect: false },
              { text: "Asia", isCorrect: false },
            ],
          },
          {
            questionText: "Which desert spans parts of northern China and southern Mongolia?",
            points: 1,
            options: [
              { text: "Mojave Desert", isCorrect: false },
              { text: "Gobi Desert", isCorrect: true },
              { text: "Thar Desert", isCorrect: false },
            ],
          },
          {
            questionText: "Which is the smallest continent by land area?",
            points: 1,
            options: [
              { text: "Europe", isCorrect: false },
              { text: "Australia", isCorrect: true },
              { text: "Antarctica", isCorrect: false },
            ],
          },
          {
            questionText: "Which desert is famous for its red sand dunes in southern Africa?",
            points: 2,
            options: [
              { text: "Namib Desert", isCorrect: true },
              { text: "Sonoran Desert", isCorrect: false },
              { text: "Great Victoria Desert", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 6. Science (Medium)
  {
    quizName: "Chemistry & Physics Essentials",
    category: "Science",
    difficulty: "Medium",
    durationSec: 1350,
    rounds: [
      {
        roundName: "Periodic Table & Elements",
        durationSec: 450,
        questions: [
          {
            questionText: "What is the chemical symbol for gold?",
            points: 1,
            options: [
              { text: "Go", isCorrect: false },
              { text: "Au", isCorrect: true },
              { text: "Ag", isCorrect: false },
            ],
          },
          {
            questionText: "Which noble gas is most abundant in Earth's atmosphere?",
            points: 2,
            options: [
              { text: "Neon", isCorrect: false },
              { text: "Argon", isCorrect: true },
              { text: "Helium", isCorrect: false },
            ],
          },
          {
            questionText: "What is the chemical symbol for sodium?",
            points: 1,
            options: [
              { text: "So", isCorrect: false },
              { text: "Na", isCorrect: true },
              { text: "K", isCorrect: false },
            ],
          },
          {
            questionText: "Which element has the atomic number 1?",
            points: 1,
            options: [
              { text: "Helium", isCorrect: false },
              { text: "Hydrogen", isCorrect: true },
              { text: "Lithium", isCorrect: false },
            ],
          },
          {
            questionText: "Which metal is liquid at standard room temperature?",
            points: 1,
            options: [
              { text: "Mercury", isCorrect: true },
              { text: "Gallium", isCorrect: false },
              { text: "Lead", isCorrect: false },
            ],
          },
          {
            questionText: "What is the chemical symbol for iron?",
            points: 1,
            options: [
              { text: "Ir", isCorrect: false },
              { text: "Fe", isCorrect: true },
              { text: "In", isCorrect: false },
            ],
          },
          {
            questionText: "Which halogen is a purple-black solid at room temperature and used in antiseptics?",
            points: 2,
            options: [
              { text: "Iodine", isCorrect: true },
              { text: "Fluorine", isCorrect: false },
              { text: "Chlorine", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Forces, Motion & Energy",
        durationSec: 450,
        questions: [
          {
            questionText: "What is the SI unit of electric current?",
            points: 1,
            options: [
              { text: "Volt", isCorrect: false },
              { text: "Ampere", isCorrect: true },
              { text: "Ohm", isCorrect: false },
            ],
          },
          {
            questionText: "Which law of motion states that for every action there is an equal and opposite reaction?",
            points: 1,
            options: [
              { text: "Newton's First Law", isCorrect: false },
              { text: "Newton's Third Law", isCorrect: true },
              { text: "Hooke's Law", isCorrect: false },
            ],
          },
          {
            questionText: "What is the SI unit of force?",
            points: 1,
            options: [
              { text: "Joule", isCorrect: false },
              { text: "Newton", isCorrect: true },
              { text: "Watt", isCorrect: false },
            ],
          },
          {
            questionText: "Which form of energy does an object possess due to its motion?",
            points: 1,
            options: [
              { text: "Potential energy", isCorrect: false },
              { text: "Kinetic energy", isCorrect: true },
              { text: "Thermal energy", isCorrect: false },
            ],
          },
          {
            questionText: "Approximately what is the speed of light in a vacuum?",
            points: 2,
            options: [
              { text: "300,000 km/s", isCorrect: true },
              { text: "150,000 km/s", isCorrect: false },
              { text: "30,000 km/s", isCorrect: false },
            ],
          },
          {
            questionText: "What is the SI unit of electrical resistance?",
            points: 1,
            options: [
              { text: "Ohm", isCorrect: true },
              { text: "Farad", isCorrect: false },
              { text: "Henry", isCorrect: false },
            ],
          },
          {
            questionText: "Which phenomenon causes light to bend when passing from air into water?",
            points: 1,
            options: [
              { text: "Diffraction", isCorrect: false },
              { text: "Refraction", isCorrect: true },
              { text: "Polarization", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Chemical Reactions & Matter",
        durationSec: 450,
        questions: [
          {
            questionText: "What is the pH value of pure neutral water at 25 degrees Celsius?",
            points: 1,
            options: [
              { text: "5", isCorrect: false },
              { text: "7", isCorrect: true },
              { text: "9", isCorrect: false },
            ],
          },
          {
            questionText: "Which process converts a solid directly into a gas without passing through a liquid state?",
            points: 2,
            options: [
              { text: "Condensation", isCorrect: false },
              { text: "Sublimation", isCorrect: true },
              { text: "Evaporation", isCorrect: false },
            ],
          },
          {
            questionText: "What is the chemical formula for table salt?",
            points: 1,
            options: [
              { text: "NaCl", isCorrect: true },
              { text: "KCl", isCorrect: false },
              { text: "CaCO3", isCorrect: false },
            ],
          },
          {
            questionText: "Which type of chemical bond involves the sharing of electron pairs between atoms?",
            points: 2,
            options: [
              { text: "Ionic bond", isCorrect: false },
              { text: "Covalent bond", isCorrect: true },
              { text: "Hydrogen bond", isCorrect: false },
            ],
          },
          {
            questionText: "What is the chemical formula for methane?",
            points: 1,
            options: [
              { text: "CH4", isCorrect: true },
              { text: "C2H6", isCorrect: false },
              { text: "CO2", isCorrect: false },
            ],
          },
          {
            questionText: "A chemical reaction that releases heat to its surroundings is called what?",
            points: 1,
            options: [
              { text: "Endothermic", isCorrect: false },
              { text: "Exothermic", isCorrect: true },
              { text: "Catalytic", isCorrect: false },
            ],
          },
          {
            questionText: "Which gas turns limewater milky when bubbled through it?",
            points: 1,
            options: [
              { text: "Oxygen", isCorrect: false },
              { text: "Carbon dioxide", isCorrect: true },
              { text: "Nitrogen", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 7. History (Hard)
  {
    quizName: "Empires & Revolutions",
    category: "History",
    difficulty: "Hard",
    durationSec: 1440,
    rounds: [
      {
        roundName: "Classical & Asian Empires",
        durationSec: 480,
        questions: [
          {
            questionText: "Which dynasty founded the Forbidden City in Beijing?",
            points: 2,
            options: [
              { text: "Ming Dynasty", isCorrect: true },
              { text: "Qing Dynasty", isCorrect: false },
              { text: "Song Dynasty", isCorrect: false },
            ],
          },
          {
            questionText: "Which Mauryan emperor converted to Buddhism after the Kalinga War?",
            points: 2,
            options: [
              { text: "Chandragupta Maurya", isCorrect: false },
              { text: "Ashoka", isCorrect: true },
              { text: "Bindusara", isCorrect: false },
            ],
          },
          {
            questionText: "Which empire was ruled by Cyrus the Great in the 6th century BCE?",
            points: 2,
            options: [
              { text: "Achaemenid Persian Empire", isCorrect: true },
              { text: "Roman Empire", isCorrect: false },
              { text: "Guptas", isCorrect: false },
            ],
          },
          {
            questionText: "Which Khmer temple complex in Cambodia was originally built as a Hindu temple in the 12th century?",
            points: 2,
            options: [
              { text: "Borobudur", isCorrect: false },
              { text: "Angkor Wat", isCorrect: true },
              { text: "Bagan", isCorrect: false },
            ],
          },
          {
            questionText: "Who founded the Mongol Empire in 1206?",
            points: 1,
            options: [
              { text: "Genghis Khan", isCorrect: true },
              { text: "Ogedei Khan", isCorrect: false },
              { text: "Hulagu Khan", isCorrect: false },
            ],
          },
          {
            questionText: "Which period of Japanese history is characterized by rule by the Tokugawa shogunate?",
            points: 2,
            options: [
              { text: "Heian period", isCorrect: false },
              { text: "Edo period", isCorrect: true },
              { text: "Kamakura period", isCorrect: false },
            ],
          },
          {
            questionText: "Which South American empire was centered around Cusco?",
            points: 1,
            options: [
              { text: "Aztec Empire", isCorrect: false },
              { text: "Inca Empire", isCorrect: true },
              { text: "Toltec Empire", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Age of Revolutions",
        durationSec: 480,
        questions: [
          {
            questionText: "In which year did the French Revolution begin?",
            points: 1,
            options: [
              { text: "1776", isCorrect: false },
              { text: "1789", isCorrect: true },
              { text: "1815", isCorrect: false },
            ],
          },
          {
            questionText: "Which fortress-prison in Paris was stormed on July 14, 1789?",
            points: 1,
            options: [
              { text: "The Bastille", isCorrect: true },
              { text: "Chateau d'If", isCorrect: false },
              { text: "Conciergerie", isCorrect: false },
            ],
          },
          {
            questionText: "Who was a key leader of the Haitian Revolution and former enslaved person?",
            points: 2,
            options: [
              { text: "Toussaint Louverture", isCorrect: true },
              { text: "Simon Bolivar", isCorrect: false },
              { text: "Jose de San Martin", isCorrect: false },
            ],
          },
          {
            questionText: "Which event in 1917 brought the Bolsheviks to power in Russia?",
            points: 2,
            options: [
              { text: "February Revolution", isCorrect: false },
              { text: "October Revolution", isCorrect: true },
              { text: "Decembrist Revolt", isCorrect: false },
            ],
          },
          {
            questionText: "Which series of revolutions swept across Europe in 1848?",
            points: 2,
            options: [
              { text: "Spring of Nations", isCorrect: true },
              { text: "Glorious Revolution", isCorrect: false },
              { text: "Velvet Revolution", isCorrect: false },
            ],
          },
          {
            questionText: "Which Venezuelan military leader played a central role in liberating several South American countries from Spanish rule?",
            points: 1,
            options: [
              { text: "Simon Bolivar", isCorrect: true },
              { text: "Bernardo O'Higgins", isCorrect: false },
              { text: "Miguel Hidalgo", isCorrect: false },
            ],
          },
          {
            questionText: "Which British monarch reigned during the American Revolutionary War?",
            points: 2,
            options: [
              { text: "George II", isCorrect: false },
              { text: "George III", isCorrect: true },
              { text: "George IV", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Treaties & Diplomacy",
        durationSec: 480,
        questions: [
          {
            questionText: "The 1648 Peace of Westphalia ended which major European conflict?",
            points: 2,
            options: [
              { text: "Seven Years' War", isCorrect: false },
              { text: "Thirty Years' War", isCorrect: true },
              { text: "War of the Spanish Succession", isCorrect: false },
            ],
          },
          {
            questionText: "Which treaty formally ended World War I with Germany in 1919?",
            points: 1,
            options: [
              { text: "Treaty of Brest-Litovsk", isCorrect: false },
              { text: "Treaty of Versailles", isCorrect: true },
              { text: "Treaty of Ghent", isCorrect: false },
            ],
          },
          {
            questionText: "Which congress reorganized the map of Europe after Napoleon's defeat?",
            points: 2,
            options: [
              { text: "Congress of Vienna", isCorrect: true },
              { text: "Congress of Berlin", isCorrect: false },
              { text: "Yalta Conference", isCorrect: false },
            ],
          },
          {
            questionText: "The 1944 Bretton Woods conference established which two international financial institutions?",
            points: 2,
            options: [
              { text: "IMF and World Bank", isCorrect: true },
              { text: "WTO and OECD", isCorrect: false },
              { text: "BIS and EIB", isCorrect: false },
            ],
          },
          {
            questionText: "Which 1998 agreement helped bring an end to most of the violence in Northern Ireland?",
            points: 2,
            options: [
              { text: "Good Friday Agreement", isCorrect: true },
              { text: "Anglo-Irish Treaty", isCorrect: false },
              { text: "Sunningdale Agreement", isCorrect: false },
            ],
          },
          {
            questionText: "Which treaty established the European Economic Community in 1957?",
            points: 2,
            options: [
              { text: "Treaty of Rome", isCorrect: true },
              { text: "Maastricht Treaty", isCorrect: false },
              { text: "Treaty of Lisbon", isCorrect: false },
            ],
          },
          {
            questionText: "Which 1959 treaty set aside Antarctica for peaceful scientific research?",
            points: 2,
            options: [
              { text: "Antarctic Treaty", isCorrect: true },
              { text: "Kyoto Protocol", isCorrect: false },
              { text: "Outer Space Treaty", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 8. Geography (Medium)
  {
    quizName: "Maps, Borders & Climate",
    category: "Geography",
    difficulty: "Medium",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Borders & Islands",
        durationSec: 420,
        questions: [
          {
            questionText: "Which is the largest island in the world (excluding continents)?",
            points: 1,
            options: [
              { text: "Madagascar", isCorrect: false },
              { text: "Greenland", isCorrect: true },
              { text: "Borneo", isCorrect: false },
            ],
          },
          {
            questionText: "Which country has the longest land border with the United States?",
            points: 1,
            options: [
              { text: "Mexico", isCorrect: false },
              { text: "Canada", isCorrect: true },
              { text: "Russia", isCorrect: false },
            ],
          },
          {
            questionText: "Which island nation lies southeast of India in the Indian Ocean?",
            points: 1,
            options: [
              { text: "Sri Lanka", isCorrect: true },
              { text: "Maldives", isCorrect: false },
              { text: "Mauritius", isCorrect: false },
            ],
          },
          {
            questionText: "Which strait separates Spain from Morocco?",
            points: 2,
            options: [
              { text: "Strait of Hormuz", isCorrect: false },
              { text: "Strait of Gibraltar", isCorrect: true },
              { text: "Bering Strait", isCorrect: false },
            ],
          },
          {
            questionText: "Which two countries share the Iberian Peninsula?",
            points: 1,
            options: [
              { text: "Spain and Portugal", isCorrect: true },
              { text: "Italy and Greece", isCorrect: false },
              { text: "Norway and Sweden", isCorrect: false },
            ],
          },
          {
            questionText: "Which country is completely landlocked by South Africa?",
            points: 2,
            options: [
              { text: "Eswatini", isCorrect: false },
              { text: "Lesotho", isCorrect: true },
              { text: "Botswana", isCorrect: false },
            ],
          },
          {
            questionText: "Which sea is bordered by countries including Greece, Turkey, and Egypt?",
            points: 1,
            options: [
              { text: "Black Sea", isCorrect: false },
              { text: "Mediterranean Sea", isCorrect: true },
              { text: "Baltic Sea", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Climate & Biomes",
        durationSec: 420,
        questions: [
          {
            questionText: "Which biome is characterized by permanently frozen subsoil called permafrost?",
            points: 1,
            options: [
              { text: "Savanna", isCorrect: false },
              { text: "Tundra", isCorrect: true },
              { text: "Chaparral", isCorrect: false },
            ],
          },
          {
            questionText: "Which climate zone sits near zero degrees latitude?",
            points: 1,
            options: [
              { text: "Tropical", isCorrect: true },
              { text: "Polar", isCorrect: false },
              { text: "Subarctic", isCorrect: false },
            ],
          },
          {
            questionText: "What is a seasonal prevailing wind pattern that brings heavy rainfall to South and Southeast Asia?",
            points: 1,
            options: [
              { text: "Trade wind", isCorrect: false },
              { text: "Monsoon", isCorrect: true },
              { text: "Chinook", isCorrect: false },
            ],
          },
          {
            questionText: "Which forest biome is dominated by evergreen conifers and stretches across high northern latitudes?",
            points: 2,
            options: [
              { text: "Taiga (boreal forest)", isCorrect: true },
              { text: "Mangrove", isCorrect: false },
              { text: "Steppe", isCorrect: false },
            ],
          },
          {
            questionText: "What phenomenon involves periodic warming of sea surface temperatures in the central and eastern equatorial Pacific?",
            points: 2,
            options: [
              { text: "El Nino", isCorrect: true },
              { text: "Gulf Stream", isCorrect: false },
              { text: "Jet stream", isCorrect: false },
            ],
          },
          {
            questionText: "Which type of coastal ecosystem thrives in tropical and subtropical intertidal zones?",
            points: 1,
            options: [
              { text: "Mangrove forest", isCorrect: true },
              { text: "Alpine meadow", isCorrect: false },
              { text: "Polar ice sheet", isCorrect: false },
            ],
          },
          {
            questionText: "What is the name for treeless grassy plains in Eurasia?",
            points: 1,
            options: [
              { text: "Pampas", isCorrect: false },
              { text: "Steppe", isCorrect: true },
              { text: "Veldt", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Coordinates & Cartography",
        durationSec: 420,
        questions: [
          {
            questionText: "At approximately what latitude is the Equator located?",
            points: 1,
            options: [
              { text: "0 degrees", isCorrect: true },
              { text: "23.5 degrees", isCorrect: false },
              { text: "90 degrees", isCorrect: false },
            ],
          },
          {
            questionText: "Which line of longitude defines zero degrees?",
            points: 1,
            options: [
              { text: "International Date Line", isCorrect: false },
              { text: "Prime Meridian", isCorrect: true },
              { text: "Tropic of Cancer", isCorrect: false },
            ],
          },
          {
            questionText: "What do lines of latitude measure?",
            points: 1,
            options: [
              { text: "Distance north or south of the Equator", isCorrect: true },
              { text: "Distance east or west of Greenwich", isCorrect: false },
              { text: "Elevation above sea level", isCorrect: false },
            ],
          },
          {
            questionText: "What do contour lines on a topographic map connect?",
            points: 2,
            options: [
              { text: "Points of equal elevation", isCorrect: true },
              { text: "Points of equal rainfall", isCorrect: false },
              { text: "Points of equal population", isCorrect: false },
            ],
          },
          {
            questionText: "Approximately what latitude marks the Tropic of Capricorn?",
            points: 2,
            options: [
              { text: "23.5 degrees South", isCorrect: true },
              { text: "23.5 degrees North", isCorrect: false },
              { text: "66.5 degrees South", isCorrect: false },
            ],
          },
          {
            questionText: "What does a map scale of 1:50,000 mean?",
            points: 2,
            options: [
              { text: "1 unit on the map equals 50,000 of the same units on the ground", isCorrect: true },
              { text: "The map covers 50,000 square kilometers", isCorrect: false },
              { text: "50,000 grid cells are shown", isCorrect: false },
            ],
          },
          {
            questionText: "Which imaginary line roughly follows 180 degrees longitude and marks a calendar day change?",
            points: 1,
            options: [
              { text: "International Date Line", isCorrect: true },
              { text: "Arctic Circle", isCorrect: false },
              { text: "Tropic of Cancer", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 9. Literature (Easy)
  {
    quizName: "Famous Stories & Characters",
    category: "Literature",
    difficulty: "Easy",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Fairy Tales & Fables",
        durationSec: 420,
        questions: [
          {
            questionText: "In the fable 'The Tortoise and the Hare', who wins the race?",
            points: 1,
            options: [
              { text: "The Hare", isCorrect: false },
              { text: "The Tortoise", isCorrect: true },
              { text: "It ends in a tie", isCorrect: false },
            ],
          },
          {
            questionText: "What leaves Cinderella's slipper behind at the royal ball?",
            points: 1,
            options: [
              { text: "A glass slipper", isCorrect: true },
              { text: "A silver boot", isCorrect: false },
              { text: "A velvet shoe", isCorrect: false },
            ],
          },
          {
            questionText: "In 'Little Red Riding Hood', who is disguised in grandmother's bed?",
            points: 1,
            options: [
              { text: "A fox", isCorrect: false },
              { text: "The wolf", isCorrect: true },
              { text: "A bear", isCorrect: false },
            ],
          },
          {
            questionText: "What object does Pinocchio's nose grow longer when he does?",
            points: 1,
            options: [
              { text: "When he tells a lie", isCorrect: true },
              { text: "When he eats sweets", isCorrect: false },
              { text: "When he falls asleep", isCorrect: false },
            ],
          },
          {
            questionText: "How many bears live in the cottage in 'Goldilocks and the Three Bears'?",
            points: 1,
            options: [
              { text: "Two", isCorrect: false },
              { text: "Three", isCorrect: true },
              { text: "Four", isCorrect: false },
            ],
          },
          {
            questionText: "In 'Jack and the Beanstalk', what grows up toward the clouds?",
            points: 1,
            options: [
              { text: "A giant beanstalk", isCorrect: true },
              { text: "An oak tree", isCorrect: false },
              { text: "A sunflower", isCorrect: false },
            ],
          },
          {
            questionText: "Ancient Greek fables are traditionally credited to which storyteller?",
            points: 1,
            options: [
              { text: "Aesop", isCorrect: true },
              { text: "Perrault", isCorrect: false },
              { text: "Andersen", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Adventure & Fantasy",
        durationSec: 420,
        questions: [
          {
            questionText: "Who is the author of 'The Hobbit'?",
            points: 1,
            options: [
              { text: "C.S. Lewis", isCorrect: false },
              { text: "J.R.R. Tolkien", isCorrect: true },
              { text: "Roald Dahl", isCorrect: false },
            ],
          },
          {
            questionText: "What is the name of the boy who never grows up in J.M. Barrie's stories?",
            points: 1,
            options: [
              { text: "Peter Pan", isCorrect: true },
              { text: "Tom Sawyer", isCorrect: false },
              { text: "Oliver Twist", isCorrect: false },
            ],
          },
          {
            questionText: "In 'The Chronicles of Narnia', through what piece of furniture do children enter Narnia in 'The Lion, the Witch and the Wardrobe'?",
            points: 1,
            options: [
              { text: "A wardrobe", isCorrect: true },
              { text: "A grandfather clock", isCorrect: false },
              { text: "A fireplace", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Alice's Adventures in Wonderland'?",
            points: 1,
            options: [
              { text: "Lewis Carroll", isCorrect: true },
              { text: "Mark Twain", isCorrect: false },
              { text: "L. Frank Baum", isCorrect: false },
            ],
          },
          {
            questionText: "In 'The Wonderful Wizard of Oz', what color is the road Dorothy follows?",
            points: 1,
            options: [
              { text: "Red brick", isCorrect: false },
              { text: "Yellow brick", isCorrect: true },
              { text: "Blue stone", isCorrect: false },
            ],
          },
          {
            questionText: "Who wrote 'Treasure Island'?",
            points: 1,
            options: [
              { text: "Robert Louis Stevenson", isCorrect: true },
              { text: "Jules Verne", isCorrect: false },
              { text: "Daniel Defoe", isCorrect: false },
            ],
          },
          {
            questionText: "In 'The Lord of the Rings', what is the name of Frodo Baggins's loyal gardener friend?",
            points: 1,
            options: [
              { text: "Samwise Gamgee", isCorrect: true },
              { text: "Peregrin Took", isCorrect: false },
              { text: "Meriadoc Brandybuck", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Detectives & Mysteries",
        durationSec: 420,
        questions: [
          {
            questionText: "Who created the detective Sherlock Holmes?",
            points: 1,
            options: [
              { text: "Agatha Christie", isCorrect: false },
              { text: "Arthur Conan Doyle", isCorrect: true },
              { text: "Edgar Allan Poe", isCorrect: false },
            ],
          },
          {
            questionText: "What is the street address of Sherlock Holmes in London?",
            points: 1,
            options: [
              { text: "10 Downing Street", isCorrect: false },
              { text: "221B Baker Street", isCorrect: true },
              { text: "12 Grimmauld Place", isCorrect: false },
            ],
          },
          {
            questionText: "Who is Sherlock Holmes's loyal companion and biographer?",
            points: 1,
            options: [
              { text: "Dr. John Watson", isCorrect: true },
              { text: "Inspector Lestrade", isCorrect: false },
              { text: "Hercule Poirot", isCorrect: false },
            ],
          },
          {
            questionText: "Which Belgian detective was created by Agatha Christie?",
            points: 1,
            options: [
              { text: "Miss Marple", isCorrect: false },
              { text: "Hercule Poirot", isCorrect: true },
              { text: "Philip Marlowe", isCorrect: false },
            ],
          },
          {
            questionText: "Which Agatha Christie novel takes place aboard a stuck luxury train?",
            points: 1,
            options: [
              { text: "Murder on the Orient Express", isCorrect: true },
              { text: "And Then There Were None", isCorrect: false },
              { text: "Death on the Nile", isCorrect: false },
            ],
          },
          {
            questionText: "Who is the fictional amateur sleuth from the village of St. Mary Mead?",
            points: 1,
            options: [
              { text: "Nancy Drew", isCorrect: false },
              { text: "Miss Marple", isCorrect: true },
              { text: "Sherlock Holmes", isCorrect: false },
            ],
          },
          {
            questionText: "Which short story by Edgar Allan Poe features C. Auguste Dupin and is often called the first modern detective story?",
            points: 2,
            options: [
              { text: "The Murders in the Rue Morgue", isCorrect: true },
              { text: "The Tell-Tale Heart", isCorrect: false },
              { text: "The Pit and the Pendulum", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // 10. Others
  {
    quizName: "General Knowledge & Inventions",
    category: "Others",
    difficulty: "Medium",
    durationSec: 1260,
    rounds: [
      {
        roundName: "Everyday Inventions",
        durationSec: 420,
        questions: [
          {
            questionText: "Who is credited with inventing the practical incandescent light bulb commercialized in the late 19th century?",
            points: 1,
            options: [
              { text: "Nikola Tesla", isCorrect: false },
              { text: "Thomas Edison", isCorrect: true },
              { text: "Guglielmo Marconi", isCorrect: false },
            ],
          },
          {
            questionText: "Who invented the World Wide Web in 1989?",
            points: 1,
            options: [
              { text: "Vint Cerf", isCorrect: false },
              { text: "Tim Berners-Lee", isCorrect: true },
              { text: "Linus Torvalds", isCorrect: false },
            ],
          },
          {
            questionText: "Which Scottish-born inventor is widely credited with patenting the practical telephone in 1876?",
            points: 1,
            options: [
              { text: "Alexander Graham Bell", isCorrect: true },
              { text: "Samuel Morse", isCorrect: false },
              { text: "James Watt", isCorrect: false },
            ],
          },
          {
            questionText: "Which brothers made the first controlled, sustained, powered airplane flight in 1903?",
            points: 1,
            options: [
              { text: "Lumiere brothers", isCorrect: false },
              { text: "Wright brothers", isCorrect: true },
              { text: "Montgolfier brothers", isCorrect: false },
            ],
          },
          {
            questionText: "What was the first high-level programming language created by Grace Hopper's team and later standardized in the 1950s?",
            points: 2,
            options: [
              { text: "COBOL", isCorrect: true },
              { text: "Pascal", isCorrect: false },
              { text: "Rust", isCorrect: false },
            ],
          },
          {
            questionText: "Which invention by Alexander Fleming in 1928 revolutionized medicine?",
            points: 1,
            options: [
              { text: "Penicillin", isCorrect: true },
              { text: "X-ray machine", isCorrect: false },
              { text: "Stethoscope", isCorrect: false },
            ],
          },
          {
            questionText: "What does HTTP stand for on the web?",
            points: 1,
            options: [
              { text: "HyperText Transfer Protocol", isCorrect: true },
              { text: "High Transfer Text Process", isCorrect: false },
              { text: "Hyperlink Transmission Program", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Arts & Music",
        durationSec: 420,
        questions: [
          {
            questionText: "Who painted the 'Mona Lisa'?",
            points: 1,
            options: [
              { text: "Michelangelo", isCorrect: false },
              { text: "Leonardo da Vinci", isCorrect: true },
              { text: "Raphael", isCorrect: false },
            ],
          },
          {
            questionText: "How many keys are on a standard full-size piano?",
            points: 1,
            options: [
              { text: "76", isCorrect: false },
              { text: "88", isCorrect: true },
              { text: "92", isCorrect: false },
            ],
          },
          {
            questionText: "Who painted 'The Starry Night'?",
            points: 1,
            options: [
              { text: "Claude Monet", isCorrect: false },
              { text: "Vincent van Gogh", isCorrect: true },
              { text: "Pablo Picasso", isCorrect: false },
            ],
          },
          {
            questionText: "Which composer wrote the 'Moonlight Sonata'?",
            points: 1,
            options: [
              { text: "Ludwig van Beethoven", isCorrect: true },
              { text: "Johann Sebastian Bach", isCorrect: false },
              { text: "Frederic Chopin", isCorrect: false },
            ],
          },
          {
            questionText: "Which art movement was co-founded by Pablo Picasso and Georges Braque?",
            points: 2,
            options: [
              { text: "Cubism", isCorrect: true },
              { text: "Impressionism", isCorrect: false },
              { text: "Baroque", isCorrect: false },
            ],
          },
          {
            questionText: "How many strings does a standard violin have?",
            points: 1,
            options: [
              { text: "4", isCorrect: true },
              { text: "5", isCorrect: false },
              { text: "6", isCorrect: false },
            ],
          },
          {
            questionText: "Who sculpted the marble statue 'David' in Florence?",
            points: 1,
            options: [
              { text: "Donatello", isCorrect: false },
              { text: "Michelangelo", isCorrect: true },
              { text: "Bernini", isCorrect: false },
            ],
          },
        ],
      },
      {
        roundName: "Symbols, Currencies & Trivia",
        durationSec: 420,
        questions: [
          {
            questionText: "What is the currency of the United Kingdom?",
            points: 1,
            options: [
              { text: "Euro", isCorrect: false },
              { text: "Pound sterling", isCorrect: true },
              { text: "Swiss franc", isCorrect: false },
            ],
          },
          {
            questionText: "Which chemical element's symbol is 'Ag'?",
            points: 1,
            options: [
              { text: "Argon", isCorrect: false },
              { text: "Silver", isCorrect: true },
              { text: "Gold", isCorrect: false },
            ],
          },
          {
            questionText: "How many sides does a hexagon have?",
            points: 1,
            options: [
              { text: "5", isCorrect: false },
              { text: "6", isCorrect: true },
              { text: "8", isCorrect: false },
            ],
          },
          {
            questionText: "What is the currency of Switzerland?",
            points: 1,
            options: [
              { text: "Euro", isCorrect: false },
              { text: "Swiss franc", isCorrect: true },
              { text: "Krona", isCorrect: false },
            ],
          },
          {
            questionText: "What does the Roman numeral 'L' represent?",
            points: 1,
            options: [
              { text: "50", isCorrect: true },
              { text: "100", isCorrect: false },
              { text: "500", isCorrect: false },
            ],
          },
          {
            questionText: "Which planet in our solar system has the shortest day (rotation period)?",
            points: 2,
            options: [
              { text: "Jupiter", isCorrect: true },
              { text: "Mars", isCorrect: false },
              { text: "Earth", isCorrect: false },
            ],
          },
          {
            questionText: "How many minutes are in 2.5 hours?",
            points: 1,
            options: [
              { text: "120", isCorrect: false },
              { text: "150", isCorrect: true },
              { text: "180", isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
];
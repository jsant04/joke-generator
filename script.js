
        const compliments = [
            "Your smile is proof that the best things in life are free.",
            "You’re like a human sunrise.",
            "If you were a vegetable, you'd be a 'cute-cumber.'",
            "Being around you is like a happy little vacation.",
            "You’re even better than a 'Buy One Get One Free' sale.",
            "You’re the 'cool side of the pillow' personified.",
            "Your brain is as sexy as your face.",
            "You’re a gold medal in a world of participation trophies.",
            "You have the kind of energy that makes people want to be better.",
            "If you were a box of crayons, you’d be the giant one with the sharpener.",
            "You’re more fun than bubble wrap.",
            "You're like the main character, but actually likable.",
            "Your taste in music is probably immaculate.",
            "You have a way of making boring things sound exciting.",
            "You’re the person people hope shows up to the party.",
            "I bet you’re the kind of person who returns shopping carts.",
            "You’re cooler than a penguin’s toes.",
            "Your kindness is a superpower.",
            "You’re like the melody everyone wants to hum.",
            "You’re the reason someone smiled today.",
            "I'd trust you with my Wi-Fi password.",
            "You're smarter than Google and way more charming.",
            "You’re 100% organic, grass-fed awesome.",
            "You make high-waisted jeans look good.",
            "You have the confidence of a toddler wearing a Batman cape.",
            "If being awesome was a crime, you’d be on the Most Wanted list.",
            "You’re the extra scoop of sprinkles on the sundae of life.",
            "You’re like a localized miracle.",
            "You’re better than an auto-reply when you're busy.",
            "I bet you make babies laugh just by looking at them.",
            "You’re the plot twist everyone was hoping for.",
            "You’re like coffee—bold, warm, and essential.",
            "You have a very symmetrical face. It's pleasant.",
            "You’re a high-five in human form.",
            "If you were a dog, you’d be the one that everyone wants to pet.",
            "You’re the 'unexpectedly finding $20 in your pocket' of people.",
            "You’re worth more than all the Bitcoin in the world.",
            "You’re the goat. Not the animal, the Greatest Of All Time.",
            "You’re a limited edition masterpiece.",
            "Your vibe is so high, it's basically orbit.",
            "You’re the person I’d want to be stuck in an elevator with.",
            "You’re the password to my happiness.",
            "You’re the MVP of being you.",
            "You make the rest of us look like we’re trying too hard.",
            "You have an excellent soul.",
            "You’re a walking high-five.",
            "I bet you give the best hugs.",
            "You’re like a slow-motion walk away from an explosion.",
            "Your laugh should be used as a ringtone."
        ];

        const jokes = [
            { q: "Why don't scientists trust atoms?", a: "Because they make up everything!" },
            { q: "What do you call a fake noodle?", a: "An Impasta." },
            { q: "Why did the scarecrow win an award?", a: "Because he was outstanding in his field!" },
            { q: "How does a penguin build its house?", a: "Igloos it together!" },
            { q: "What did the ocean say to the beach?", a: "Nothing, it just waved." },
            { q: "Why did the bicycle fall over?", a: "Because it was two-tired!" },
            { q: "What do you call cheese that isn't yours?", a: "Nacho cheese." },
            { q: "Why can't Elsa have a balloon?", a: "Because she will Let It Go." },
            { q: "What do you call a bear with no teeth?", a: "A gummy bear!" },
            { q: "Why did the golfer bring two pairs of pants?", a: "In case he got a hole in one." },
            { q: "What do you call a snowman with a six pack?", a: "An abdominal snowman." },
            { q: "Why was the math book sad?", a: "Because it had too many problems." },
            { q: "How do you organize a space party?", a: "You planet." },
            { q: "Why did the tomato blush?", a: "Because it saw the salad dressing." },
            { q: "What do you call a lazy kangaroo?", a: "A pouch potato." },
            { q: "Why don't skeletons fight each other?", a: "They don't have the guts." },
            { q: "What’s orange and sounds like a parrot?", a: "A carrot." },
            { q: "Why did the cookie go to the doctor?", a: "Because he was feeling crumbly." },
            { q: "What do you call an alligator in a vest?", a: "An investigator." },
            { q: "Why did the invisible man turn down the job offer?", a: "He couldn't see himself doing it." },
            { q: "What kind of shoes do ninjas wear?", a: "Sneakers." },
            { q: "Why did the student eat his homework?", a: "Because the teacher told him it was a piece of cake." },
            { q: "What do you call a pile of cats?", a: "A meow-ntain." },
            { q: "Why did the orange stop?", a: "It ran out of juice." },
            { q: "What do you call a fly without wings?", a: "A walk." },
            { q: "How do you stop a bull from charging?", a: "Take away its credit card." },
            { q: "Why are elevators so funny?", a: "They have their ups and downs." },
            { q: "What do you call a belt with a clock on it?", a: "A waist of time." },
            { q: "What is a tree's favorite drink?", a: "Root beer." },
            { q: "Why did the man put his money in the freezer?", a: "He wanted cold hard cash." },
            { q: "What do you call a sleeping dinosaur?", a: "A dino-snore." },
            { q: "Why did the stadium get hot after the game?", a: "Because all the fans left." },
            { q: "What has four wheels and flies?", a: "A garbage truck." },
            { q: "Why was 6 afraid of 7?", a: "Because 7, 8, 9!" },
            { q: "What do you call a cold dog?", a: "A chili dog." },
            { q: "Why do seagulls fly over the ocean?", a: "Because if they flew over the bay, they’d be bagels." },
            { q: "What do you call a factory that makes okay products?", a: "A satisfactory." },
            { q: "How does the moon cut his hair?", a: "Eclipse it." },
            { q: "What do you call a ghost's true love?", a: "A ghoul-friend." },
            { q: "Why was the belt arrested?", a: "For holding up a pair of pants." },
            { q: "What did the zero say to the eight?", a: "Nice belt!" },
            { q: "How do you make a tissue dance?", a: "You put a little boogey in it." },
            { q: "What do you call a pig that knows karate?", a: "A pork chop." },
            { q: "Why can't you give Elsa a balloon?", a: "She'll let it go!" },
            { q: "What's a pirate's favorite letter?", a: "You think it's R, but it be the C!" },
            { q: "Why don't mountains get cold in the winter?", a: "They wear snowcaps." },
            { q: "What do you call a sleeping bull?", a: "A bulldozer." },
            { q: "How do you catch a squirrel?", a: "Climb a tree and act like a nut." },
            { q: "Why did the computer go to the doctor?", a: "It had a virus!" },
            { q: "What do you call a group of unorganized cats?", a: "A cat-astrophe." }
        ];

        const symbols = ["🌈", "🍭", "🦄", "🍕", "🎸", "🚀", "💎", "🧁", "🦁", "🎨", "🍀", "☀️", "🌙", "🧿", "🎈", "🍒", "🥨", "🧩", "🍩", "🌮"];
        const colors = ["#FF6B6B", "#FFD166", "#4ECDC4", "#9B59B6", "#3498DB", "#E67E22", "#2ECC71", "#F1C40F"];

        const mainText = document.getElementById('main-text');
        const subText = document.getElementById('sub-text');
        const btnComp = document.getElementById('btn-compliment');
        const btnJoke = document.getElementById('btn-joke');
        const symbolTR = document.getElementById('symbol-tr');
        const symbolBL = document.getElementById('symbol-bl');

        let isAnimating = false;

        function getRandomElement(arr) {
            return arr[Math.floor(Math.random() * arr.length)];
        }

        function getContrastColor(hex) {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            const brightness = (r * 299 + g * 587 + b * 114) / 1000;
            return brightness > 125 ? '#212529' : 'white';
        }

        function updateCardStyle() {
            // Pick two different symbols (usually)
            const symTR = getRandomElement(symbols);
            const symBL = getRandomElement(symbols);
            
            // Pick two colors
            const colorTR = getRandomElement(colors);
            const colorBL = getRandomElement(colors);
            
            symbolTR.innerText = symTR;
            symbolBL.innerText = symBL;
            
            symbolTR.style.backgroundColor = colorTR;
            symbolBL.style.backgroundColor = colorBL;
            
            symbolTR.style.color = getContrastColor(colorTR);
            symbolBL.style.color = getContrastColor(colorBL);
        }

        function showCompliment() {
            if (isAnimating) return;
            isAnimating = true;

            mainText.classList.add('fade-out');
            subText.classList.remove('visible');

            setTimeout(() => {
                const comp = compliments[Math.floor(Math.random() * compliments.length)];
                mainText.innerText = comp;
                subText.innerText = "";
                
                mainText.classList.remove('fade-out');
                updateCardStyle();
                
                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: { y: 0.8 },
                    colors: ['#FF6B6B', '#4ECDC4', '#FFD166']
                });
                isAnimating = false;
            }, 300);
        }

        function showJoke() {
            if (isAnimating) return;
            isAnimating = true;

            mainText.classList.add('fade-out');
            subText.classList.remove('visible');

            setTimeout(() => {
                const joke = jokes[Math.floor(Math.random() * jokes.length)];
                mainText.innerText = joke.q;
                subText.innerText = joke.a;
                
                mainText.classList.remove('fade-out');
                updateCardStyle();

                // Punchline delay
                setTimeout(() => {
                    subText.classList.add('visible');
                    isAnimating = false;
                }, 1000);

            }, 300);
        }

        btnComp.addEventListener('click', showCompliment);
        btnJoke.addEventListener('click', showJoke);

        // Initial state
        window.addEventListener('load', () => {
            updateCardStyle();
        });

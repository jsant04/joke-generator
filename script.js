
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
            "Your laugh should be used as a ringtone.",
            "You’re the sunshine in a world of cloudy days.",
            "You’re more refreshing than a cold lemonade in July.",
            "If everyone was like you, the world wouldn't need a delete button.",
            "You’re the real deal.",
            "You’re the person who makes the group chat actually fun.",
            "You’re better than a long weekend.",
            "You’re the 'skip ad' button of life.",
            "You are literally the best thing since sliced bread.",
            "Your outfit today is 10/10.",
            "You’re like a really good song that never gets old.",
            "You have the 'it' factor, whatever it is.",
            "I bet you win at every board game.",
            "You’re a ray of light.",
            "You’re the spark this world needs.",
            "You’re a 24-karat human being.",
            "You’re more precious than a flawless diamond.",
            "You’re the definition of 'effortlessly cool.'",
            "You have the best 'serious face' and the best 'happy face.'",
            "You’re a breath of fresh air.",
            "You’re the 'legend' people speak of.",
            "You’re more reliable than a Swiss watch.",
            "You’re the cherry on top.",
            "You make ordinary moments feel extraordinary.",
            "You’re a wizard of positivity.",
            "Your heart must be huge.",
            "You’re the total package.",
            "You’re a dream come true.",
            "You’re the light at the end of the tunnel.",
            "You’re the secret ingredient.",
            "You’re a master of your craft.",
            "You’re a beacon of hope.",
            "You’re a true original.",
            "You’re the masterpiece.",
            "You’re the highlight of my day.",
            "You’re a gift to everyone you meet.",
            "You’re the real MVP.",
            "You’re a rockstar.",
            "You’re a champion of the people.",
            "You’re the person everyone wants to be when they grow up.",
            "You’re the trendsetter.",
            "You’re a genius in your own way.",
            "You’re a fountain of wisdom.",
            "You’re the calm in the storm.",
            "You’re a force of nature.",
            "You’re a beacon of kindness.",
            "You’re a soul of gold.",
            "You’re a light in the dark.",
            "You’re a joy to be around.",
            "You’re a treasure.",
            "You’re a star in the making.",
            "You are, quite simply, amazing."
        ];

        const emojis = ["🌈", "🍭", "🦄", "🍕", "🎸", "🚀", "💎", "🧁", "🦁", "🎨"];
        
        const display = document.getElementById('compliment-text');
        const btn = document.getElementById('new-compliment-btn');
        const emojiHeader = document.getElementById('header-emoji');
        let lastIndex = -1;

        function updateCompliment() {
            // Fade out
            display.classList.add('fade-out');
            
            setTimeout(() => {
                let index;
                do {
                    index = Math.floor(Math.random() * compliments.length);
                } while (index === lastIndex);
                
                lastIndex = index;
                display.innerText = compliments[index];
                
                // Update Emoji
                const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
                emojiHeader.innerText = randomEmoji;

                // Fade in
                display.classList.remove('fade-out');
                display.classList.add('fade-in');

                // Celebrate!
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#FF6B6B', '#FFD166', '#4ECDC4']
                });
            }, 300);
        }

        btn.addEventListener('click', updateCompliment);

        // First load
        window.addEventListener('load', () => {
            updateCompliment();
        });

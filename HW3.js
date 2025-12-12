const animals = [
    { name: 'bird', key: 'b', color: 'blue' },
    { name: 'Cat', key: 'c', color: 'orange' },
    { name: 'Cow', key: 'v', color: 'black' },
    { name: 'Dog', key: 'd', color: 'green' },
    { name: 'donkey', key: 'f', color: 'gray' },
    { name: 'horse', key: 'h', color: 'brown' },
    { name: 'lion', key: 'l', color: 'yellow' },
    { name: 'Monkey', key: 'm', color: '#FFFDD0' },
    { name: 'Rooster', key: 'r', color: 'red' },
    { name: 'Wolf', key: 'w', color: 'purple' }
];

// Global variable to ensure only one sound plays at a time
let currentAudio = null;

window.onload = function() {
    const bgMusic = document.getElementById("bgMusic");
    bgMusic.volume = 0.3;

    // Attempt to play immediately on page load
    // Since modern browsers block autoplay, I added a fallback: 
    // clicking anywhere on the page will trigger the sound, bypassing the block.
    bgMusic.play().then(() => {
        // If playback succeeds, start the stop timer
        stopMusicAfterDelay(bgMusic);
    }).catch(error => {
        // If blocked (browser policy), wait for the first user interaction
        console.log("Autoplay blocked. Waiting for user interaction...");
        document.addEventListener('click', playOnFirstInteraction, { once: true });
        document.addEventListener('keydown', playOnFirstInteraction, { once: true });
    });

    createJungle();
};

// play music on the first interaction if autoplay was blocked
function playOnFirstInteraction() {
    const bgMusic = document.getElementById("bgMusic");
    bgMusic.play().then(() => {
        stopMusicAfterDelay(bgMusic);
    }).catch(e => console.log("Still blocked"));
}

//stop music after 5 seconds
function stopMusicAfterDelay(audioElement) {
    setTimeout(() => {
        audioElement.pause();
        audioElement.currentTime = 0; // Reset to start
    }, 5000); // 5 seconds
}

function createJungle() {
    const container = document.getElementById("jungle-container");

    for (const animal of animals) {
        
       /* New Element Implementation: document.createElement() & appendChild()
        Instead of using 'innerHTML' to insert text, I used 'createElement' to create 
        HTML objects programmatically. This method is more secure and efficient.
        It allows me to attach Event Listeners directly to the new elements (the animal cards)
        before adding them to the page using 'appendChild'.
        */
        const card = document.createElement("div");
        card.className = "animal-card";
        
        card.addEventListener("click", function() {
            playSound(animal.name);
        });

        const img = document.createElement("img");
        img.src = "images/" + animal.name + ".png"; 
        img.className = "animal-img";
        img.style.borderColor = animal.color; 

        const hint = document.createElement("div");
        hint.className = "key-hint";
        hint.innerText = animal.key.toUpperCase();
        hint.style.color = animal.color; 

        card.appendChild(img);
        card.appendChild(hint);
        container.appendChild(card);
    }
}

function playSound(animalName) {
    // Stop the currently playing sound
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    // Create the new audio object
    const sound = new Audio("sounds/" + animalName + ".WAV");
    
    // Save to variable to allow stopping it later
    currentAudio = sound;
    
    sound.play();
}

document.addEventListener("keydown", function(event) {
    const pressedKey = event.key.toLowerCase(); 

    for (const animal of animals) {
        if (animal.key === pressedKey) {
            playSound(animal.name);
            
            // visual effect on keyboard press
            const allImages = document.querySelectorAll('.animal-img');
            for(let img of allImages) {
                if(img.src.includes(animal.name)) {
                   img.style.transform = "scale(0.9)";
                   setTimeout(() => img.style.transform = "scale(1)", 200);
                }
            }
        }
    }
});
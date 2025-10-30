function revealSurprise() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const galleryScreen = document.getElementById('gallery-screen');
    const messageScreen = document.getElementById('message-screen');
    const photos = document.querySelectorAll('.photo');
    const message = document.getElementById('birthday-message');
    
    // HULING DEBUGGING CODE PARA SA MUSIC
    const myMusic = document.getElementById('myMusic');

    // Subukan i-play ang music at magbigay ng feedback sa Console.
    myMusic.play().then(() => {
        console.log("SUCCESS: Music started playing.");
    }).catch(error => {
        console.error("FATAL ERROR: Music failed to play.", error);
        alert("Hindi tumutugtog ang musika! Pakitiyak na tama ang file name at format (wav/mp3) ng music file mo at nasa parehong folder ng HTML.");
    });
    // --- END OF DEBUGGING CODE ---

    // 1. Fade out Welcome Screen
    welcomeScreen.style.opacity = '0';
    
    setTimeout(() => {
        welcomeScreen.classList.remove('active');
        galleryScreen.classList.add('active');
        galleryScreen.style.opacity = '1';

        // 2. Fade in each photo one by one (Shuffle Effect)
        photos.forEach((photo, index) => {
            setTimeout(() => {
                photo.classList.add('revealed'); 
            }, 300 * (index + 1)); 
        });

        // 3. Fade in the Happy Birthday Message
        const totalPhotoDelay = 300 * photos.length;
        const messageDisplayDelay = totalPhotoDelay + 800; 

        setTimeout(() => {
            message.style.opacity = '1';
        }, messageDisplayDelay); 

        // 4. Switch to the Final Message Screen (w/ Flowers)
        const finalScreenDelay = messageDisplayDelay + 3000;
        
        setTimeout(() => {
            galleryScreen.style.opacity = '0';
            setTimeout(() => {
                galleryScreen.classList.remove('active');
                messageScreen.classList.add('active');
                messageScreen.style.opacity = '1';
            }, 1000);
        }, finalScreenDelay); 

    }, 1000); 
}
// ===================================
// NEW: Letter-by-Letter Typing Function (CORRECTED)
// ===================================
function typeMessage(element) {
    const fullText = element.innerHTML.trim();
    element.innerHTML = ''; // Clear content
    element.style.visibility = 'visible';
    let i = 0;
    
    // Gagamitin ang mga tags na ito para sa tamang rendering
    const textWithTags = fullText
        .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') // Ginawang <b> tag ang **text**
        .replace(/<br><br>/g, '#BR#'); // Pinalitan ang line breaks ng placeholder
    
    const plainText = textWithTags.replace(/<br>/g, '#BR#'); // Replace single <br> too

    function typing() {
        if (i < plainText.length) {
            let char = plainText.charAt(i);
            
            if (char === '<') {
                // Check for <b> or <br> tags
                if (plainText.substring(i, i + 3) === '<b>') {
                    element.innerHTML += '<b>';
                    i += 3; // Skip <b>
                } else if (plainText.substring(i, i + 4) === '</b>') {
                    element.innerHTML += '</b>';
                    i += 4; // Skip </b>
                } else if (plainText.substring(i, i + 4) === '<br>') {
                    element.innerHTML += '<br>';
                    i += 4; // Skip <br>
                } else {
                    element.innerHTML += char;
                    i++;
                }
            } else if (char === '#') {
                // Check for #BR# placeholder
                 if (plainText.substring(i, i + 4) === '#BR#') {
                    element.innerHTML += '<br>';
                    i += 4; // Skip #BR#
                } else {
                    element.innerHTML += char;
                    i++;
                }
            } else {
                element.innerHTML += char;
                i++;
            }
            
            // Adjust speed: 50ms per character
            setTimeout(typing, 50); 
        }
    }
    typing();
}

// Event listener
document.getElementById('open-button').addEventListener('click', revealSurprise);

// Initial setup
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('welcome-screen').classList.add('active');
});
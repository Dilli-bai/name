function yes() {
    var song = document.getElementById("song");

    // Play the song
    var playPromise = song.play();

    // Some browsers return a Promise for play()
    if (playPromise !== undefined) {
        playPromise.then(function() {
            // Open the new page after a short delay
            setTimeout(function() {
                window.open("one.html", "_blank");
            }, 200); // 200ms delay ensures the audio starts
        }).catch(function(error) {
            // If browser blocks audio, still open the page
            window.open("one.html", "_blank");
        });
    }
}

function no() {
    var song = document.getElementById("song");

    var playPromise = song.play();

    if (playPromise !== undefined) {
        playPromise.then(function() {
            setTimeout(function() {
                window.open("two.html", "_blank");
            }, 200);
        }).catch(function(error) {
            window.open("two.html", "_blank");
        });
    }
}


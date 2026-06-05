//Step 1: Array Declaration
//Create arrays for songs, artists, genres, and favorites in script.js.

let songs = ["My Heart will Go On", "Reunited","Waiting Out for a Hero", "Listen to Your Heart", "True Color"]
let artists =["Celine Dion", "Peaches and Herbs", "Bonnie Tyler", "Roxette", "Cyndi Lauper"]
let genres = ["Ballad", "R&B", "Rocks", "Jazz", "Disco"]
let favorites = ["My Heart Will Go On", "Reunited", "Waiting Out for a Hero", "True Color"];


//Step 2: Array Access
//Complete the displaySelectedSongs() function to access first, middle, and last songs.
function displaySelectedSongs(a,b,c){
    return a + ", " + b + ", " + c + " are selected."
}
let result = displaySelectedSongs(songs[0],songs[2],songs[4])
console.log(result)


//Step 3: Array Properties
//Complete the showMusicStats() function using the .length property.

function showMusicStats() {
    return "There are " + songs.length + " songs and " + artists.length + " artists available";
} 
let stats = showMusicStats();
console.log(stats);


//Step 4: Adding Items
//Complete functions to add songs using push() and unshift() methods.

songs.push("Staying Alive");
songs.unshift("Sweet Dreams");
let i = songs.length - 1 ;
console.log(songs[0], "and", songs[i], "are added");


//Step 5: Removing Items
//Complete functions to remove songs using pop() and shift() methods.

let lastSong = songs.pop();
let firstSong = songs.shift();
console.log(lastSong, "and", firstSong, "are removed");


//Step 6: Array Iteration
//Complete displayAllSongsForEach() and createFormattedSongList() using forEach() and map().

function displayAllSongsForEach(index,element) {
    console.log(index,element);
}
songs.forEach(displayAllSongsForEach) ;

function createFormattedSongList(element) {
    return element;
}
let list = songs.map(createFormattedSongList);
console.log(list);

//Step 7: Array Searching
//Complete search functions using indexOf() and includes() methods.

let search = "My Heart will Go On"
let index = songs.indexOf(search);
console.log("The index number of", search, "is", index);

searchResult = songs.includes(search);
if (searchResult) {
    console.log(search, "is in the database.");
} else {
    console.log("song is not found.")
}
//Step 8: Array Destructuring
//Complete functions that use array destructuring syntax.

let [firsSong, secondSong, thirdSong, fourthSong, fifthSong] = songs;
console.log("The 1st song of the playlist is", firsSong);


//Tips
//Follow the TODO comments in order
//Use the MDN documentation links provided in the code
//Test each function using the buttons in the web page
//Check the console for any JavaScript errors
//The page will show helpful error messages if steps are incomplete

//Files
//index.html - The web interface (do not modify)
//script.js - Your code goes here (complete the TODOs)
//README.md - This file
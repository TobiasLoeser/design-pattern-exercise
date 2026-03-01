import { Playlist } from "./playlist";
import { Song } from "./song";

const myPlaylist = new Playlist();
myPlaylist.addSong(new Song("Stayin' Alive", "Bee Gees"));
myPlaylist.addSong(new Song("September", "Earth, Wind & Fire"));

const iterator = myPlaylist.createIterator();

console.log("Spiele Playlist ab:");
while (!iterator.isDone()) {
    const song = iterator.next();
    if (song) {
        console.log(`🎶 Jetzt läuft: ${song.title} von ${song.artist}`);
    }
}
import { Directory } from "./directory";
import { File } from "./file";

const root = new Directory("Root");
root.add(new File("config.json", 1));

const music = new Directory("Musik");
music.add(new File("song.mp3", 5000));

root.add(music);
root.displayInfo("");
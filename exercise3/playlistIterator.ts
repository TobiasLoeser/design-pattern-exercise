import { Song } from "./song";

export class PlaylistIterator implements IIterator<Song> {
    private position: number = 0;

    constructor(private songs: Song[]) {}

    public next(): Song | null {
        if (!this.isDone()) {
            return this.songs[this.position++];
        }
        return null;
    }

    public isDone(): boolean {
        return this.position >= this.songs.length;
    }
}
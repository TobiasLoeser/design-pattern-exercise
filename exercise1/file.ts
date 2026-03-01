export class File implements FileSystemItem {
    constructor(public name: string, public size: number) {}

    displayInfo(indentation: string): void {
        console.log(`${indentation}📄 Datei: ${this.name} (${this.size}kb)`);
    }
}
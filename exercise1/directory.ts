export class Directory implements FileSystemItem {
private children: FileSystemItem[] = [];

    constructor(public name: string) {}

    add(item: FileSystemItem) {
        this.children.push(item);
    }

    displayInfo(indentation: string): void {
        console.log(`${indentation}📁 Ordner: ${this.name}`);
        // Rekursiver Aufruf: Der Ordner delegiert das Zeichnen an seine Kinder
        for (const child of this.children) {
            child.displayInfo(indentation + "  ");
        }
    }
}

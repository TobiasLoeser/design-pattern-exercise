interface IIterator<T> {
    next(): T | null;
    isDone(): boolean;
}
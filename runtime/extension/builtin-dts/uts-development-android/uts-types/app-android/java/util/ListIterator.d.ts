import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface ListIterator<E> extends Iterator {
    hasNext(): boolean;
    next(): Object;
    nextIndex(): number;
    previousIndex(): number;
    remove(): void;
    hasPrevious(): boolean;
    add(param0: Object): void;
    previous(): Object;
    set(param0: Object): void;
}

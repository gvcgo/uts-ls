import Consumer from '../../java/util/function/Consumer';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Iterator<E> {
    hasNext(): boolean;
    next(): Object;
    remove(): void;
    forEachRemaining(param0: Consumer<any>): void;
}

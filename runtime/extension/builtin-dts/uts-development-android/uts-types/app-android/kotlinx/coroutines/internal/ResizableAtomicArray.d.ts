import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AtomicReferenceArray from '../../../java/util/concurrent/atomic/AtomicReferenceArray';
export default class ResizableAtomicArray<T> {
    public static class: Class<ResizableAtomicArray<any>>;
    public constructor(param0: number);
    public currentLength(): number;
    public setSynchronized(param0: number, param1: Object | undefined): void;
    public get(param0: number): Object | undefined;
}

import AtomicReferenceFieldUpdater from '../../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import OpDescriptor from '../../../kotlinx/coroutines/internal/OpDescriptor';
export default class AtomicOp<T> extends OpDescriptor {
    public static class: Class<AtomicOp<any>>;
    public constructor();
    public prepare(param0: Object): Object | undefined;
    public decide(param0: Object | undefined): Object | undefined;
    public getOpSequence(): number;
    public getAtomicOp(): AtomicOp<any>;
    public getConsensus(): Object | undefined;
    public perform(param0: Object | undefined): Object | undefined;
    public isDecided(): boolean;
    public complete(param0: Object, param1: Object | undefined): void;
}

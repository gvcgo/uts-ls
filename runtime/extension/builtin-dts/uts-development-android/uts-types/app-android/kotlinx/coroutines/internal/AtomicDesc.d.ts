import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AtomicOp from '../../../kotlinx/coroutines/internal/AtomicOp';
export default class AtomicDesc {
    public static class: Class<AtomicDesc>;
    public atomicOp: AtomicOp<any>;
    public constructor();
    public setAtomicOp(param0: AtomicOp<any>): void;
    public prepare(param0: AtomicOp<any>): Object | undefined;
    public getAtomicOp(): AtomicOp<any>;
    public complete(param0: AtomicOp<any>, param1: Object | undefined): void;
}

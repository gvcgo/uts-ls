import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AtomicOp from '../../../kotlinx/coroutines/internal/AtomicOp';
export default class OpDescriptor {
    public static class: Class<OpDescriptor>;
    public constructor();
    public toString(): string;
    public getAtomicOp(): AtomicOp<any> | undefined;
    public isEarlierThan(param0: OpDescriptor): boolean;
    public perform(param0: Object | undefined): Object | undefined;
}

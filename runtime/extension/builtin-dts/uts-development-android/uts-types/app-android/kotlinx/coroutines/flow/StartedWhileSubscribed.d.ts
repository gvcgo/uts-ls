import Flow from '../../../kotlinx/coroutines/flow/Flow';
import SharingStarted from '../../../kotlinx/coroutines/flow/SharingStarted';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default class StartedWhileSubscribed implements SharingStarted {
    public static class: Class<StartedWhileSubscribed>;
    public constructor(param0: number, param1: number);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public command(param0: StateFlow<any>): Flow<any>;
    public hashCode(): number;
}

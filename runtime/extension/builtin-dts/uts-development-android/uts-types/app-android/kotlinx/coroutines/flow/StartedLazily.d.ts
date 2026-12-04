import Flow from '../../../kotlinx/coroutines/flow/Flow';
import SharingStarted from '../../../kotlinx/coroutines/flow/SharingStarted';
import Class from '../../../java/lang/Class';
import StateFlow from '../../../kotlinx/coroutines/flow/StateFlow';
export default class StartedLazily implements SharingStarted {
    public static class: Class<StartedLazily>;
    public constructor();
    public toString(): string;
    public command(param0: StateFlow<any>): Flow<any>;
}

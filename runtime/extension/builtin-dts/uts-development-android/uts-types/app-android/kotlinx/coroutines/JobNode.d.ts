import NodeList from '../../kotlinx/coroutines/NodeList';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import JobSupport from '../../kotlinx/coroutines/JobSupport';
import Incomplete from '../../kotlinx/coroutines/Incomplete';
import Class from '../../java/lang/Class';
import CompletionHandlerBase from '../../kotlinx/coroutines/CompletionHandlerBase';
export default class JobNode extends CompletionHandlerBase implements DisposableHandle, Incomplete {
    public static class: Class<JobNode>;
    public job: JobSupport;
    public constructor();
    public isActive(): boolean;
    public toString(): string;
    public getJob(): JobSupport;
    public dispose(): void;
    public getList(): NodeList | undefined;
    public setJob(param0: JobSupport): void;
}

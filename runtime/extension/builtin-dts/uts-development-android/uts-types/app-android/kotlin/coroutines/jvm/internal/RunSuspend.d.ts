import Result from '../../../../kotlin/Result';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class RunSuspend implements Continuation {
    public static class: Class<RunSuspend>;
    public constructor();
    public setResult(param0: Result<any> | undefined): void;
    public await(): void;
    public getContext(): CoroutineContext;
    public getResult-xLWZpok(): Result<any> | undefined;
    public resumeWith(param0: Object): void;
}

import Void from '../../../java/lang/Void';
import ForkJoinTask from '../../../java/util/concurrent/ForkJoinTask';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class RecursiveAction extends ForkJoinTask {
    public static class: Class<RecursiveAction>;
    public constructor();
    protected compute(): void;
    protected setRawResult(param0: Void): void;
    protected exec(): boolean;
    public getRawResult(): Object;
    public getRawResult(): Void;
    protected setRawResult(param0: Object): void;
}

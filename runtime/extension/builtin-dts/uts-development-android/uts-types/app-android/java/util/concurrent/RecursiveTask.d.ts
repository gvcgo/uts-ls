import ForkJoinTask from '../../../java/util/concurrent/ForkJoinTask';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class RecursiveTask<V> extends ForkJoinTask {
    public static class: Class<RecursiveTask<any>>;
    public constructor();
    protected compute(): Object;
    public getRawResult(): Object;
    protected exec(): boolean;
    protected setRawResult(param0: Object): void;
}

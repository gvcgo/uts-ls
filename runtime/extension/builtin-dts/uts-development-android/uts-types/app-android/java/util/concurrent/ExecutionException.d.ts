import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class ExecutionException extends Exception {
    public static class: Class<ExecutionException>;
    protected constructor();
    protected constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}

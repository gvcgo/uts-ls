import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default class OperationApplicationException extends Exception {
    public static class: Class<OperationApplicationException>;
    public constructor(param0: number);
    public constructor();
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
    public getNumSuccessfulYieldPoints(): number;
}

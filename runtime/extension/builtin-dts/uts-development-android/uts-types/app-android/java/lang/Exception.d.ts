import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
export default class Exception extends Throwable {
    public static class: Class<Exception>;
    protected constructor(param0: string, param1: Throwable, param2: boolean, param3: boolean);
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}

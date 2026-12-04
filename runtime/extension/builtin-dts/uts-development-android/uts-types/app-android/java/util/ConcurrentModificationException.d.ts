import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class ConcurrentModificationException extends RuntimeException {
    public static class: Class<ConcurrentModificationException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}

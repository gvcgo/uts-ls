import Thread from '../../../../java/lang/Thread';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class LockSupport {
    public static class: Class<LockSupport>;
    public static parkNanos(param0: Object, param1: number): void;
    public static parkUntil(param0: number): void;
    public static park(): void;
    public static getBlocker(param0: Thread): Object;
    public static unpark(param0: Thread): void;
    public static parkUntil(param0: Object, param1: number): void;
    public static parkNanos(param0: number): void;
    public static park(param0: Object): void;
}

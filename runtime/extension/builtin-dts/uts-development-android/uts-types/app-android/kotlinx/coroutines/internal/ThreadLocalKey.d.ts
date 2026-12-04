import ThreadLocal from '../../../java/lang/ThreadLocal';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Key from '../../../kotlin/coroutines/CoroutineContext/Key';
export default class ThreadLocalKey implements Key {
    public static class: Class<ThreadLocalKey>;
    public constructor(param0: ThreadLocal<any>);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public copy(param0: ThreadLocal<any>): ThreadLocalKey;
    public hashCode(): number;
}

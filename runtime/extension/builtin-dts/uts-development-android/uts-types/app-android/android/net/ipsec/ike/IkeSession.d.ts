import IkeSessionCallback from '../../../../android/net/ipsec/ike/IkeSessionCallback';
import Context from '../../../../android/content/Context';
import Executor from '../../../../java/util/concurrent/Executor';
import ChildSessionCallback from '../../../../android/net/ipsec/ike/ChildSessionCallback';
import ChildSessionParams from '../../../../android/net/ipsec/ike/ChildSessionParams';
import Class from '../../../../java/lang/Class';
import IkeSessionParams from '../../../../android/net/ipsec/ike/IkeSessionParams';
import AutoCloseable from '../../../../java/lang/AutoCloseable';
export default class IkeSession implements AutoCloseable {
    public static class: Class<IkeSession>;
    public constructor(param0: Context, param1: IkeSessionParams, param2: ChildSessionParams, param3: Executor, param4: IkeSessionCallback, param5: ChildSessionCallback);
    public openChildSession(param0: ChildSessionParams, param1: ChildSessionCallback): void;
    public finalize(): void;
    public closeChildSession(param0: ChildSessionCallback): void;
    public kill(): void;
    public close(): void;
}

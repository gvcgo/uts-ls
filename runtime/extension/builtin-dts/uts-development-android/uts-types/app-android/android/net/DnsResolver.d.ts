import Executor from '../../java/util/concurrent/Executor';
import CancellationSignal from '../../android/os/CancellationSignal';
import Network from '../../android/net/Network';
import Callback from '../../android/net/DnsResolver/Callback';
import DnsException from '../../android/net/DnsResolver/DnsException';
import Class from '../../java/lang/Class';
export default class DnsResolver {
    public static class: Class<DnsResolver>;
    public static FLAG_NO_RETRY: number;
    public static FLAG_NO_CACHE_LOOKUP: number;
    public static FLAG_NO_CACHE_STORE: number;
    public static ERROR_SYSTEM: number;
    public static TYPE_A: number;
    public static CLASS_IN: number;
    public static TYPE_AAAA: number;
    public static FLAG_EMPTY: number;
    public static ERROR_PARSE: number;
    static DnsException: typeof DnsException;
    static Callback: typeof Callback;
    public rawQuery(param0: Network, param1: string, param2: number, param3: number, param4: number, param5: Executor, param6: CancellationSignal, param7: Callback<any>): void;
    public query(param0: Network, param1: string, param2: number, param3: number, param4: Executor, param5: CancellationSignal, param6: Callback<any>): void;
    public rawQuery(param0: Network, param1: number[], param2: number, param3: Executor, param4: CancellationSignal, param5: Callback<any>): void;
    public query(param0: Network, param1: string, param2: number, param3: Executor, param4: CancellationSignal, param5: Callback<any>): void;
    public static getInstance(): DnsResolver;
}

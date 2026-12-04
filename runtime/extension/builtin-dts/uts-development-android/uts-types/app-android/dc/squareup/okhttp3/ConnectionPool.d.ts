import StreamAllocation from '../../../dc/squareup/okhttp3/internal/connection/StreamAllocation';
import Socket from '../../../java/net/Socket';
import Executor from '../../../java/util/concurrent/Executor';
import RealConnection from '../../../dc/squareup/okhttp3/internal/connection/RealConnection';
import RouteDatabase from '../../../dc/squareup/okhttp3/internal/connection/RouteDatabase';
import Address from '../../../dc/squareup/okhttp3/Address';
import Deque from '../../../java/util/Deque';
import Runnable from '../../../java/lang/Runnable';
import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Route from '../../../dc/squareup/okhttp3/Route';
import Class from '../../../java/lang/Class';
export default class ConnectionPool {
    public static class: Class<ConnectionPool>;
    public cleanupRunning: boolean;
    public routeDatabase: RouteDatabase;
    public static $assertionsDisabled: boolean;
    public constructor(param0: number, param1: number, param2: TimeUnit);
    public constructor();
    public connectionCount(): number;
    public evictAll(): void;
    public idleConnectionCount(): number;
    public get(param0: Address, param1: StreamAllocation, param2: Route): RealConnection;
    public connectionBecameIdle(param0: RealConnection): boolean;
    public cleanup(param0: number): number;
    public put(param0: RealConnection): void;
    public deduplicate(param0: Address, param1: StreamAllocation): Socket;
}

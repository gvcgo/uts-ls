import Class from '../../../java/lang/Class';
import Bucket from '../../../android/app/usage/NetworkStats/Bucket';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class NetworkStats implements AutoCloseable {
    public static class: Class<NetworkStats>;
    static Bucket: typeof Bucket;
    public constructor();
    protected finalize(): void;
    public getNextBucket(param0: Bucket): boolean;
    public hasNextBucket(): boolean;
    public close(): void;
}

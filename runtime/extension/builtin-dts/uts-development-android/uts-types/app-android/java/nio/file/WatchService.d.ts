import WatchKey from '../../../java/nio/file/WatchKey';
import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default interface WatchService extends Closeable {
    poll(param0: number, param1: TimeUnit): WatchKey;
    close(): void;
    take(): WatchKey;
    poll(): WatchKey;
}

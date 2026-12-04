import List from '../../../java/util/List';
import Watchable from '../../../java/nio/file/Watchable';
import Class from '../../../java/lang/Class';
export default interface WatchKey {
    isValid(): boolean;
    watchable(): Watchable;
    reset(): boolean;
    cancel(): void;
    pollEvents(): List<any>;
}

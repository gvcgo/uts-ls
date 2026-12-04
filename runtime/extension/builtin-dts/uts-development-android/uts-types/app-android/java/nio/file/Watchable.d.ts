import WatchKey from '../../../java/nio/file/WatchKey';
import WatchService from '../../../java/nio/file/WatchService';
import Kind from '../../../java/nio/file/WatchEvent/Kind';
import Class from '../../../java/lang/Class';
import Modifier from '../../../java/nio/file/WatchEvent/Modifier';
export default interface Watchable {
    register(param0: WatchService, param1: Kind<any>[], param2: Modifier[]): WatchKey;
    register(param0: WatchService, param1: Kind<any>[]): WatchKey;
}

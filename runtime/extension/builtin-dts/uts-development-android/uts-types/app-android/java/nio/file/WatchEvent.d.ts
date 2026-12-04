import Kind from '../../../java/nio/file/WatchEvent/Kind';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Modifier from '../../../java/nio/file/WatchEvent/Modifier';
export default interface WatchEvent<T> {
    static Kind: typeof Kind;
    static Modifier: typeof Modifier;
    count(): number;
    kind(): Kind<any>;
    context(): Object;
}

import Throwable from '../../../java/lang/Throwable';
import PlatformImplementations from '../../../kotlin/internal/PlatformImplementations';
import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class JDK7PlatformImplementations extends PlatformImplementations {
    public static class: Class<JDK7PlatformImplementations>;
    public constructor();
    public getSuppressed(param0: Throwable): List<any>;
    public addSuppressed(param0: Throwable, param1: Throwable): void;
}

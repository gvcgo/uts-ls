import URL from '../../../../java/net/URL';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
import ClassLoader from '../../../../java/lang/ClassLoader';
export default class ServiceLoader {
    public static class: Class<ServiceLoader>;
    public constructor();
    public static load<T>(param0: Class<any>, param1: ClassLoader): Set<any>;
    public static load(param0: URL, param1: Set<any>): void;
}

import Iterator from '../../java/util/Iterator';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import Iterable from '../../java/lang/Iterable';
export default class ServiceLoader<S> implements Iterable {
    public static class: Class<ServiceLoader<any>>;
    public toString(): string;
    public reload(): void;
    public iterator(): Iterator<any>;
    public static loadInstalled<S>(param0: Class<any>): ServiceLoader<any>;
    public static load<S>(param0: Class<any>, param1: ClassLoader): ServiceLoader<any>;
    public static load<S>(param0: Class<any>): ServiceLoader<any>;
}

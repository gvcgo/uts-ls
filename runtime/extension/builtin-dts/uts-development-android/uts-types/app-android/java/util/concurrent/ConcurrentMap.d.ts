import BiFunction from '../../../java/util/function/BiFunction';
import Map from '../../../java/util/Map';
import BiConsumer from '../../../java/util/function/BiConsumer';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function from '../../../java/util/function/Function';
export default interface ConcurrentMap<K, V> extends Map {
    computeIfPresent(param0: Object, param1: BiFunction<any, any, any>): Object;
    replace(param0: Object, param1: Object): Object;
    forEach(param0: BiConsumer<any, any>): void;
    replaceAll(param0: BiFunction<any, any, any>): void;
    replace(param0: Object, param1: Object, param2: Object): boolean;
    getOrDefault(param0: Object, param1: Object): Object;
    putIfAbsent(param0: Object, param1: Object): Object;
    remove(param0: Object, param1: Object): boolean;
    computeIfAbsent(param0: Object, param1: Function<any, any>): Object;
    merge(param0: Object, param1: Object, param2: BiFunction<any, any, any>): Object;
    compute(param0: Object, param1: BiFunction<any, any, any>): Object;
}

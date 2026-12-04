import List from '../../../../../java/util/List';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
export default interface Mapper<K, V> {
    map(param0: string, param1: List<any>): Map<any, any>;
}

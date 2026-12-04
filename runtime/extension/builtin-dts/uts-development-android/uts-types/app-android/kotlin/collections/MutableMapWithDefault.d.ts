import KMutableMap from '../../kotlin/jvm/internal/markers/KMutableMap';
import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import MapWithDefault from '../../kotlin/collections/MapWithDefault';
export default interface MutableMapWithDefault<K, V> extends Map, MapWithDefault, KMutableMap {
    getMap(): Map<any, any>;
}

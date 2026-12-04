import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
export default interface MapWithDefault<K, V> extends Map, KMappedMarker {
    getOrImplicitDefault(param0: Object): Object;
    getMap(): Map<any, any>;
}

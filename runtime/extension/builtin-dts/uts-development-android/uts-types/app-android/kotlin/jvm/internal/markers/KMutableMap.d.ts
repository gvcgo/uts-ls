import Class from '../../../../java/lang/Class';
import KMappedMarker from '../../../../kotlin/jvm/internal/markers/KMappedMarker';
import Entry from '../../../../kotlin/jvm/internal/markers/KMutableMap/Entry';
export default interface KMutableMap extends KMappedMarker {
    static Entry: typeof Entry;
}

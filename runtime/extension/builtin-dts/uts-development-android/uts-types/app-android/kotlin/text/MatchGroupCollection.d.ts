import Collection from '../../java/util/Collection';
import Class from '../../java/lang/Class';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import MatchGroup from '../../kotlin/text/MatchGroup';
export default interface MatchGroupCollection extends Collection, KMappedMarker {
    get(param0: number): MatchGroup | undefined;
}

import Key from '../../android/media/AudioMetadata/Key';
import AudioMetadataMap from '../../android/media/AudioMetadataMap';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface AudioMetadataReadMap {
    size(): number;
    containsKey<T>(param0: Key<any>): boolean;
    get<T>(param0: Key<any>): Object;
    dup(): AudioMetadataMap;
}

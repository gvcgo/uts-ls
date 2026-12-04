import Key from '../../android/media/AudioMetadata/Key';
import AudioMetadataReadMap from '../../android/media/AudioMetadataReadMap';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface AudioMetadataMap extends AudioMetadataReadMap {
    remove<T>(param0: Key<any>): Object;
    set<T>(param0: Key<any>, param1: Object): Object;
}

import TrackData from '../../../android/media/MediaParser/TrackData';
import SeekMap from '../../../android/media/MediaParser/SeekMap';
import Class from '../../../java/lang/Class';
import InputReader from '../../../android/media/MediaParser/InputReader';
import CryptoInfo from '../../../android/media/MediaCodec/CryptoInfo';
export default interface OutputConsumer {
    onTrackDataFound(param0: number, param1: TrackData): void;
    onSampleCompleted(param0: number, param1: number, param2: number, param3: number, param4: number, param5: CryptoInfo): void;
    onTrackCountFound(param0: number): void;
    onSampleDataFound(param0: number, param1: InputReader): void;
    onSeekMapFound(param0: SeekMap): void;
}

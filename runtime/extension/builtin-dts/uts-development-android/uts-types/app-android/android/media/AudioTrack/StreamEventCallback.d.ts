import Class from '../../../java/lang/Class';
import AudioTrack from '../../../android/media/AudioTrack';
export default class StreamEventCallback {
    public static class: Class<StreamEventCallback>;
    public constructor();
    public onTearDown(param0: AudioTrack): void;
    public onPresentationEnded(param0: AudioTrack): void;
    public onDataRequest(param0: AudioTrack, param1: number): void;
}

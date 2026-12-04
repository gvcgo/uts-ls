import MediaSync from '../../../android/media/MediaSync';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onAudioBufferConsumed(param0: MediaSync, param1: ByteBuffer, param2: number): void;
}

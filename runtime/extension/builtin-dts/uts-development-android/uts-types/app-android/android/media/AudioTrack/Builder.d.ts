import AudioAttributes from '../../../android/media/AudioAttributes';
import AudioFormat from '../../../android/media/AudioFormat';
import Class from '../../../java/lang/Class';
import AudioTrack from '../../../android/media/AudioTrack';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public build(): AudioTrack;
    public setBufferSizeInBytes(param0: number): Builder;
    public setSessionId(param0: number): Builder;
    public setAudioAttributes(param0: AudioAttributes): Builder;
    public setTransferMode(param0: number): Builder;
    public setAudioFormat(param0: AudioFormat): Builder;
    public setOffloadedPlayback(param0: boolean): Builder;
    public setPerformanceMode(param0: number): Builder;
    public setEncapsulationMode(param0: number): Builder;
}

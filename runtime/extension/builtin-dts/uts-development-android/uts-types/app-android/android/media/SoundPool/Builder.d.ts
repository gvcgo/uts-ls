import SoundPool from '../../../android/media/SoundPool';
import AudioAttributes from '../../../android/media/AudioAttributes';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setMaxStreams(param0: number): Builder;
    public setAudioAttributes(param0: AudioAttributes): Builder;
    public build(): SoundPool;
}

import AudioAttributes from '../../android/media/AudioAttributes';
import Class from '../../java/lang/Class';
export default class AudioFocusRequest {
    public static class: Class<AudioFocusRequest>;
    public getAudioAttributes(): AudioAttributes;
    public acceptsDelayedFocusGain(): boolean;
    public willPauseWhenDucked(): boolean;
    public getFocusGain(): number;
}

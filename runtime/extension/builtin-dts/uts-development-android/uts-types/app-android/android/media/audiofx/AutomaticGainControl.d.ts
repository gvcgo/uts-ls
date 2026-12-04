import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
export default class AutomaticGainControl extends AudioEffect {
    public static class: Class<AutomaticGainControl>;
    public static create(param0: number): AutomaticGainControl;
    public static isAvailable(): boolean;
}

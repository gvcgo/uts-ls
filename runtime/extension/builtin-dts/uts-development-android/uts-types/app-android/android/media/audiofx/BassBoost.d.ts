import Settings from '../../../android/media/audiofx/BassBoost/Settings';
import OnParameterChangeListener from '../../../android/media/audiofx/BassBoost/OnParameterChangeListener';
import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
export default class BassBoost extends AudioEffect {
    public static class: Class<BassBoost>;
    public static PARAM_STRENGTH: number;
    public static PARAM_STRENGTH_SUPPORTED: number;
    static Settings: typeof Settings;
    static OnParameterChangeListener: typeof OnParameterChangeListener;
    public constructor(param0: number, param1: number);
    public setParameterListener(param0: OnParameterChangeListener): void;
    public getProperties(): Settings;
    public setProperties(param0: Settings): void;
    public setStrength(param0: number): void;
    public getStrengthSupported(): boolean;
    public getRoundedStrength(): number;
}

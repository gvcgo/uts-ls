import OnParameterChangeListener from '../../../android/media/audiofx/Virtualizer/OnParameterChangeListener';
import Settings from '../../../android/media/audiofx/Virtualizer/Settings';
import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
export default class Virtualizer extends AudioEffect {
    public static class: Class<Virtualizer>;
    public static VIRTUALIZATION_MODE_OFF: number;
    public static PARAM_STRENGTH: number;
    public static VIRTUALIZATION_MODE_TRANSAURAL: number;
    public static VIRTUALIZATION_MODE_AUTO: number;
    public static VIRTUALIZATION_MODE_BINAURAL: number;
    public static PARAM_STRENGTH_SUPPORTED: number;
    static OnParameterChangeListener: typeof OnParameterChangeListener;
    static Settings: typeof Settings;
    public constructor(param0: number, param1: number);
    public getSpeakerAngles(param0: number, param1: number, param2: number[]): boolean;
    public getStrengthSupported(): boolean;
    public getRoundedStrength(): number;
    public getVirtualizationMode(): number;
    public forceVirtualizationMode(param0: number): boolean;
    public getProperties(): Settings;
    public setParameterListener(param0: OnParameterChangeListener): void;
    public canVirtualize(param0: number, param1: number): boolean;
    public setProperties(param0: Settings): void;
    public setStrength(param0: number): void;
}

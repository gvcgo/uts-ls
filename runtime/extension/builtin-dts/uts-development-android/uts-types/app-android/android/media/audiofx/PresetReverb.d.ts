import Settings from '../../../android/media/audiofx/PresetReverb/Settings';
import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import OnParameterChangeListener from '../../../android/media/audiofx/PresetReverb/OnParameterChangeListener';
import Class from '../../../java/lang/Class';
export default class PresetReverb extends AudioEffect {
    public static class: Class<PresetReverb>;
    public static PRESET_PLATE: number;
    public static PRESET_LARGEHALL: number;
    public static PRESET_MEDIUMROOM: number;
    public static PRESET_SMALLROOM: number;
    public static PRESET_MEDIUMHALL: number;
    public static PRESET_LARGEROOM: number;
    public static PRESET_NONE: number;
    public static PARAM_PRESET: number;
    static OnParameterChangeListener: typeof OnParameterChangeListener;
    static Settings: typeof Settings;
    public constructor(param0: number, param1: number);
    public getProperties(): Settings;
    public setProperties(param0: Settings): void;
    public getPreset(): number;
    public setParameterListener(param0: OnParameterChangeListener): void;
    public setPreset(param0: number): void;
}

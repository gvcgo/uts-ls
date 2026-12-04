import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ConfigurationInfo implements Parcelable {
    public static class: Class<ConfigurationInfo>;
    public reqGlEsVersion: number;
    public reqNavigation: number;
    public reqKeyboardType: number;
    public reqInputFeatures: number;
    public reqTouchScreen: number;
    public static INPUT_FEATURE_FIVE_WAY_NAV: number;
    public static CREATOR: Creator<any>;
    public static INPUT_FEATURE_HARD_KEYBOARD: number;
    public static GL_ES_VERSION_UNDEFINED: number;
    public constructor(param0: ConfigurationInfo);
    public constructor();
    public toString(): string;
    public describeContents(): number;
    public getGlEsVersion(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
}

import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FeatureInfo implements Parcelable {
    public static class: Class<FeatureInfo>;
    public name: string;
    public reqGlEsVersion: number;
    public flags: number;
    public version: number;
    public static CREATOR: Creator<any>;
    public static FLAG_REQUIRED: number;
    public static GL_ES_VERSION_UNDEFINED: number;
    public constructor();
    public constructor(param0: FeatureInfo);
    public toString(): string;
    public describeContents(): number;
    public getGlEsVersion(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
}

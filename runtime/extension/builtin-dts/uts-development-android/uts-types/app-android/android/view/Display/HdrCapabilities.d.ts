import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class HdrCapabilities implements Parcelable {
    public static class: Class<HdrCapabilities>;
    public static INVALID_LUMINANCE: number;
    public static CREATOR: Creator<any>;
    public static HDR_TYPE_HDR10_PLUS: number;
    public static HDR_TYPE_HDR10: number;
    public static HDR_TYPE_DOLBY_VISION: number;
    public static HDR_TYPE_HLG: number;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public getDesiredMaxAverageLuminance(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDesiredMinLuminance(): number;
    public getDesiredMaxLuminance(): number;
    public getSupportedHdrTypes(): number[];
    public hashCode(): number;
}

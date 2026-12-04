import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class RadioAccessSpecifier implements Parcelable {
    public static class: Class<RadioAccessSpecifier>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number[], param2: number[]);
    public getChannels(): number[];
    public getBands(): number[];
    public equals(param0: Object): boolean;
    public getRadioAccessNetwork(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}

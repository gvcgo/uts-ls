import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SizeF implements Parcelable {
    public static class: Class<SizeF>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number);
    public getWidth(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getHeight(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
    public static parseSizeF(param0: string): SizeF;
}

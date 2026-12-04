import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Signature implements Parcelable {
    public static class: Class<Signature>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number[]);
    public constructor(param0: string);
    public toChars(param0: string[], param1: number[]): string[];
    public equals(param0: Object): boolean;
    public toChars(): string[];
    public toCharsString(): string;
    public toByteArray(): number[];
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}

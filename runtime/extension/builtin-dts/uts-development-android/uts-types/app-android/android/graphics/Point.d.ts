import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class Point implements Parcelable {
    public static class: Class<Point>;
    public y: number;
    public x: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number);
    public constructor();
    public constructor(param0: Point);
    public toString(): string;
    public equals(param0: Object): boolean;
    public offset(param0: number, param1: number): void;
    public set(param0: number, param1: number): void;
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
    public negate(): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public equals(param0: number, param1: number): boolean;
    public hashCode(): number;
}

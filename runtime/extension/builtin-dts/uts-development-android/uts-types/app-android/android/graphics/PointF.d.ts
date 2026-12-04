import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Point from '../../android/graphics/Point';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class PointF implements Parcelable {
    public static class: Class<PointF>;
    public x: number;
    public y: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: PointF);
    public constructor(param0: number, param1: number);
    public constructor();
    public constructor(param0: Point);
    public toString(): string;
    public length(): number;
    public equals(param0: Object): boolean;
    public set(param0: number, param1: number): void;
    public set(param0: PointF): void;
    public describeContents(): number;
    public readFromParcel(param0: Parcel): void;
    public negate(): void;
    public offset(param0: number, param1: number): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public equals(param0: number, param1: number): boolean;
    public hashCode(): number;
    public static length(param0: number, param1: number): number;
}

import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Point from '../../android/graphics/Point';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class RoundedCorner implements Parcelable {
    public static class: Class<RoundedCorner>;
    public static CREATOR: Creator<any>;
    public static POSITION_TOP_RIGHT: number;
    public static POSITION_BOTTOM_LEFT: number;
    public static POSITION_BOTTOM_RIGHT: number;
    public static POSITION_TOP_LEFT: number;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getCenter(): Point;
    public describeContents(): number;
    public getRadius(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPosition(): number;
    public hashCode(): number;
}

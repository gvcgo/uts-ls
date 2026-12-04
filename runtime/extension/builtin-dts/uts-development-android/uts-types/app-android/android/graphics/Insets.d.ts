import Rect from '../../android/graphics/Rect';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class Insets implements Parcelable {
    public static class: Class<Insets>;
    public top: number;
    public bottom: number;
    public left: number;
    public right: number;
    public static CREATOR: Creator<any>;
    public static NONE: Insets;
    public toString(): string;
    public equals(param0: Object): boolean;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
    public static of(param0: Rect): Insets;
    public static min(param0: Insets, param1: Insets): Insets;
    public static add(param0: Insets, param1: Insets): Insets;
    public static max(param0: Insets, param1: Insets): Insets;
    public static of(param0: number, param1: number, param2: number, param3: number): Insets;
    public static subtract(param0: Insets, param1: Insets): Insets;
}

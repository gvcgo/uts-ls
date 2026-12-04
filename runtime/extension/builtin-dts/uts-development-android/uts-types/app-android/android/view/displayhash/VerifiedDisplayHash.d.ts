import Rect from '../../../android/graphics/Rect';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class VerifiedDisplayHash implements Parcelable {
    public static class: Class<VerifiedDisplayHash>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: Rect, param2: string, param3: number[]);
    public toString(): string;
    public getTimeMillis(): number;
    public getHashAlgorithm(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getBoundsInWindow(): Rect;
    public getImageHash(): number[];
    public describeContents(): number;
}

import IllegalStateException from '../../../java/lang/IllegalStateException';
import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class UnsafeStateException extends IllegalStateException implements Parcelable {
    public static class: Class<UnsafeStateException>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getReasons(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getMessage(): string;
    public describeContents(): number;
}

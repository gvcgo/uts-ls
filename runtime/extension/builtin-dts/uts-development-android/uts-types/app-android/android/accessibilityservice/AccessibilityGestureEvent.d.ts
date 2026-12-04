import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class AccessibilityGestureEvent implements Parcelable {
    public static class: Class<AccessibilityGestureEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getDisplayId(): number;
    public toString(): string;
    public getGestureId(): number;
    public getMotionEvents(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public static gestureIdToString(param0: number): string;
}

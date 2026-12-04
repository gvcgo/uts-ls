import VerifiedInputEvent from '../../android/view/VerifiedInputEvent';
import Parcelable from '../../android/os/Parcelable';
import Boolean from '../../java/lang/Boolean';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class VerifiedMotionEvent extends VerifiedInputEvent implements Parcelable {
    public static class: Class<VerifiedMotionEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public equals(param0: Object): boolean;
    public getRawX(): number;
    public getActionMasked(): number;
    public getDownTimeNanos(): number;
    public getMetaState(): number;
    public describeContents(): number;
    public getFlag(param0: number): Boolean;
    public getRawY(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getButtonState(): number;
    public hashCode(): number;
}

import VerifiedInputEvent from '../../android/view/VerifiedInputEvent';
import Parcelable from '../../android/os/Parcelable';
import Boolean from '../../java/lang/Boolean';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class VerifiedKeyEvent extends VerifiedInputEvent implements Parcelable {
    public static class: Class<VerifiedKeyEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public equals(param0: Object): boolean;
    public getAction(): number;
    public getScanCode(): number;
    public getDownTimeNanos(): number;
    public getMetaState(): number;
    public describeContents(): number;
    public getFlag(param0: number): Boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getRepeatCount(): number;
    public getKeyCode(): number;
    public hashCode(): number;
}

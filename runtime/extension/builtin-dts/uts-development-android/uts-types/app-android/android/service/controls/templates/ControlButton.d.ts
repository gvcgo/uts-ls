import Parcelable from '../../../../android/os/Parcelable';
import CharSequence from '../../../../java/lang/CharSequence';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class ControlButton implements Parcelable {
    public static class: Class<ControlButton>;
    public static CREATOR: Creator<any>;
    public constructor(param0: boolean, param1: CharSequence);
    public isChecked(): boolean;
    public getActionDescription(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}

import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SurroundingText implements Parcelable {
    public static class: Class<SurroundingText>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence, param1: number, param2: number, param3: number);
    public getText(): CharSequence;
    public getSelectionStart(): number;
    public getOffset(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSelectionEnd(): number;
    public describeContents(): number;
}

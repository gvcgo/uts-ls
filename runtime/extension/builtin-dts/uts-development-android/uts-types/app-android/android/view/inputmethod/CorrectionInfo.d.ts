import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class CorrectionInfo implements Parcelable {
    public static class: Class<CorrectionInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: CharSequence, param2: CharSequence);
    public getOldText(): CharSequence;
    public toString(): string;
    public getOffset(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getNewText(): CharSequence;
    public describeContents(): number;
}

import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class CompletionInfo implements Parcelable {
    public static class: Class<CompletionInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: number, param2: CharSequence);
    public constructor(param0: number, param1: number, param2: CharSequence, param3: CharSequence);
    public getText(): CharSequence;
    public toString(): string;
    public getId(): number;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPosition(): number;
    public describeContents(): number;
}

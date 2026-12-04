import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import CharSequence from '../../../../java/lang/CharSequence';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class Option implements Parcelable {
    public static class: Class<Option>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence, param1: number);
    public getSynonymAt(param0: number): CharSequence;
    public setExtras(param0: Bundle): void;
    public getExtras(): Bundle;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public countSynonyms(): number;
    public describeContents(): number;
    public addSynonym(param0: CharSequence): Option;
    public getIndex(): number;
}

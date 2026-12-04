import Parcelable from '../../../android/os/Parcelable';
import SuggestionsInfo from '../../../android/view/textservice/SuggestionsInfo';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SentenceSuggestionsInfo implements Parcelable {
    public static class: Class<SentenceSuggestionsInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor(param0: SuggestionsInfo[], param1: number[], param2: number[]);
    public getLengthAt(param0: number): number;
    public getSuggestionsInfoAt(param0: number): SuggestionsInfo;
    public getOffsetAt(param0: number): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSuggestionsCount(): number;
    public describeContents(): number;
}

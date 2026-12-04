import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SuggestionsInfo implements Parcelable {
    public static class: Class<SuggestionsInfo>;
    public static RESULT_ATTR_HAS_RECOMMENDED_SUGGESTIONS: number;
    public static CREATOR: Creator<any>;
    public static RESULT_ATTR_IN_THE_DICTIONARY: number;
    public static RESULT_ATTR_DONT_SHOW_UI_FOR_SUGGESTIONS: number;
    public static RESULT_ATTR_LOOKS_LIKE_GRAMMAR_ERROR: number;
    public static RESULT_ATTR_LOOKS_LIKE_TYPO: number;
    public constructor(param0: Parcel);
    public constructor(param0: number, param1: string[]);
    public constructor(param0: number, param1: string[], param2: number, param3: number);
    public setCookieAndSequence(param0: number, param1: number): void;
    public getSuggestionsAttributes(): number;
    public getSuggestionsCount(): number;
    public describeContents(): number;
    public getSequence(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCookie(): number;
    public getSuggestionAt(param0: number): string;
}

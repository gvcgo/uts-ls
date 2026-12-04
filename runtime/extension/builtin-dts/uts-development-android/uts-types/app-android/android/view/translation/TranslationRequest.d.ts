import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Builder from '../../../android/view/translation/TranslationRequest/Builder';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TranslationRequest implements Parcelable {
    public static class: Class<TranslationRequest>;
    public static FLAG_TRANSLITERATION_RESULT: number;
    public static CREATOR: Creator<any>;
    public static FLAG_TRANSLATION_RESULT: number;
    public static FLAG_DICTIONARY_RESULT: number;
    public static FLAG_PARTIAL_RESPONSES: number;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public getViewTranslationRequests(): List<any>;
    public getTranslationRequestValues(): List<any>;
    public describeContents(): number;
    public getFlags(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}

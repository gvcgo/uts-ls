import Parcelable from '../../../android/os/Parcelable';
import TranslationSpec from '../../../android/view/translation/TranslationSpec';
import Builder from '../../../android/view/translation/TranslationContext/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TranslationContext implements Parcelable {
    public static class: Class<TranslationContext>;
    public static CREATOR: Creator<any>;
    public static FLAG_TRANSLITERATION: number;
    public static FLAG_LOW_LATENCY: number;
    public static FLAG_DEFINITIONS: number;
    static Builder: typeof Builder;
    public constructor();
    public getTargetSpec(): TranslationSpec;
    public getTranslationFlags(): number;
    public toString(): string;
    public getSourceSpec(): TranslationSpec;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}

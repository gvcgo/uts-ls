import SparseArray from '../../../android/util/SparseArray';
import Builder from '../../../android/view/translation/TranslationResponse/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TranslationResponse implements Parcelable {
    public static class: Class<TranslationResponse>;
    public static TRANSLATION_STATUS_SUCCESS: number;
    public static CREATOR: Creator<any>;
    public static TRANSLATION_STATUS_CONTEXT_UNSUPPORTED: number;
    public static TRANSLATION_STATUS_UNKNOWN_ERROR: number;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public describeContents(): number;
    public getTranslationResponseValues(): SparseArray<any>;
    public isFinalResponse(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getViewTranslationResponses(): SparseArray<any>;
    public getTranslationStatus(): number;
}

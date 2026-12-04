import Parcelable from '../../../android/os/Parcelable';
import TranslationSpec from '../../../android/view/translation/TranslationSpec';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class TranslationCapability implements Parcelable {
    public static class: Class<TranslationCapability>;
    public static STATE_ON_DEVICE: number;
    public static CREATOR: Creator<any>;
    public static STATE_AVAILABLE_TO_DOWNLOAD: number;
    public static STATE_DOWNLOADING: number;
    public static STATE_NOT_AVAILABLE: number;
    public constructor();
    public getTargetSpec(): TranslationSpec;
    public getSupportedTranslationFlags(): number;
    public toString(): string;
    public isUiTranslationEnabled(): boolean;
    public describeContents(): number;
    public getState(): number;
    public getSourceSpec(): TranslationSpec;
    public writeToParcel(param0: Parcel, param1: number): void;
}

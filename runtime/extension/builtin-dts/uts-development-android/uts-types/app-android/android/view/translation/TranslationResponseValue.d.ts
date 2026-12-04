import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Builder from '../../../android/view/translation/TranslationResponseValue/Builder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class TranslationResponseValue implements Parcelable {
    public static class: Class<TranslationResponseValue>;
    public static CREATOR: Creator<any>;
    public static STATUS_ERROR: number;
    public static STATUS_SUCCESS: number;
    public static EXTRA_DEFINITIONS: string;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getExtras(): Bundle;
    public getTransliteration(): CharSequence;
    public describeContents(): number;
    public getText(): CharSequence;
    public getStatusCode(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
    public static forError(): TranslationResponseValue;
}

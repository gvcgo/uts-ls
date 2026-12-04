import Parcelable from '../../../android/os/Parcelable';
import Set from '../../../java/util/Set';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Builder from '../../../android/view/translation/ViewTranslationResponse/Builder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AutofillId from '../../../android/view/autofill/AutofillId';
import TranslationResponseValue from '../../../android/view/translation/TranslationResponseValue';
export default class ViewTranslationResponse implements Parcelable {
    public static class: Class<ViewTranslationResponse>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getKeys(): Set<any>;
    public getValue(param0: string): TranslationResponseValue;
    public describeContents(): number;
    public getAutofillId(): AutofillId;
    public hashCode(): number;
}

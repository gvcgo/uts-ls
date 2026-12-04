import Builder from '../../../android/view/translation/ViewTranslationRequest/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Set from '../../../java/util/Set';
import Creator from '../../../android/os/Parcelable/Creator';
import TranslationRequestValue from '../../../android/view/translation/TranslationRequestValue';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AutofillId from '../../../android/view/autofill/AutofillId';
export default class ViewTranslationRequest implements Parcelable {
    public static class: Class<ViewTranslationRequest>;
    public static CREATOR: Creator<any>;
    public static ID_TEXT: string;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getValue(param0: string): TranslationRequestValue;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getKeys(): Set<any>;
    public describeContents(): number;
    public getAutofillId(): AutofillId;
    public hashCode(): number;
}

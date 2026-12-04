import Parcelable from '../../../android/os/Parcelable';
import InlinePresentationSpec from '../../../android/widget/inline/InlinePresentationSpec';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class InlineSuggestionInfo implements Parcelable {
    public static class: Class<InlineSuggestionInfo>;
    public static CREATOR: Creator<any>;
    public static SOURCE_AUTOFILL: string;
    public static TYPE_SUGGESTION: string;
    public static SOURCE_PLATFORM: string;
    public static TYPE_ACTION: string;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public getType(): string;
    public getInlinePresentationSpec(): InlinePresentationSpec;
    public getSource(): string;
    public getAutofillHints(): string[];
    public describeContents(): number;
    public isPinned(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}

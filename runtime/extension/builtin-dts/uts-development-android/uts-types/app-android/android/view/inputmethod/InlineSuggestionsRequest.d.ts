import Builder from '../../../android/view/inputmethod/InlineSuggestionsRequest/Builder';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import InlinePresentationSpec from '../../../android/widget/inline/InlinePresentationSpec';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import LocaleList from '../../../android/os/LocaleList';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class InlineSuggestionsRequest implements Parcelable {
    public static class: Class<InlineSuggestionsRequest>;
    public static SUGGESTION_COUNT_UNLIMITED: number;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public getMaxSuggestionCount(): number;
    public equals(param0: Object): boolean;
    public getExtras(): Bundle;
    public getInlineTooltipPresentationSpec(): InlinePresentationSpec;
    public describeContents(): number;
    public getHostPackageName(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSupportedLocales(): LocaleList;
    public getInlinePresentationSpecs(): List<any>;
    public hashCode(): number;
}

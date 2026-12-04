import Parcelable from '../../../../android/os/Parcelable';
import Builder from '../../../../android/view/textclassifier/TextClassifierEvent/TextSelectionEvent/Builder';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
import TextClassifierEvent from '../../../../android/view/textclassifier/TextClassifierEvent';
export default class TextSelectionEvent extends TextClassifierEvent implements Parcelable {
    public static class: Class<TextSelectionEvent>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getRelativeWordStartIndex(): number;
    public getRelativeSuggestedWordEndIndex(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getRelativeSuggestedWordStartIndex(): number;
    public getRelativeWordEndIndex(): number;
}

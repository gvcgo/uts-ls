import Request from '../../../android/view/textclassifier/TextSelection/Request';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import TextClassification from '../../../android/view/textclassifier/TextClassification';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Builder from '../../../android/view/textclassifier/TextSelection/Builder';
import Class from '../../../java/lang/Class';
export default class TextSelection implements Parcelable {
    public static class: Class<TextSelection>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    static Request: typeof Request;
    public getId(): string;
    public getConfidenceScore(param0: string): number;
    public toString(): string;
    public getExtras(): Bundle;
    public describeContents(): number;
    public getTextClassification(): TextClassification;
    public getSelectionStartIndex(): number;
    public getEntityCount(): number;
    public getEntity(param0: number): string;
    public getSelectionEndIndex(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}

import Builder from '../../../android/view/textclassifier/TextLanguage/Builder';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Request from '../../../android/view/textclassifier/TextLanguage/Request';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import ULocale from '../../../android/icu/util/ULocale';
import Class from '../../../java/lang/Class';
export default class TextLanguage implements Parcelable {
    public static class: Class<TextLanguage>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    static Request: typeof Request;
    public getId(): string;
    public getLocaleHypothesisCount(): number;
    public toString(): string;
    public getLocale(param0: number): ULocale;
    public getConfidenceScore(param0: ULocale): number;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}

import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ULocale from '../../../android/icu/util/ULocale';
export default class TranslationSpec implements Parcelable {
    public static class: Class<TranslationSpec>;
    public static DATA_FORMAT_TEXT: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: ULocale, param1: number);
    public getDataFormat(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLocale(): ULocale;
    public describeContents(): number;
    public hashCode(): number;
}

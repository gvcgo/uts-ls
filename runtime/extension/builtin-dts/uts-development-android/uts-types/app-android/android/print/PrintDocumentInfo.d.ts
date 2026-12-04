import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Builder from '../../android/print/PrintDocumentInfo/Builder';
import Parcel from '../../android/os/Parcel';
export default class PrintDocumentInfo implements Parcelable {
    public static class: Class<PrintDocumentInfo>;
    public static CONTENT_TYPE_UNKNOWN: number;
    public static PAGE_COUNT_UNKNOWN: number;
    public static CONTENT_TYPE_DOCUMENT: number;
    public static CREATOR: Creator<any>;
    public static CONTENT_TYPE_PHOTO: number;
    static Builder: typeof Builder;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getName(): string;
    public getDataSize(): number;
    public getContentType(): number;
    public describeContents(): number;
    public getPageCount(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}

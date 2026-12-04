import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../android/widget/inline/InlinePresentationSpec/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Size from '../../../android/util/Size';
export default class InlinePresentationSpec implements Parcelable {
    public static class: Class<InlinePresentationSpec>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public getMinSize(): Size;
    public getMaxSize(): Size;
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getStyle(): Bundle;
    public hashCode(): number;
}

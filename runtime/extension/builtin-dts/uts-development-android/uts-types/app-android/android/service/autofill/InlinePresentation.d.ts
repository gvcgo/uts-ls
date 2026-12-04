import Parcelable from '../../../android/os/Parcelable';
import InlinePresentationSpec from '../../../android/widget/inline/InlinePresentationSpec';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Slice from '../../../android/app/slice/Slice';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class InlinePresentation implements Parcelable {
    public static class: Class<InlinePresentation>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Slice, param1: InlinePresentationSpec, param2: boolean);
    public getSlice(): Slice;
    public toString(): string;
    public isPinned(): boolean;
    public equals(param0: Object): boolean;
    public getInlinePresentationSpec(): InlinePresentationSpec;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
    public static createTooltipPresentation(param0: Slice, param1: InlinePresentationSpec): InlinePresentation;
}

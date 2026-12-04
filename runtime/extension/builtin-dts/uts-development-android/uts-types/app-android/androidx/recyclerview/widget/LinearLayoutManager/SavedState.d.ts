import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class SavedState implements Parcelable {
    public static class: Class<SavedState>;
    public mAnchorOffset: number;
    public mAnchorLayoutFromEnd: boolean;
    public mAnchorPosition: number;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: SavedState);
    public constructor(param0: Parcel);
    public invalidateAnchor(): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hasValidAnchor(): boolean;
    public describeContents(): number;
}

import List from '../../../../java/util/List';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class SavedState implements Parcelable {
    public static class: Class<SavedState>;
    public mVisibleAnchorPosition: number;
    public mAnchorLayoutFromEnd: boolean;
    public mAnchorPosition: number;
    public mLastLayoutRTL: boolean;
    public mSpanOffsets: number[];
    public mSpanLookup: number[];
    public mSpanOffsetsSize: number;
    public mReverseLayout: boolean;
    public mSpanLookupSize: number;
    public mFullSpanItems: List<any>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor();
    public constructor(param0: SavedState);
    public describeContents(): number;
    public invalidateAnchorPositionInfo(): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public invalidateSpanInfo(): void;
}

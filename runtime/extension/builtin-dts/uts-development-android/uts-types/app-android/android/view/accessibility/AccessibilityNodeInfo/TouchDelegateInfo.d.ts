import AccessibilityNodeInfo from '../../../../android/view/accessibility/AccessibilityNodeInfo';
import Parcelable from '../../../../android/os/Parcelable';
import Map from '../../../../java/util/Map';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Region from '../../../../android/graphics/Region';
import Parcel from '../../../../android/os/Parcel';
export default class TouchDelegateInfo implements Parcelable {
    public static class: Class<TouchDelegateInfo>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Map<any, any>);
    public getTargetForRegion(param0: Region): AccessibilityNodeInfo;
    public getRegionCount(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getRegionAt(param0: number): Region;
}

import TouchDelegateInfo from '../../../../../android/view/accessibility/AccessibilityNodeInfo/TouchDelegateInfo';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import AccessibilityNodeInfoCompat from '../../../../../androidx/core/view/accessibility/AccessibilityNodeInfoCompat';
import Region from '../../../../../android/graphics/Region';
export default class TouchDelegateInfoCompat {
    public static class: Class<TouchDelegateInfoCompat>;
    public mInfo: TouchDelegateInfo;
    public constructor(param0: TouchDelegateInfo);
    public constructor(param0: Map<any, any>);
    public getTargetForRegion(param0: Region): AccessibilityNodeInfoCompat;
    public getRegionCount(): number;
    public getRegionAt(param0: number): Region;
}

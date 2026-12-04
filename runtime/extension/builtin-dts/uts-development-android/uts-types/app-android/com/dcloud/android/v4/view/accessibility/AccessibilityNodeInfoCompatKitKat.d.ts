import Bundle from '../../../../../../android/os/Bundle';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class AccessibilityNodeInfoCompatKitKat {
    public static class: Class<AccessibilityNodeInfoCompatKitKat>;
    public constructor();
    public static obtainCollectionItemInfo(param0: number, param1: number, param2: number, param3: number, param4: boolean): Object;
    public static getLiveRegion(param0: Object): number;
    public static getRangeInfo(param0: Object): Object;
    public static setLiveRegion(param0: Object, param1: number): void;
    public static getCollectionItemInfo(param0: Object): Object;
    public static obtainCollectionInfo(param0: number, param1: number, param2: boolean, param3: number): Object;
    public static setCollectionInfo(param0: Object, param1: Object): void;
    public static setDismissable(param0: Object, param1: boolean): void;
    public static isContentInvalid(param0: Object): boolean;
    public static setCanOpenPopup(param0: Object, param1: boolean): void;
    public static setRangeInfo(param0: Object, param1: Object): void;
    public static getInputType(param0: Object): number;
    public static isMultiLine(param0: Object): boolean;
    public static setInputType(param0: Object, param1: number): void;
    public static getExtras(param0: Object): Bundle;
    public static setCollectionItemInfo(param0: Object, param1: Object): void;
    public static getCollectionInfo(param0: Object): Object;
    public static canOpenPopup(param0: Object): boolean;
    public static setContentInvalid(param0: Object, param1: boolean): void;
    public static isDismissable(param0: Object): boolean;
    public static setMultiLine(param0: Object, param1: boolean): void;
}

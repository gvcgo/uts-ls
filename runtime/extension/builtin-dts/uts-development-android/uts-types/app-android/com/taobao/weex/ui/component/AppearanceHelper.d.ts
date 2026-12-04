import Rect from '../../../../../android/graphics/Rect';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class AppearanceHelper {
    public static class: Class<AppearanceHelper>;
    public static RESULT_APPEAR: number;
    public static RESULT_DISAPPEAR: number;
    public static RESULT_NO_CHANGE: number;
    public static DISAPPEAR: number;
    public static APPEAR: number;
    public constructor(param0: WXComponent<any>);
    public constructor(param0: WXComponent<any>, param1: number);
    public isWatch(): boolean;
    public isAppear(): boolean;
    public setWatchEvent(param0: number, param1: boolean): void;
    public isViewVisible(param0: View): boolean;
    public getCellPositionINScollable(): number;
    public getAwareChild(): WXComponent<any>;
    public setAppearStatus(param0: boolean): number;
    public setCellPosition(param0: number): void;
    public isViewVisible(param0: boolean): boolean;
}

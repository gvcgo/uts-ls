import Context from '../../../../android/content/Context';
import DropDownListView from '../../../../androidx/appcompat/widget/DropDownListView';
import KeyEvent from '../../../../android/view/KeyEvent';
import MotionEvent from '../../../../android/view/MotionEvent';
import Class from '../../../../java/lang/Class';
import MenuItemHoverListener from '../../../../androidx/appcompat/widget/MenuItemHoverListener';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import MenuItem from '../../../../android/view/MenuItem';
export default class MenuDropDownListView extends DropDownListView {
    public static class: Class<MenuDropDownListView>;
    public mRetreatKey: number;
    public mAdvanceKey: number;
    public constructor(param0: Context, param1: boolean);
    public onHoverEvent(param0: MotionEvent): boolean;
    public hasFocus(): boolean;
    public setSelector(param0: Drawable): void;
    public setHoverListener(param0: MenuItemHoverListener): void;
    public clearSelection(): void;
    public isFocused(): boolean;
    public measureHeightOfChildrenCompat(param0: number, param1: number, param2: number, param3: number, param4: number): number;
    public onForwardedEvent(param0: MotionEvent, param1: number): boolean;
    public isInTouchMode(): boolean;
    public hasWindowFocus(): boolean;
    public onKeyDown(param0: number, param1: KeyEvent): boolean;
    public setSelector(param0: number): void;
    public lookForSelectablePosition(param0: number, param1: boolean): number;
    public onTouchEvent(param0: MotionEvent): boolean;
}

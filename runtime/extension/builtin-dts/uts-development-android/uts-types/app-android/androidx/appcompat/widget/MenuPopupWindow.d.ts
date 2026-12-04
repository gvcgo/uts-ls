import Context from '../../../android/content/Context';
import DropDownListView from '../../../androidx/appcompat/widget/DropDownListView';
import ListPopupWindow from '../../../androidx/appcompat/widget/ListPopupWindow';
import MenuBuilder from '../../../androidx/appcompat/view/menu/MenuBuilder';
import MenuDropDownListView from '../../../androidx/appcompat/widget/MenuPopupWindow/MenuDropDownListView';
import MenuItem from '../../../android/view/MenuItem';
import AttributeSet from '../../../android/util/AttributeSet';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import MenuItemHoverListener from '../../../androidx/appcompat/widget/MenuItemHoverListener';
import Method from '../../../java/lang/reflect/Method';
export default class MenuPopupWindow extends ListPopupWindow implements MenuItemHoverListener {
    public static class: Class<MenuPopupWindow>;
    static MenuDropDownListView: typeof MenuDropDownListView;
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public onItemHoverEnter(param0: MenuBuilder, param1: MenuItem): void;
    public onItemHoverExit(param0: MenuBuilder, param1: MenuItem): void;
    public setEnterTransition(param0: Object): void;
    public setExitTransition(param0: Object): void;
    public setTouchModal(param0: boolean): void;
    public createDropDownListView(param0: Context, param1: boolean): DropDownListView;
    public setHoverListener(param0: MenuItemHoverListener): void;
}

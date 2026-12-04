import Context from '../../../../android/content/Context';
import OnItemClickListener from '../../../../android/widget/AdapterView/OnItemClickListener';
import MenuItemImpl from '../../../../androidx/appcompat/view/menu/MenuItemImpl';
import MenuBuilder from '../../../../androidx/appcompat/view/menu/MenuBuilder';
import MenuView from '../../../../androidx/appcompat/view/menu/MenuView';
import AttributeSet from '../../../../android/util/AttributeSet';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import AdapterView from '../../../../android/widget/AdapterView';
import ListView from '../../../../android/widget/ListView';
import ItemInvoker from '../../../../androidx/appcompat/view/menu/MenuBuilder/ItemInvoker';
export default class ExpandedMenuView extends ListView implements ItemInvoker, MenuView, OnItemClickListener {
    public static class: Class<ExpandedMenuView>;
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public invokeItem(param0: MenuItemImpl): boolean;
    protected onDetachedFromWindow(): void;
    public initialize(param0: MenuBuilder): void;
    public getWindowAnimations(): number;
    public onItemClick(param0: AdapterView<any>, param1: View, param2: number, param3: number): void;
}

import Context from '../../../../android/content/Context';
import MenuItemImpl from '../../../../androidx/appcompat/view/menu/MenuItemImpl';
import Parcelable from '../../../../android/os/Parcelable';
import MenuBuilder from '../../../../androidx/appcompat/view/menu/MenuBuilder';
import MenuView from '../../../../androidx/appcompat/view/menu/MenuView';
import ViewGroup from '../../../../android/view/ViewGroup';
import Callback from '../../../../androidx/appcompat/view/menu/MenuPresenter/Callback';
import Class from '../../../../java/lang/Class';
import SubMenuBuilder from '../../../../androidx/appcompat/view/menu/SubMenuBuilder';
export default interface MenuPresenter {
    static Callback: typeof Callback;
    updateMenuView(param0: boolean): void;
    onSubMenuSelected(param0: SubMenuBuilder): boolean;
    getMenuView(param0: ViewGroup): MenuView;
    expandItemActionView(param0: MenuBuilder, param1: MenuItemImpl): boolean;
    onSaveInstanceState(): Parcelable;
    onRestoreInstanceState(param0: Parcelable): void;
    collapseItemActionView(param0: MenuBuilder, param1: MenuItemImpl): boolean;
    setCallback(param0: Callback): void;
    getId(): number;
    initForMenu(param0: Context, param1: MenuBuilder): void;
    onCloseMenu(param0: MenuBuilder, param1: boolean): void;
    flagActionItems(): boolean;
}

import Context from '../../../../android/content/Context';
import SupportSubMenu from '../../../../androidx/core/internal/view/SupportSubMenu';
import CharSequence from '../../../../java/lang/CharSequence';
import MenuWrapperICS from '../../../../androidx/appcompat/view/menu/MenuWrapperICS';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import SubMenu from '../../../../android/view/SubMenu';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import MenuItem from '../../../../android/view/MenuItem';
export default class SubMenuWrapperICS extends MenuWrapperICS implements SubMenu {
    public static class: Class<SubMenuWrapperICS>;
    public constructor(param0: Context, param1: SupportSubMenu);
    public setHeaderTitle(param0: CharSequence): SubMenu;
    public setHeaderIcon(param0: number): SubMenu;
    public clearHeader(): void;
    public setHeaderIcon(param0: Drawable): SubMenu;
    public setHeaderView(param0: View): SubMenu;
    public setIcon(param0: number): SubMenu;
    public setIcon(param0: Drawable): SubMenu;
    public setHeaderTitle(param0: number): SubMenu;
    public getItem(): MenuItem;
}

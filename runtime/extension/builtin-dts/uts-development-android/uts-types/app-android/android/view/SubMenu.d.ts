import CharSequence from '../../java/lang/CharSequence';
import Menu from '../../android/view/Menu';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Drawable from '../../android/graphics/drawable/Drawable';
import MenuItem from '../../android/view/MenuItem';
export default interface SubMenu extends Menu {
    setHeaderTitle(param0: CharSequence): SubMenu;
    setHeaderIcon(param0: number): SubMenu;
    clearHeader(): void;
    setHeaderIcon(param0: Drawable): SubMenu;
    setHeaderView(param0: View): SubMenu;
    setIcon(param0: number): SubMenu;
    setIcon(param0: Drawable): SubMenu;
    setHeaderTitle(param0: number): SubMenu;
    getItem(): MenuItem;
}

import MenuBuilder from '../../../androidx/appcompat/view/menu/MenuBuilder';
import Class from '../../../java/lang/Class';
import MenuItem from '../../../android/view/MenuItem';
export default interface MenuItemHoverListener {
    onItemHoverExit(param0: MenuBuilder, param1: MenuItem): void;
    onItemHoverEnter(param0: MenuBuilder, param1: MenuItem): void;
}

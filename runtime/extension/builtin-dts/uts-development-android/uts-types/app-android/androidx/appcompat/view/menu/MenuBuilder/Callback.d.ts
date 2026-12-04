import MenuBuilder from '../../../../../androidx/appcompat/view/menu/MenuBuilder';
import Class from '../../../../../java/lang/Class';
import MenuItem from '../../../../../android/view/MenuItem';
export default interface Callback {
    onMenuItemSelected(param0: MenuBuilder, param1: MenuItem): boolean;
    onMenuModeChange(param0: MenuBuilder): void;
}

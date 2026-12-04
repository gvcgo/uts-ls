import MenuBuilder from '../../../../../androidx/appcompat/view/menu/MenuBuilder';
import Class from '../../../../../java/lang/Class';
export default interface Callback {
    onOpenSubMenu(param0: MenuBuilder): boolean;
    onCloseMenu(param0: MenuBuilder, param1: boolean): void;
}

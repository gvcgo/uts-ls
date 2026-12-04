import Menu from '../../../../android/view/Menu';
import Class from '../../../../java/lang/Class';
export default interface SupportMenu extends Menu {
    static CATEGORY_MASK: number;
    static SUPPORTED_MODIFIERS_MASK: number;
    static CATEGORY_SHIFT: number;
    static USER_SHIFT: number;
    static FLAG_KEEP_OPEN_ON_SUBMENU_OPENED: number;
    static USER_MASK: number;
    setGroupDividerEnabled(param0: boolean): void;
}

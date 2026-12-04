import MenuItemImpl from '../../../../../androidx/appcompat/view/menu/MenuItemImpl';
import CharSequence from '../../../../../java/lang/CharSequence';
import Class from '../../../../../java/lang/Class';
import Drawable from '../../../../../android/graphics/drawable/Drawable';
export default interface ItemView {
    initialize(param0: MenuItemImpl, param1: number): void;
    prefersCondensedTitle(): boolean;
    setShortcut(param0: boolean, param1: string): void;
    setIcon(param0: Drawable): void;
    setTitle(param0: CharSequence): void;
    showsIcon(): boolean;
    setChecked(param0: boolean): void;
    getItemData(): MenuItemImpl;
    setCheckable(param0: boolean): void;
    setEnabled(param0: boolean): void;
}

import CharSequence from '../../java/lang/CharSequence';
import ContextMenuInfo from '../../android/view/ContextMenu/ContextMenuInfo';
import Menu from '../../android/view/Menu';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import Drawable from '../../android/graphics/drawable/Drawable';
export default interface ContextMenu extends Menu {
    static ContextMenuInfo: typeof ContextMenuInfo;
    setHeaderIcon(param0: Drawable): ContextMenu;
    clearHeader(): void;
    setHeaderView(param0: View): ContextMenu;
    setHeaderTitle(param0: number): ContextMenu;
    setHeaderIcon(param0: number): ContextMenu;
    setHeaderTitle(param0: CharSequence): ContextMenu;
}

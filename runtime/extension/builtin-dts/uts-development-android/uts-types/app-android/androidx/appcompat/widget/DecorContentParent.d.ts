import SparseArray from '../../../android/util/SparseArray';
import Callback from '../../../androidx/appcompat/view/menu/MenuPresenter/Callback';
import CharSequence from '../../../java/lang/CharSequence';
import Callback from '../../../android/view/Window/Callback';
import Menu from '../../../android/view/Menu';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default interface DecorContentParent {
    setMenu(param0: Menu, param1: Callback): void;
    dismissPopups(): void;
    setIcon(param0: Drawable): void;
    isOverflowMenuShowPending(): boolean;
    hasLogo(): boolean;
    canShowOverflowMenu(): boolean;
    restoreToolbarHierarchyState(param0: SparseArray<any>): void;
    saveToolbarHierarchyState(param0: SparseArray<any>): void;
    setUiOptions(param0: number): void;
    setWindowTitle(param0: CharSequence): void;
    isOverflowMenuShowing(): boolean;
    setLogo(param0: number): void;
    setWindowCallback(param0: Callback): void;
    getTitle(): CharSequence;
    hideOverflowMenu(): boolean;
    initFeature(param0: number): void;
    hasIcon(): boolean;
    setMenuPrepared(): void;
    setIcon(param0: number): void;
    showOverflowMenu(): boolean;
}

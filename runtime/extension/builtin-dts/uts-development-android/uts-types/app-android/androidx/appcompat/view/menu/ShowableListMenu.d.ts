import Class from '../../../../java/lang/Class';
import ListView from '../../../../android/widget/ListView';
export default interface ShowableListMenu {
    getListView(): ListView;
    isShowing(): boolean;
    dismiss(): void;
    show(): void;
}

import MenuBuilder from '../../../../androidx/appcompat/view/menu/MenuBuilder';
import Class from '../../../../java/lang/Class';
import ItemView from '../../../../androidx/appcompat/view/menu/MenuView/ItemView';
export default interface MenuView {
    static ItemView: typeof ItemView;
    initialize(param0: MenuBuilder): void;
    getWindowAnimations(): number;
}

import Context from '../../../../android/content/Context';
import Class from '../../../../java/lang/Class';
import SubMenu from '../../../../android/view/SubMenu';
import SimpleArrayMap from '../../../../androidx/collection/SimpleArrayMap';
import MenuItem from '../../../../android/view/MenuItem';
export default class BaseMenuWrapper {
    public static class: Class<BaseMenuWrapper>;
    public mContext: Context;
    public constructor(param0: Context);
    public getSubMenuWrapper(param0: SubMenu): SubMenu;
    public getMenuItemWrapper(param0: MenuItem): MenuItem;
    public internalRemoveGroup(param0: number): void;
    public internalClear(): void;
    public internalRemoveItem(param0: number): void;
}

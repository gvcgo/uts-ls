import Context from '../../android/content/Context';
import VisibilityListener from '../../android/view/ActionProvider/VisibilityListener';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import SubMenu from '../../android/view/SubMenu';
import MenuItem from '../../android/view/MenuItem';
export default class ActionProvider {
    public static class: Class<ActionProvider>;
    static VisibilityListener: typeof VisibilityListener;
    public constructor(param0: Context);
    public onCreateActionView(): View;
    public refreshVisibility(): void;
    public hasSubMenu(): boolean;
    public onPerformDefaultAction(): boolean;
    public setVisibilityListener(param0: VisibilityListener): void;
    public onCreateActionView(param0: MenuItem): View;
    public isVisible(): boolean;
    public onPrepareSubMenu(param0: SubMenu): void;
    public overridesItemVisibility(): boolean;
}

import Context from '../../../android/content/Context';
import View from '../../../android/view/View';
import VisibilityListener from '../../../androidx/core/view/ActionProvider/VisibilityListener';
import Class from '../../../java/lang/Class';
import SubMenu from '../../../android/view/SubMenu';
import SubUiVisibilityListener from '../../../androidx/core/view/ActionProvider/SubUiVisibilityListener';
import MenuItem from '../../../android/view/MenuItem';
export default class ActionProvider {
    public static class: Class<ActionProvider>;
    static VisibilityListener: typeof VisibilityListener;
    static SubUiVisibilityListener: typeof SubUiVisibilityListener;
    public constructor(param0: Context);
    public onCreateActionView(): View;
    public setSubUiVisibilityListener(param0: SubUiVisibilityListener): void;
    public onPerformDefaultAction(): boolean;
    public subUiVisibilityChanged(param0: boolean): void;
    public onPrepareSubMenu(param0: SubMenu): void;
    public overridesItemVisibility(): boolean;
    public refreshVisibility(): void;
    public hasSubMenu(): boolean;
    public setVisibilityListener(param0: VisibilityListener): void;
    public getContext(): Context;
    public reset(): void;
    public onCreateActionView(param0: MenuItem): View;
    public isVisible(): boolean;
}

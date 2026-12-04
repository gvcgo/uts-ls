import Context from '../../android/content/Context';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import ActionProvider from '../../android/view/ActionProvider';
import OnClickListener from '../../android/view/View/OnClickListener';
import MenuItem from '../../android/view/MenuItem';
export default class MediaRouteActionProvider extends ActionProvider {
    public static class: Class<MediaRouteActionProvider>;
    public constructor(param0: Context);
    public setExtendedSettingsClickListener(param0: OnClickListener): void;
    public onCreateActionView(): View;
    public setRouteTypes(param0: number): void;
    public onPerformDefaultAction(): boolean;
    public onCreateActionView(param0: MenuItem): View;
    public isVisible(): boolean;
    public overridesItemVisibility(): boolean;
}

import Context from '../../android/content/Context';
import OnShareTargetSelectedListener from '../../android/widget/ShareActionProvider/OnShareTargetSelectedListener';
import View from '../../android/view/View';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import SubMenu from '../../android/view/SubMenu';
import ActionProvider from '../../android/view/ActionProvider';
import MenuItem from '../../android/view/MenuItem';
export default class ShareActionProvider extends ActionProvider {
    public static class: Class<ShareActionProvider>;
    public static DEFAULT_SHARE_HISTORY_FILE_NAME: string;
    static OnShareTargetSelectedListener: typeof OnShareTargetSelectedListener;
    public constructor(param0: Context);
    public setShareHistoryFileName(param0: string): void;
    public onCreateActionView(): View;
    public hasSubMenu(): boolean;
    public setOnShareTargetSelectedListener(param0: OnShareTargetSelectedListener): void;
    public setShareIntent(param0: Intent): void;
    public onCreateActionView(param0: MenuItem): View;
    public onPrepareSubMenu(param0: SubMenu): void;
}

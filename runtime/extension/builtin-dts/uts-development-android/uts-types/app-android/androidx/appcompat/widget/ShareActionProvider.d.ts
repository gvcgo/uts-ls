import Context from '../../../android/content/Context';
import Intent from '../../../android/content/Intent';
import SubMenu from '../../../android/view/SubMenu';
import MenuItem from '../../../android/view/MenuItem';
import OnChooseActivityListener from '../../../androidx/appcompat/widget/ActivityChooserModel/OnChooseActivityListener';
import ActionProvider from '../../../androidx/core/view/ActionProvider';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import ShareMenuItemOnMenuItemClickListener from '../../../androidx/appcompat/widget/ShareActionProvider/ShareMenuItemOnMenuItemClickListener';
import OnShareTargetSelectedListener from '../../../androidx/appcompat/widget/ShareActionProvider/OnShareTargetSelectedListener';
export default class ShareActionProvider extends ActionProvider {
    public static class: Class<ShareActionProvider>;
    public mContext: Context;
    public mShareHistoryFileName: string;
    public mOnShareTargetSelectedListener: OnShareTargetSelectedListener;
    public static DEFAULT_SHARE_HISTORY_FILE_NAME: string;
    static OnShareTargetSelectedListener: typeof OnShareTargetSelectedListener;
    public constructor(param0: Context);
    public setShareHistoryFileName(param0: string): void;
    public onCreateActionView(): View;
    public setOnShareTargetSelectedListener(param0: OnShareTargetSelectedListener): void;
    public updateIntent(param0: Intent): void;
    public onPrepareSubMenu(param0: SubMenu): void;
    public hasSubMenu(): boolean;
    public setShareIntent(param0: Intent): void;
    public onCreateActionView(param0: MenuItem): View;
}

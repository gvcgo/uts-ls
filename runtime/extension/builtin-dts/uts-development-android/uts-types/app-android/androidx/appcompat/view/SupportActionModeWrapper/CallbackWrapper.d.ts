import Context from '../../../../android/content/Context';
import ActionMode from '../../../../android/view/ActionMode';
import Callback from '../../../../android/view/ActionMode/Callback';
import Callback from '../../../../androidx/appcompat/view/ActionMode/Callback';
import ActionMode from '../../../../androidx/appcompat/view/ActionMode';
import MenuItem from '../../../../android/view/MenuItem';
import ArrayList from '../../../../java/util/ArrayList';
import Menu from '../../../../android/view/Menu';
import Class from '../../../../java/lang/Class';
import SimpleArrayMap from '../../../../androidx/collection/SimpleArrayMap';
export default class CallbackWrapper implements Callback {
    public static class: Class<CallbackWrapper>;
    public mWrappedCallback: Callback;
    public mMenus: SimpleArrayMap<any, any>;
    public mContext: Context;
    public mActionModes: ArrayList<any>;
    public constructor(param0: Context, param1: Callback);
    public onActionItemClicked(param0: ActionMode, param1: MenuItem): boolean;
    public onCreateActionMode(param0: ActionMode, param1: Menu): boolean;
    public onPrepareActionMode(param0: ActionMode, param1: Menu): boolean;
    public onDestroyActionMode(param0: ActionMode): void;
    public getActionModeWrapper(param0: ActionMode): ActionMode;
}

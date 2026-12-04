import Bundle from '../../../../android/os/Bundle';
import Intent from '../../../../android/content/Intent';
import Dialog from '../../../../android/app/Dialog';
import SocketCheckReceiver from '../../../../io/src/dcloud/adapter/DCloudBaseActivity/SocketCheckReceiver';
import FragmentActivity from '../../../../androidx/fragment/app/FragmentActivity';
import AlertDialog from '../../../../android/app/AlertDialog';
import WeexDebugStartReceiver from '../../../../io/src/dcloud/adapter/DCloudBaseActivity/WeexDebugStartReceiver';
import PersistableBundle from '../../../../android/os/PersistableBundle';
import Class from '../../../../java/lang/Class';
import Activity from '../../../../android/app/Activity';
import DebugSocketStatusReceiver from '../../../../io/src/dcloud/adapter/DCloudBaseActivity/DebugSocketStatusReceiver';
export default class DCloudBaseActivity extends FragmentActivity implements io.dcloud.common.DHInterface.IReflectAble {
    public static class: Class<DCloudBaseActivity>;
    public that: Activity;
    public static loadDexDirectInfo: string;
    public constructor();
    protected onCreate(param0: Bundle): void;
    public onNewIntentImpl(param0: Intent): void;
    protected onDestroy(): void;
    public onCreate(param0: Bundle, param1: PersistableBundle): void;
    protected onNewIntent(param0: Intent): void;
}

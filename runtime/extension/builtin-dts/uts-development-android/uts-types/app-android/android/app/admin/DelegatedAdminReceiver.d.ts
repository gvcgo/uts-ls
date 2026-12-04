import Context from '../../../android/content/Context';
import Uri from '../../../android/net/Uri';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import BroadcastReceiver from '../../../android/content/BroadcastReceiver';
export default class DelegatedAdminReceiver extends BroadcastReceiver {
    public static class: Class<DelegatedAdminReceiver>;
    public constructor();
    public onNetworkLogsAvailable(param0: Context, param1: Intent, param2: number, param3: number): void;
    public onReceive(param0: Context, param1: Intent): void;
    public onChoosePrivateKeyAlias(param0: Context, param1: Intent, param2: number, param3: Uri, param4: string): string;
    public onSecurityLogsAvailable(param0: Context, param1: Intent): void;
}

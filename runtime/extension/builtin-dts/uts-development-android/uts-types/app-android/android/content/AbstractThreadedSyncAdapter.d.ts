import Context from '../../android/content/Context';
import SyncResult from '../../android/content/SyncResult';
import Bundle from '../../android/os/Bundle';
import Account from '../../android/accounts/Account';
import IBinder from '../../android/os/IBinder';
import Thread from '../../java/lang/Thread';
import ContentProviderClient from '../../android/content/ContentProviderClient';
import Class from '../../java/lang/Class';
export default class AbstractThreadedSyncAdapter {
    public static class: Class<AbstractThreadedSyncAdapter>;
    public static LOG_SYNC_DETAILS: number;
    public constructor(param0: Context, param1: boolean);
    public constructor(param0: Context, param1: boolean, param2: boolean);
    public onSyncCanceled(param0: Thread): void;
    public onUnsyncableAccount(): boolean;
    public onSyncCanceled(): void;
    public getSyncAdapterBinder(): IBinder;
    public onPerformSync(param0: Account, param1: Bundle, param2: string, param3: ContentProviderClient, param4: SyncResult): void;
    public onSecurityException(param0: Account, param1: Bundle, param2: string, param3: SyncResult): void;
    public getContext(): Context;
}

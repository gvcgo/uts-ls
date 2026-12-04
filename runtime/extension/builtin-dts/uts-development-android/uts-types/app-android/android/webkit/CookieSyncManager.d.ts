import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
export default class CookieSyncManager implements Runnable {
    public static class: Class<CookieSyncManager>;
    protected syncFromRamToFlash(): void;
    public stopSync(): void;
    public run(): void;
    public sync(): void;
    public resetSync(): void;
    public startSync(): void;
    public static getInstance(): CookieSyncManager;
    public static createInstance(param0: Context): CookieSyncManager;
}

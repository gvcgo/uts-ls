import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
export default class BrowserRoot {
    public static class: Class<BrowserRoot>;
    public static EXTRA_RECENT: string;
    public static EXTRA_OFFLINE: string;
    public static EXTRA_SUGGESTED: string;
    public constructor(param0: string, param1: Bundle);
    public getRootId(): string;
    public getExtras(): Bundle;
}

import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
import ProgressListener from '../../android/os/RecoverySystem/ProgressListener';
import File from '../../java/io/File';
export default class RecoverySystem {
    public static class: Class<RecoverySystem>;
    static ProgressListener: typeof ProgressListener;
    public constructor();
    public static verifyPackage(param0: File, param1: ProgressListener, param2: File): void;
    public static installPackage(param0: Context, param1: File): void;
    public static rebootWipeUserData(param0: Context): void;
    public static rebootWipeCache(param0: Context): void;
}

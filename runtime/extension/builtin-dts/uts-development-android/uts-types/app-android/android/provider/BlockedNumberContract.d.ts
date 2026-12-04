import Context from '../../android/content/Context';
import BlockedNumbers from '../../android/provider/BlockedNumberContract/BlockedNumbers';
import Uri from '../../android/net/Uri';
import Class from '../../java/lang/Class';
export default class BlockedNumberContract {
    public static class: Class<BlockedNumberContract>;
    public static AUTHORITY: string;
    public static AUTHORITY_URI: Uri;
    static BlockedNumbers: typeof BlockedNumbers;
    public static isBlocked(param0: Context, param1: string): boolean;
    public static canCurrentUserBlockNumbers(param0: Context): boolean;
    public static unblock(param0: Context, param1: string): number;
}

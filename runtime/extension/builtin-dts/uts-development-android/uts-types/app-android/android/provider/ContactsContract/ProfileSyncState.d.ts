import ContentProviderOperation from '../../../android/content/ContentProviderOperation';
import Account from '../../../android/accounts/Account';
import Pair from '../../../android/util/Pair';
import Uri from '../../../android/net/Uri';
import ContentProviderClient from '../../../android/content/ContentProviderClient';
import Class from '../../../java/lang/Class';
import Columns from '../../../android/provider/SyncStateContract/Columns';
export default class ProfileSyncState implements Columns {
    public static class: Class<ProfileSyncState>;
    public static CONTENT_URI: Uri;
    public static CONTENT_DIRECTORY: string;
    public static getWithUri(param0: ContentProviderClient, param1: Account): Pair<any, any>;
    public static get(param0: ContentProviderClient, param1: Account): number[];
    public static newSetOperation(param0: Account, param1: number[]): ContentProviderOperation;
    public static set(param0: ContentProviderClient, param1: Account, param2: number[]): void;
}

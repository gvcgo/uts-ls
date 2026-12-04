import ContentProviderOperation from '../../../android/content/ContentProviderOperation';
import Account from '../../../android/accounts/Account';
import Uri from '../../../android/net/Uri';
import Pair from '../../../android/util/Pair';
import ContentProviderClient from '../../../android/content/ContentProviderClient';
import Class from '../../../java/lang/Class';
export default class Helpers {
    public static class: Class<Helpers>;
    public constructor();
    public static newUpdateOperation(param0: Uri, param1: number[]): ContentProviderOperation;
    public static get(param0: ContentProviderClient, param1: Uri, param2: Account): number[];
    public static insert(param0: ContentProviderClient, param1: Uri, param2: Account, param3: number[]): Uri;
    public static update(param0: ContentProviderClient, param1: Uri, param2: number[]): void;
    public static newSetOperation(param0: Uri, param1: Account, param2: number[]): ContentProviderOperation;
    public static set(param0: ContentProviderClient, param1: Uri, param2: Account, param3: number[]): void;
    public static getWithUri(param0: ContentProviderClient, param1: Uri, param2: Account): Pair<any, any>;
}

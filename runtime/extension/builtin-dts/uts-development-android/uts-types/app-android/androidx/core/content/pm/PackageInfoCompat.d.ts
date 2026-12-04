import PackageManager from '../../../../android/content/pm/PackageManager';
import PackageInfo from '../../../../android/content/pm/PackageInfo';
import List from '../../../../java/util/List';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class PackageInfoCompat {
    public static class: Class<PackageInfoCompat>;
    public static getLongVersionCode(param0: PackageInfo): number;
    public static hasSignatures(param0: PackageManager, param1: string, param2: Map<any, any>, param3: boolean): boolean;
    public static getSignatures(param0: PackageManager, param1: string): List<any>;
}

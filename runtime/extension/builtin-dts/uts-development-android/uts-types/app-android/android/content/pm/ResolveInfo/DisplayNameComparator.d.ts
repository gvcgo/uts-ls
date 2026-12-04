import PackageManager from '../../../../android/content/pm/PackageManager';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Comparator from '../../../../java/util/Comparator';
import ResolveInfo from '../../../../android/content/pm/ResolveInfo';
export default class DisplayNameComparator implements Comparator {
    public static class: Class<DisplayNameComparator>;
    public constructor(param0: PackageManager);
    public compare(param0: ResolveInfo, param1: ResolveInfo): number;
    public compare(param0: Object, param1: Object): number;
}

import List from '../../../../java/util/List';
import Intent from '../../../../android/content/Intent';
import Class from '../../../../java/lang/Class';
export default interface ActivitySorter {
    sort(param0: Intent, param1: List<any>, param2: List<any>): void;
}

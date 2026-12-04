import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default interface Dns {
    static SYSTEM: Dns;
    lookup(param0: string): List<any>;
}

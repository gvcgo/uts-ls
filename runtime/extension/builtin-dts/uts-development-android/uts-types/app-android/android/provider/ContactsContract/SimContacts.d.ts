import List from '../../../java/util/List';
import ContentResolver from '../../../android/content/ContentResolver';
import Class from '../../../java/lang/Class';
export default class SimContacts {
    public static class: Class<SimContacts>;
    public static ACTION_SIM_ACCOUNTS_CHANGED: string;
    public static getSimAccounts(param0: ContentResolver): List<any>;
}

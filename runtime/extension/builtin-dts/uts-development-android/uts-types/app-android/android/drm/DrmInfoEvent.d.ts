import DrmEvent from '../../android/drm/DrmEvent';
import HashMap from '../../java/util/HashMap';
import Class from '../../java/lang/Class';
export default class DrmInfoEvent extends DrmEvent {
    public static class: Class<DrmInfoEvent>;
    public static TYPE_ALREADY_REGISTERED_BY_ANOTHER_ACCOUNT: number;
    public static TYPE_ACCOUNT_ALREADY_REGISTERED: number;
    public static TYPE_RIGHTS_REMOVED: number;
    public static TYPE_WAIT_FOR_RIGHTS: number;
    public static TYPE_RIGHTS_INSTALLED: number;
    public static TYPE_REMOVE_RIGHTS: number;
    public constructor(param0: number, param1: number, param2: string);
    public constructor(param0: number, param1: number, param2: string, param3: HashMap<any, any>);
}

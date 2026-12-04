import DrmEvent from '../../android/drm/DrmEvent';
import HashMap from '../../java/util/HashMap';
import Class from '../../java/lang/Class';
export default class DrmErrorEvent extends DrmEvent {
    public static class: Class<DrmErrorEvent>;
    public static TYPE_NO_INTERNET_CONNECTION: number;
    public static TYPE_RIGHTS_RENEWAL_NOT_ALLOWED: number;
    public static TYPE_ACQUIRE_DRM_INFO_FAILED: number;
    public static TYPE_NOT_SUPPORTED: number;
    public static TYPE_OUT_OF_MEMORY: number;
    public static TYPE_PROCESS_DRM_INFO_FAILED: number;
    public static TYPE_REMOVE_ALL_RIGHTS_FAILED: number;
    public static TYPE_RIGHTS_NOT_INSTALLED: number;
    public constructor(param0: number, param1: number, param2: string);
    public constructor(param0: number, param1: number, param2: string, param3: HashMap<any, any>);
}

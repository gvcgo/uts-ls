import HashMap from '../../java/util/HashMap';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DrmEvent {
    public static class: Class<DrmEvent>;
    public static TYPE_ALL_RIGHTS_REMOVED: number;
    public static TYPE_DRM_INFO_PROCESSED: number;
    public static DRM_INFO_STATUS_OBJECT: string;
    public static DRM_INFO_OBJECT: string;
    protected constructor(param0: number, param1: number, param2: string, param3: HashMap<any, any>);
    protected constructor(param0: number, param1: number, param2: string);
    public getAttribute(param0: string): Object;
    public getType(): number;
    public getMessage(): string;
    public getUniqueId(): number;
}

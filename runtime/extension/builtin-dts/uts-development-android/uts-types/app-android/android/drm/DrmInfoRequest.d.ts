import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class DrmInfoRequest {
    public static class: Class<DrmInfoRequest>;
    public static TYPE_REGISTRATION_INFO: number;
    public static TYPE_RIGHTS_ACQUISITION_INFO: number;
    public static TYPE_RIGHTS_ACQUISITION_PROGRESS_INFO: number;
    public static ACCOUNT_ID: string;
    public static TYPE_UNREGISTRATION_INFO: number;
    public static SUBSCRIPTION_ID: string;
    public constructor(param0: number, param1: string);
    public put(param0: string, param1: Object): void;
    public getInfoType(): number;
    public iterator(): Iterator<any>;
    public getMimeType(): string;
    public get(param0: string): Object;
    public keyIterator(): Iterator<any>;
}

import Class from '../../../java/lang/Class';
export default class KeyStatus {
    public static class: Class<KeyStatus>;
    public static STATUS_USABLE_IN_FUTURE: number;
    public static STATUS_PENDING: number;
    public static STATUS_INTERNAL_ERROR: number;
    public static STATUS_USABLE: number;
    public static STATUS_EXPIRED: number;
    public static STATUS_OUTPUT_NOT_ALLOWED: number;
    public constructor();
    public getStatusCode(): number;
    public getKeyId(): number[];
}

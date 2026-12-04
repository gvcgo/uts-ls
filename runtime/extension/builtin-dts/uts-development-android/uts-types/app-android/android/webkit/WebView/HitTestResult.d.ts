import Class from '../../../java/lang/Class';
export default class HitTestResult {
    public static class: Class<HitTestResult>;
    public static EDIT_TEXT_TYPE: number;
    public static UNKNOWN_TYPE: number;
    public static IMAGE_ANCHOR_TYPE: number;
    public static IMAGE_TYPE: number;
    public static ANCHOR_TYPE: number;
    public static EMAIL_TYPE: number;
    public static SRC_IMAGE_ANCHOR_TYPE: number;
    public static PHONE_TYPE: number;
    public static SRC_ANCHOR_TYPE: number;
    public static GEO_TYPE: number;
    public constructor();
    public getExtra(): string;
    public getType(): number;
}

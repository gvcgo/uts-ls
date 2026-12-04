import Typeface from '../../../../android/graphics/Typeface';
import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Class from '../../../../java/lang/Class';
export default class FontDO {
    public static class: Class<FontDO>;
    public static TYPE_UNKNOWN: number;
    public static TYPE_NETWORK: number;
    public static TYPE_BASE64: number;
    public static TYPE_NATIVE: number;
    public static STATE_INIT: number;
    public static STATE_SUCCESS: number;
    public static STATE_INVALID: number;
    public static STATE_LOADING: number;
    public static STATE_FAILED: number;
    public static TYPE_FILE: number;
    public static TYPE_LOCAL: number;
    public constructor(param0: string, param1: string, param2: WXSDKInstance);
    public constructor(param0: string, param1: Typeface);
    public setFilePath(param0: string): void;
    public getFontFamilyName(): string;
    public setTypeface(param0: Typeface): void;
    public getFilePath(): string;
    public setState(param0: number): void;
    public getTypeface(): Typeface;
    public getUrl(): string;
    public getState(): number;
    public getType(): number;
}

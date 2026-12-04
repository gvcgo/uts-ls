import ImageListener from '../../../../com/taobao/weex/common/WXImageStrategy/ImageListener';
import Class from '../../../../java/lang/Class';
export default class WXImageStrategy {
    public static class: Class<WXImageStrategy>;
    public isSharpen: boolean;
    public isClipping: boolean;
    public instanceId: string;
    public isAutoCompression: boolean;
    public imageListener: ImageListener;
    public blurRadius: number;
    public placeHolder: string;
    static ImageListener: typeof ImageListener;
    public constructor();
    public constructor(param0: string);
    public setImageListener(param0: ImageListener): void;
    public getImageListener(): ImageListener;
    public setAutoCompression(param0: boolean): void;
    public isAutoCompression(): boolean;
}

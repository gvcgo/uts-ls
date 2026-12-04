import Map from '../../../../java/util/Map';
import IWXObject from '../../../../com/taobao/weex/common/IWXObject';
import Class from '../../../../java/lang/Class';
export default class WXJSService implements IWXObject {
    public static class: Class<WXJSService>;
    public constructor();
    public setName(param0: string): void;
    public setOptions(param0: Map<any, any>): void;
    public getName(): string;
    public setScript(param0: string): void;
    public getOptions(): Map<any, any>;
    public getScript(): string;
}

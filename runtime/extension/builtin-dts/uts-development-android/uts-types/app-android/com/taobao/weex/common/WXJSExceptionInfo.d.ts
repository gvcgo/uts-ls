import WXErrorCode from '../../../../com/taobao/weex/common/WXErrorCode';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class WXJSExceptionInfo {
    public static class: Class<WXJSExceptionInfo>;
    public time: number;
    public constructor(param0: string, param1: string, param2: WXErrorCode, param3: string, param4: string, param5: Map<any, any>);
    public toString(): string;
    public getBundleUrl(): string;
    public getInstanceId(): string;
    public getFunction(): string;
    public getException(): string;
    public setErrCode(param0: WXErrorCode): void;
    public setFunction(param0: string): void;
    public setException(param0: string): void;
    public setBundleUrl(param0: string): void;
    public getErrCode(): WXErrorCode;
    public getExtParams(): Map<any, any>;
    public getJsFrameworkVersion(): string;
    public setExtParams(param0: Map<any, any>): void;
    public setInstanceId(param0: string): void;
    public getWeexVersion(): string;
}

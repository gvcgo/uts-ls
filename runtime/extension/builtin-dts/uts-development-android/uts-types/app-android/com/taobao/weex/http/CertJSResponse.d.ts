import Class from '../../../../java/lang/Class';
export default class CertJSResponse implements io.dcloud.common.DHInterface.IReflectAble {
    public static class: Class<CertJSResponse>;
    public message: string;
    public code: number;
    public type: string;
    public constructor();
    public static obtainSuccess(): CertJSResponse;
    public static obtainFail(param0: number, param1: string): CertJSResponse;
}

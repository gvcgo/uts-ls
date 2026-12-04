import Class from '../../../../java/lang/Class';
export default class RequestHandler {
    public static class: Class<RequestHandler>;
    public constructor();
    public nativeInvokeOnSuccess(param0: number, param1: string, param2: string): void;
    public nativeInvokeOnFailed(param0: number): void;
    public send(param0: string, param1: string, param2: number): void;
    public getBundleType(param0: string, param1: string, param2: number): void;
    public static create(): RequestHandler;
}

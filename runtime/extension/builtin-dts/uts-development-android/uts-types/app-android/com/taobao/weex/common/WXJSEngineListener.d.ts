import Class from '../../../../java/lang/Class';
export default interface WXJSEngineListener {
    initFramework(param0: boolean, param1: string, param2: number): void;
    createInstanceFailed(param0: string): void;
    fireEvent(param0: boolean, param1: string, param2: string, param3: string): void;
    callback(param0: boolean, param1: string, param2: string, param3: string): void;
    destroyInstanceSuccess(param0: string): void;
    destroyInstanceFailed(param0: string): void;
    createInstanceSuccess(param0: string): void;
}

import inputJSON from '../../../../uts/sdk/modules/utsHelloworld/inputJSON';
import Class from '../../../../java/lang/Class';
export default class JsonParamOptionsJSONObject extends io.dcloud.uts.UTSJSONObject {
    public static class: Class<JsonParamOptionsJSONObject>;
    public success: io.dcloud.uts.UTSCallback;
    public input: inputJSON;
    public constructor();
    public getFail(): io.dcloud.uts.UTSCallback | undefined;
    public setSuccess(param0: io.dcloud.uts.UTSCallback): void;
    public setFail(param0: io.dcloud.uts.UTSCallback | undefined): void;
    public getInput(): inputJSON;
    public getComplete(): io.dcloud.uts.UTSCallback | undefined;
    public getSuccess(): io.dcloud.uts.UTSCallback;
    public setComplete(param0: io.dcloud.uts.UTSCallback | undefined): void;
    public setInput(param0: inputJSON): void;
}

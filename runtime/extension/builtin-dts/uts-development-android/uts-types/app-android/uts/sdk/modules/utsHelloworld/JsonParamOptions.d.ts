import inputJSON from '../../../../uts/sdk/modules/utsHelloworld/inputJSON';
import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class JsonParamOptions {
    public static class: Class<JsonParamOptions>;
    public constructor(param0: inputJSON, param1: Function1<any>, param2: Function1<any> | undefined, param3: Function1<any> | undefined);
    public constructor(param0: inputJSON, param1: Function1<any>, param2: Function1<any>, param3: Function1<any>, param4: number, param5: DefaultConstructorMarker);
    public getInput(): inputJSON;
    public setComplete(param0: Function1<any> | undefined): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any>;
    public setInput(param0: inputJSON): void;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
    public setSuccess(param0: Function1<any>): void;
}

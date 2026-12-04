import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class RequestSuccess extends io.dcloud.uts.UTSObject {
    public static class: Class<RequestSuccess>;
    public constructor(param0: Object, param1: Number, param2: Object, param3: io.dcloud.uts.UTSArray, param4: number, param5: DefaultConstructorMarker);
    public constructor(param0: Object | undefined, param1: Number, param2: Object, param3: io.dcloud.uts.UTSArray);
    public setData(param0: Object | undefined): void;
    public setCookies(param0: io.dcloud.uts.UTSArray): void;
    public getData(): Object | undefined;
    public getHeader(): Object;
    public setStatusCode(param0: Number): void;
    public setHeader(param0: Object): void;
    public getCookies(): io.dcloud.uts.UTSArray;
    public getStatusCode(): Number;
}

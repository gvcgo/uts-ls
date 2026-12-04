import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import LongPressActionsOptions from '../../../../uts/sdk/modules/DCloudUniMedia/LongPressActionsOptions';
export default class PreviewImageOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<PreviewImageOptions>;
    public constructor(param0: string, param1: Object, param2: io.dcloud.uts.UTSArray, param3: string, param4: Boolean, param5: LongPressActionsOptions, param6: Function1<any>, param7: Function1<any>, param8: Function1<any>, param9: number, param10: DefaultConstructorMarker);
    public constructor(param0: string, param1: Object | undefined, param2: io.dcloud.uts.UTSArray, param3: string, param4: Boolean | undefined, param5: LongPressActionsOptions | undefined, param6: Function1<any> | undefined, param7: Function1<any> | undefined, param8: Function1<any> | undefined);
    public getCount(): string;
    public setIndicator(param0: string): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public setUrls(param0: io.dcloud.uts.UTSArray): void;
    public getCurrent(): Object | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
    public setCurrent(param0: Object | undefined): void;
    public getLoop(): Boolean | undefined;
    public getIndicator(): string;
    public getUrls(): io.dcloud.uts.UTSArray;
    public setLoop(param0: Boolean | undefined): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public getLongPressActions(): LongPressActionsOptions | undefined;
    public setCount(param0: string): void;
    public setLongPressActions(param0: LongPressActionsOptions | undefined): void;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}

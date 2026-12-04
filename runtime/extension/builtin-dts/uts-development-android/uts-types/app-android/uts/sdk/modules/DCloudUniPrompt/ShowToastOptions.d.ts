import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Boolean from '../../../../java/lang/Boolean';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class ShowToastOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ShowToastOptions>;
    public constructor(param0: string, param1: string, param2: string, param3: Boolean | undefined, param4: Number | undefined, param5: string, param6: Function1<any> | undefined, param7: Function1<any> | undefined, param8: Function1<any> | undefined);
    public constructor(param0: string, param1: string, param2: string, param3: Boolean, param4: Number, param5: string, param6: Function1<any>, param7: Function1<any>, param8: Function1<any>, param9: number, param10: DefaultConstructorMarker);
    public setImage(param0: string): void;
    public setDuration(param0: Number | undefined): void;
    public setMask(param0: Boolean | undefined): void;
    public getImage(): string;
    public setPosition(param0: string): void;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public getTitle(): string;
    public getMask(): Boolean | undefined;
    public setSuccess(param0: Function1<any> | undefined): void;
    public setIcon(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public getPosition(): string;
    public getIcon(): string;
    public setTitle(param0: string): void;
    public getDuration(): Number | undefined;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}

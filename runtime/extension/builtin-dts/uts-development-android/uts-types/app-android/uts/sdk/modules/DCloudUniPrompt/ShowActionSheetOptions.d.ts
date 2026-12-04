import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Popover from '../../../../uts/sdk/modules/DCloudUniPrompt/Popover';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default class ShowActionSheetOptions extends io.dcloud.uts.UTSObject {
    public static class: Class<ShowActionSheetOptions>;
    public constructor(param0: string, param1: string, param2: io.dcloud.uts.UTSArray, param3: string, param4: Popover, param5: Function1<any>, param6: Function1<any>, param7: Function1<any>, param8: number, param9: DefaultConstructorMarker);
    public constructor(param0: string, param1: string, param2: io.dcloud.uts.UTSArray, param3: string, param4: Popover | undefined, param5: Function1<any> | undefined, param6: Function1<any> | undefined, param7: Function1<any> | undefined);
    public getAlertText(): string;
    public setItemColor(param0: string): void;
    public getItemList(): io.dcloud.uts.UTSArray;
    public getFail(): Function1<any> | undefined;
    public getSuccess(): Function1<any> | undefined;
    public getTitle(): string;
    public setSuccess(param0: Function1<any> | undefined): void;
    public getPopover(): Popover | undefined;
    public getItemColor(): string;
    public setAlertText(param0: string): void;
    public setComplete(param0: Function1<any> | undefined): void;
    public setItemList(param0: io.dcloud.uts.UTSArray): void;
    public setPopover(param0: Popover | undefined): void;
    public setTitle(param0: string): void;
    public setFail(param0: Function1<any> | undefined): void;
    public getComplete(): Function1<any> | undefined;
}

import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../../../java/lang/Class';
export default class ShowModalSuccess extends io.dcloud.uts.UTSObject {
    public static class: Class<ShowModalSuccess>;
    public constructor();
    public constructor(param0: boolean, param1: boolean, param2: string);
    public constructor(param0: boolean, param1: boolean, param2: string, param3: number, param4: DefaultConstructorMarker);
    public setConfirm(param0: boolean): void;
    public getContent(): string;
    public setCancel(param0: boolean): void;
    public getConfirm(): boolean;
    public getCancel(): boolean;
    public setContent(param0: string): void;
}

import Map from '../../../../../../java/util/Map';
import Class from '../../../../../../java/lang/Class';
export default class PesudoStatus {
    public static class: Class<PesudoStatus>;
    public static CLASS_DISABLED: number;
    public static CLASS_ENABLED: number;
    public static CLASS_FOCUS: number;
    public static CLASS_ACTIVE: number;
    public constructor();
    public updateStatusAndGetUpdateStyles(param0: string, param1: boolean, param2: Map<any, any>, param3: Map<any, any>): Map<any, any>;
    public getStatuses(): string;
    public isSet(param0: number): boolean;
    public setStatus(param0: number, param1: boolean): void;
    public setStatus(param0: string, param1: boolean): void;
}

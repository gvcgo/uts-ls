import ControlTemplate from '../../../../android/service/controls/templates/ControlTemplate';
import Class from '../../../../java/lang/Class';
export default class TemperatureControlTemplate extends ControlTemplate {
    public static class: Class<TemperatureControlTemplate>;
    public static FLAG_MODE_COOL: number;
    public static MODE_HEAT: number;
    public static MODE_OFF: number;
    public static MODE_HEAT_COOL: number;
    public static FLAG_MODE_OFF: number;
    public static MODE_ECO: number;
    public static FLAG_MODE_HEAT_COOL: number;
    public static MODE_COOL: number;
    public static FLAG_MODE_HEAT: number;
    public static MODE_UNKNOWN: number;
    public static FLAG_MODE_ECO: number;
    public constructor(param0: string, param1: ControlTemplate, param2: number, param3: number, param4: number);
    public getTemplate(): ControlTemplate;
    public getCurrentActiveMode(): number;
    public getModes(): number;
    public getCurrentMode(): number;
    public getTemplateType(): number;
}

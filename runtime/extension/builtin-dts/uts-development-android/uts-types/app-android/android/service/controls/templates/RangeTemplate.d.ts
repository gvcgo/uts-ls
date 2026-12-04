import ControlTemplate from '../../../../android/service/controls/templates/ControlTemplate';
import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
export default class RangeTemplate extends ControlTemplate {
    public static class: Class<RangeTemplate>;
    public constructor(param0: string, param1: number, param2: number, param3: number, param4: number, param5: CharSequence);
    public getMinValue(): number;
    public getFormatString(): CharSequence;
    public getCurrentValue(): number;
    public getStepValue(): number;
    public getMaxValue(): number;
    public getTemplateType(): number;
}

import ControlTemplate from '../../../../android/service/controls/templates/ControlTemplate';
import CharSequence from '../../../../java/lang/CharSequence';
import ControlButton from '../../../../android/service/controls/templates/ControlButton';
import Class from '../../../../java/lang/Class';
import RangeTemplate from '../../../../android/service/controls/templates/RangeTemplate';
export default class ToggleRangeTemplate extends ControlTemplate {
    public static class: Class<ToggleRangeTemplate>;
    public constructor(param0: string, param1: boolean, param2: CharSequence, param3: RangeTemplate);
    public constructor(param0: string, param1: ControlButton, param2: RangeTemplate);
    public getRange(): RangeTemplate;
    public isChecked(): boolean;
    public getActionDescription(): CharSequence;
    public getTemplateType(): number;
}

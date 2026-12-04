import ControlTemplate from '../../../../android/service/controls/templates/ControlTemplate';
import CharSequence from '../../../../java/lang/CharSequence';
import ControlButton from '../../../../android/service/controls/templates/ControlButton';
import Class from '../../../../java/lang/Class';
export default class ToggleTemplate extends ControlTemplate {
    public static class: Class<ToggleTemplate>;
    public constructor(param0: string, param1: ControlButton);
    public isChecked(): boolean;
    public getContentDescription(): CharSequence;
    public getTemplateType(): number;
}

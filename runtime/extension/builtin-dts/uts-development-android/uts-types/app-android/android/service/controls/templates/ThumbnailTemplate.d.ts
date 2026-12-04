import ControlTemplate from '../../../../android/service/controls/templates/ControlTemplate';
import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import Icon from '../../../../android/graphics/drawable/Icon';
export default class ThumbnailTemplate extends ControlTemplate {
    public static class: Class<ThumbnailTemplate>;
    public constructor(param0: string, param1: boolean, param2: Icon, param3: CharSequence);
    public isActive(): boolean;
    public getThumbnail(): Icon;
    public getContentDescription(): CharSequence;
    public getTemplateType(): number;
}

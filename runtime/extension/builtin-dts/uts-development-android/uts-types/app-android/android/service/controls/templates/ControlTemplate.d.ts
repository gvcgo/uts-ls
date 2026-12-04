import Class from '../../../../java/lang/Class';
export default class ControlTemplate {
    public static class: Class<ControlTemplate>;
    public static TYPE_THUMBNAIL: number;
    public static TYPE_RANGE: number;
    public static TYPE_STATELESS: number;
    public static TYPE_TEMPERATURE: number;
    public static TYPE_TOGGLE_RANGE: number;
    public static TYPE_TOGGLE: number;
    public static TYPE_ERROR: number;
    public static TYPE_NO_TEMPLATE: number;
    public constructor();
    public getTemplateId(): string;
    public getTemplateType(): number;
    public static getErrorTemplate(): ControlTemplate;
    public static getNoTemplateObject(): ControlTemplate;
}

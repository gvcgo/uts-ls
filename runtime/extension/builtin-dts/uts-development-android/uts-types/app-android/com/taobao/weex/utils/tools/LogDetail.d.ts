import Info from '../../../../../com/taobao/weex/utils/tools/Info';
import Time from '../../../../../com/taobao/weex/utils/tools/Time';
import Class from '../../../../../java/lang/Class';
export default class LogDetail {
    public static class: Class<LogDetail>;
    public keyWords: string;
    public info: Info;
    public time: Time;
    public static KeyWrod_Init: string;
    public static KeyWords_Render: string;
    public constructor();
    public toString(): string;
    public println(): void;
    public name(param0: string): void;
    public taskStart(): void;
    public taskEnd(): void;
    public keyWorkds(param0: string): void;
}

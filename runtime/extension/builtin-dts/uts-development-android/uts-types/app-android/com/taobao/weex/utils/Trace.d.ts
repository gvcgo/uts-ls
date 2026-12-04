import AbstractTrace from '../../../../com/taobao/weex/utils/Trace/AbstractTrace';
import Class from '../../../../java/lang/Class';
export default class Trace {
    public static class: Class<Trace>;
    public constructor();
    public static beginSection(param0: string): void;
    public static getTraceEnabled(): boolean;
    public static endSection(): void;
}

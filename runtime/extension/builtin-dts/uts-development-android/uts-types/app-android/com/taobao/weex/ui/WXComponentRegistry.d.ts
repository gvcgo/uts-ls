import Map from '../../../../java/util/Map';
import IFComponentHolder from '../../../../com/taobao/weex/ui/IFComponentHolder';
import Class from '../../../../java/lang/Class';
import ArrayList from '../../../../java/util/ArrayList';
export default class WXComponentRegistry {
    public static class: Class<WXComponentRegistry>;
    public constructor();
    public static reload(): void;
    public static registerComponent(param0: string, param1: IFComponentHolder, param2: Map<any, any>): boolean;
    public static getComponent(param0: string): IFComponentHolder;
    public static registerComponent(param0: Map<any, any>): boolean;
}

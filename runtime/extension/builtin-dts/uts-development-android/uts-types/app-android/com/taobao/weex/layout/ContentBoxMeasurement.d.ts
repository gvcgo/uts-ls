import Destroyable from '../../../../com/taobao/weex/common/Destroyable';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
import Serializable from '../../../../java/io/Serializable';
export default class ContentBoxMeasurement implements Serializable, Destroyable {
    public static class: Class<ContentBoxMeasurement>;
    protected mMeasureExactly: boolean;
    protected mMeasureHeight: number;
    protected mMeasureWidth: number;
    protected mComponent: WXComponent<any>;
    public constructor(param0: WXComponent<any>);
    public constructor();
    public getWidth(): number;
    public getMeasureExactly(): boolean;
    public measureInternal(param0: number, param1: number, param2: number, param3: number): void;
    public destroy(): void;
    public measure(param0: number, param1: number, param2: number, param3: number): void;
    public getHeight(): number;
    public layoutBefore(): void;
    public layoutAfter(param0: number, param1: number): void;
}

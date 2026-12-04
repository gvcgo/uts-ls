import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../java/lang/Class';
import TimeMark from '../../kotlin/time/TimeMark';
export default class AdjustedTimeMark implements TimeMark {
    public static class: Class<AdjustedTimeMark>;
    public constructor(param0: TimeMark, param1: number, param2: DefaultConstructorMarker);
    public hasPassedNow(): boolean;
    public getMark(): TimeMark;
    public plus-LRDsOJo(param0: number): TimeMark;
    public minus-LRDsOJo(param0: number): TimeMark;
    public hasNotPassedNow(): boolean;
    public elapsedNow-UwyO8pc(): number;
    public getAdjustment-UwyO8pc(): number;
}

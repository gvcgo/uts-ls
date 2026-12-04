import Class from '../../java/lang/Class';
import DefaultImpls from '../../kotlin/time/TimeMark/DefaultImpls';
export default interface TimeMark {
    static DefaultImpls: typeof DefaultImpls;
    hasPassedNow(): boolean;
    plus-LRDsOJo(param0: number): TimeMark;
    minus-LRDsOJo(param0: number): TimeMark;
    hasNotPassedNow(): boolean;
    elapsedNow-UwyO8pc(): number;
}

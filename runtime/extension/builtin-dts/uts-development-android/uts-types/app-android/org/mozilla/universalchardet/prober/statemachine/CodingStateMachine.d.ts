import Class from '../../../../../java/lang/Class';
import SMModel from '../../../../../org/mozilla/universalchardet/prober/statemachine/SMModel';
export default class CodingStateMachine {
    public static class: Class<CodingStateMachine>;
    protected currentCharLen: number;
    protected currentBytePos: number;
    protected model: SMModel;
    protected currentState: number;
    public constructor(param0: SMModel);
    public getCodingStateMachine(): string;
    public reset(): void;
    public nextState(param0: number): number;
    public getCurrentCharLen(): number;
}

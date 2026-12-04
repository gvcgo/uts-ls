import Class from '../../../java/lang/Class';
export default class InstructionCount {
    public static class: Class<InstructionCount>;
    public constructor();
    public resetAndStart(): boolean;
    public collect(): boolean;
    public globalTotal(): number;
    public globalMethodInvocations(): number;
}

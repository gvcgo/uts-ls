import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class ElectronicBuilder extends SemioticClassBuilder {
    public static class: Class<ElectronicBuilder>;
    public constructor();
    public setProtocol(param0: string): ElectronicBuilder;
    public setPort(param0: number): ElectronicBuilder;
    public setPassword(param0: string): ElectronicBuilder;
    public setPath(param0: string): ElectronicBuilder;
    public setFragmentId(param0: string): ElectronicBuilder;
    public setUsername(param0: string): ElectronicBuilder;
    public setQueryString(param0: string): ElectronicBuilder;
    public setEmailArguments(param0: string, param1: string): ElectronicBuilder;
    public setDomain(param0: string): ElectronicBuilder;
}

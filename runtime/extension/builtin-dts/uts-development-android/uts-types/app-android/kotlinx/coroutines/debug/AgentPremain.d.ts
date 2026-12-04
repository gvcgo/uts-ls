import DebugProbesTransformer from '../../../kotlinx/coroutines/debug/AgentPremain/DebugProbesTransformer';
import Class from '../../../java/lang/Class';
export default class AgentPremain {
    public static class: Class<AgentPremain>;
    public static INSTANCE: AgentPremain;
    static DebugProbesTransformer: typeof DebugProbesTransformer;
    public static premain(param0: string, param1: java.lang.instrument.Instrumentation): void;
}

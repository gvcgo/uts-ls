import Class from '../../../java/lang/Class';
import SSLEngine from '../../../javax/net/ssl/SSLEngine';
export default class SSLEngines {
    public static class: Class<SSLEngines>;
    public static setUseSessionTickets(param0: SSLEngine, param1: boolean): void;
    public static exportKeyingMaterial(param0: SSLEngine, param1: string, param2: number[], param3: number): number[];
    public static isSupportedEngine(param0: SSLEngine): boolean;
}

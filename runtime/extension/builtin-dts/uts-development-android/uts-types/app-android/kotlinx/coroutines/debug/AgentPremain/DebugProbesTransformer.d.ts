import ProtectionDomain from '../../../../java/security/ProtectionDomain';
import Class from '../../../../java/lang/Class';
import ClassLoader from '../../../../java/lang/ClassLoader';
export default class DebugProbesTransformer implements java.lang.instrument.ClassFileTransformer {
    public static class: Class<DebugProbesTransformer>;
    public static INSTANCE: DebugProbesTransformer;
    public static transform(param0: ClassLoader, param1: string, param2: Class<any> | undefined, param3: ProtectionDomain, param4: number[]): number[];
}

import Destroyable from '../../../javax/security/auth/Destroyable';
import ProtectionParameter from '../../../java/security/KeyStore/ProtectionParameter';
import Class from '../../../java/lang/Class';
import AlgorithmParameterSpec from '../../../java/security/spec/AlgorithmParameterSpec';
export default class PasswordProtection implements ProtectionParameter, Destroyable {
    public static class: Class<PasswordProtection>;
    public constructor(param0: string[]);
    public constructor(param0: string[], param1: string, param2: AlgorithmParameterSpec);
    public getProtectionParameters(): AlgorithmParameterSpec;
    public getPassword(): string[];
    public destroy(): void;
    public getProtectionAlgorithm(): string;
    public isDestroyed(): boolean;
}

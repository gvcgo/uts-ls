import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class SecureRandomSpi implements Serializable {
    public static class: Class<SecureRandomSpi>;
    public constructor();
    protected engineGenerateSeed(param0: number): number[];
    protected engineNextBytes(param0: number[]): void;
    protected engineSetSeed(param0: number[]): void;
}

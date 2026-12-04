import Class from '../../java/lang/Class';
import { Namespace } from '../../android/net/LocalSocketAddress/Namespace';
export default class LocalSocketAddress {
    public static class: Class<LocalSocketAddress>;
    static Namespace: typeof Namespace;
    public constructor(param0: string, param1: Namespace);
    public constructor(param0: string);
    public getNamespace(): Namespace;
    public getName(): string;
}

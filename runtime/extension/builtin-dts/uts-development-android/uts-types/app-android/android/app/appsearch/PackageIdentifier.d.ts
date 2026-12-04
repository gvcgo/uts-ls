import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class PackageIdentifier {
    public static class: Class<PackageIdentifier>;
    public constructor(param0: string, param1: number[]);
    public equals(param0: Object): boolean;
    public getSha256Certificate(): number[];
    public getPackageName(): string;
    public hashCode(): number;
}

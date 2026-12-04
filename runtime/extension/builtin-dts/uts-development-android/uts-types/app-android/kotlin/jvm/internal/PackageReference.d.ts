import ClassBasedDeclarationContainer from '../../../kotlin/jvm/internal/ClassBasedDeclarationContainer';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
export default class PackageReference implements ClassBasedDeclarationContainer {
    public static class: Class<PackageReference>;
    public constructor(param0: Class<any>, param1: string);
    public getJClass(): Class<any>;
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public getMembers(): Collection<any>;
    public hashCode(): number;
}

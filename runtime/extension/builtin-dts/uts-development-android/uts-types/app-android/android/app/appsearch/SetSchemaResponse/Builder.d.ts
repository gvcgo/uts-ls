import SetSchemaResponse from '../../../../android/app/appsearch/SetSchemaResponse';
import MigrationFailure from '../../../../android/app/appsearch/SetSchemaResponse/MigrationFailure';
import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addIncompatibleType(param0: string): Builder;
    public addMigratedType(param0: string): Builder;
    public addMigrationFailures(param0: Collection<any>): Builder;
    public addDeletedTypes(param0: Collection<any>): Builder;
    public build(): SetSchemaResponse;
    public addMigrationFailure(param0: MigrationFailure): Builder;
    public addIncompatibleTypes(param0: Collection<any>): Builder;
    public addMigratedTypes(param0: Collection<any>): Builder;
    public addDeletedType(param0: string): Builder;
}

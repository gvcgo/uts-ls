import List from '../../../java/util/List';
import Builder from '../../../android/app/appsearch/SetSchemaResponse/Builder';
import MigrationFailure from '../../../android/app/appsearch/SetSchemaResponse/MigrationFailure';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class SetSchemaResponse {
    public static class: Class<SetSchemaResponse>;
    static Builder: typeof Builder;
    static MigrationFailure: typeof MigrationFailure;
    public constructor();
    public getMigrationFailures(): List<any>;
    public getIncompatibleTypes(): Set<any>;
    public getDeletedTypes(): Set<any>;
    public getMigratedTypes(): Set<any>;
}

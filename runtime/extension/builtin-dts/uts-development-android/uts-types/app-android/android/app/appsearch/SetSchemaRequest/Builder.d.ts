import AppSearchSchema from '../../../../android/app/appsearch/AppSearchSchema';
import Collection from '../../../../java/util/Collection';
import Migrator from '../../../../android/app/appsearch/Migrator';
import Map from '../../../../java/util/Map';
import SetSchemaRequest from '../../../../android/app/appsearch/SetSchemaRequest';
import Class from '../../../../java/lang/Class';
import PackageIdentifier from '../../../../android/app/appsearch/PackageIdentifier';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setSchemaTypeDisplayedBySystem(param0: string, param1: boolean): Builder;
    public setMigrators(param0: Map<any, any>): Builder;
    public setVersion(param0: number): Builder;
    public addSchemas(param0: Collection<any>): Builder;
    public setSchemaTypeVisibilityForPackage(param0: string, param1: boolean, param2: PackageIdentifier): Builder;
    public addSchemas(param0: AppSearchSchema[]): Builder;
    public setForceOverride(param0: boolean): Builder;
    public build(): SetSchemaRequest;
    public setMigrator(param0: string, param1: Migrator): Builder;
}

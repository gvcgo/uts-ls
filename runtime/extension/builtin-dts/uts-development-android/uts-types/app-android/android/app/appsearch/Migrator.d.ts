import Class from '../../../java/lang/Class';
import GenericDocument from '../../../android/app/appsearch/GenericDocument';
export default class Migrator {
    public static class: Class<Migrator>;
    public constructor();
    public onUpgrade(param0: number, param1: number, param2: GenericDocument): GenericDocument;
    public shouldMigrate(param0: number, param1: number): boolean;
    public onDowngrade(param0: number, param1: number, param2: GenericDocument): GenericDocument;
}

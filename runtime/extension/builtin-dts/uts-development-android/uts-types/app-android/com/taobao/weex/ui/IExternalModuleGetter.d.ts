import Context from '../../../../android/content/Context';
import Class from '../../../../java/lang/Class';
export default interface IExternalModuleGetter {
    getExternalModuleClass(param0: string, param1: Context): Class<any>;
}

import Class from '../../java/lang/Class';
import ApplicationInfo from '../../android/content/pm/ApplicationInfo';
export default interface ZygotePreload {
    doPreload(param0: ApplicationInfo): void;
}

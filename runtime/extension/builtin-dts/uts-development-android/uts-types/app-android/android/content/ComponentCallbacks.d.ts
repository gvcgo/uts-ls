import Configuration from '../../android/content/res/Configuration';
import Class from '../../java/lang/Class';
export default interface ComponentCallbacks {
    onLowMemory(): void;
    onConfigurationChanged(param0: Configuration): void;
}

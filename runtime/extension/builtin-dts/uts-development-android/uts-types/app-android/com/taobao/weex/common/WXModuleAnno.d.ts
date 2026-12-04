import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
export default interface WXModuleAnno extends Annotation {
    runOnUIThread(): boolean;
    moduleMethod(): boolean;
}

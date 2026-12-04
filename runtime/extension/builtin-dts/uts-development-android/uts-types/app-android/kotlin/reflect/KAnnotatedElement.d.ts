import List from '../../java/util/List';
import Class from '../../java/lang/Class';
export default interface KAnnotatedElement {
    getAnnotations(): List<any>;
}

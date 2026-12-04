import FastJsonFilter from '../../../../../../com/alibaba/fastjson/support/spring/annotation/FastJsonFilter';
import Annotation from '../../../../../../java/lang/annotation/Annotation';
import Class from '../../../../../../java/lang/Class';
export default interface FastJsonView extends Annotation {
    include(): FastJsonFilter[];
    exclude(): FastJsonFilter[];
}

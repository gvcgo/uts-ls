import Map from '../../../../../java/util/Map';
import ImageView from '../../../../../android/widget/ImageView';
import Class from '../../../../../java/lang/Class';
export default interface ImageListener {
    onImageFinish(param0: string, param1: ImageView, param2: boolean, param3: Map<any, any>): void;
}
